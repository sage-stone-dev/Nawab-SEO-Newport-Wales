import PageHeader from '@/components/PageHeader';
import Icon from '@/components/Icons';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Cta from '@/components/Cta';
import FaqList from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { SERVICES, AREAS, SITE, waLink } from '@/lib/site';
import { SERVICE_DEEP } from '@/lib/deep';
import { SERVICE_SECTIONS } from '@/lib/service-content';
import { SERVICE_SOURCES } from '@/lib/sources';
import AuthorBox from '@/components/AuthorBox';
import { SearchConsoleMock, ProfileMock, AiAnswerMock, AuditMock, KeywordMock } from '@/components/Mockups';
import { pageSchema } from '@/lib/schema';
import { graph, faqSchema, breadcrumbSchema, abs } from '@/lib/schema';

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: abs(`/services/${s.slug}`) },
  };
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  const deep = SERVICE_DEEP[s.slug];
  const sections = [...(SERVICE_SECTIONS[s.slug] ?? []), ...(deep?.sections ?? [])];
  const allFaqs = [...s.faqs, ...(deep?.faqs ?? [])];
  const sources = SERVICE_SOURCES[s.slug] ?? [];
  const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const Mock = (
    { 'local-seo-newport': SearchConsoleMock, 'google-business-profile-optimisation': ProfileMock, 'aeo-geo-ai-search-optimisation': AiAnswerMock, 'seo-audit': AuditMock, 'keyword-and-niche-research': KeywordMock } as Record<string, () => React.JSX.Element>
  )[s.slug];

  return (
    <>
      <JsonLd
        data={graph(
          {
            '@type': 'Service',
            name: s.h1,
            serviceType: s.title,
            description: s.metaDescription,
            provider: { '@id': `${SITE.url}/#business` },
            areaServed: { '@type': 'City', name: 'Newport' },
            url: abs(`/services/${s.slug}`),
          },
          faqSchema(allFaqs),
          pageSchema('WebPage', `/services/${s.slug}`, s.h1, s.metaDescription),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: s.title, path: `/services/${s.slug}` },
          ]),
        )}
      />
      <PageHeader crumbs={[{ label: 'Services', href: '/services' }, { label: s.title }]} title={s.h1} intro={s.short} />
      {/* Intro + what is included */}
      <section className="bg-white py-14">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <p className="text-xl leading-relaxed text-ink/85 sm:text-2xl sm:leading-snug">{s.intro}</p>
          <div>
            <h2 className="font-display text-xl font-extrabold">What is included</h2>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {s.includes.map((i) => (
                <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                  <Icon name="check" size={18} className="mt-1 shrink-0 text-mint" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <article className="wrap pt-14">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            {sections.map((sec, idx) => (
              <section key={sec.h} id={slugify(sec.h)} className="prose-lite scroll-mt-24 border-t border-ink/10 pb-10 pt-8 first:border-t-0 first:pt-0">
                <h2 className="mb-3 font-display text-2xl font-extrabold sm:text-3xl">{sec.h}</h2>
                {sec.p.map((t, i) => <p key={i}>{t}</p>)}
                {sec.list && <ul>{sec.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            ))}

            {deep?.steps && deep.steps.length > 0 && (
              <section className="mt-2 border-t border-ink/10 pt-8" aria-labelledby="steps-h">
                <h2 id="steps-h" className="font-display text-2xl font-extrabold sm:text-3xl">How {s.title.toLowerCase()} works, step by step</h2>
                <ol className="mt-6 space-y-5">
                  {deep.steps.map((st, n) => (
                    <li key={st.t} className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-usk font-display font-bold text-white">{n + 1}</span>
                      <div><p className="font-display text-lg font-bold">{st.t}</p><p className="mt-1 leading-relaxed text-ink/75">{st.d}</p></div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <h2 className="mt-12 font-display text-2xl font-extrabold sm:text-3xl">Questions about {s.title.toLowerCase()}</h2>
            <div className="mt-4"><FaqList faqs={allFaqs} /></div>
          </div>

          <div className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <div className="hero-grid relative overflow-hidden rounded-3xl bg-night p-6 text-white">
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-usk/50 blur-3xl" aria-hidden />
              <p className="relative font-display text-xl font-extrabold leading-tight">Want this for your business?</p>
              <p className="relative mt-2 text-[15px] text-white/75">Send your link. I will send back a short, free audit.</p>
              <a href={waLink(`Hi Nawab, I read about ${s.title} and would like a free audit for my Newport business.`)} className="btn btn-cta relative mt-5 w-full">
                <Icon name="whatsapp" size={20} /> WhatsApp me
              </a>
            </div>
            {Mock && <Mock />}
            {sections.length > 2 && (
              <nav aria-label="On this page">
                <p className="font-display text-sm font-bold">On this page</p>
                <ul className="mt-3 space-y-2 border-l-2 border-ink/10 text-[15px]">
                  {sections.map((sec) => (
                    <li key={sec.h}><a href={`#${slugify(sec.h)}`} className="-ml-0.5 block border-l-2 border-transparent pl-4 text-ink/75 hover:border-usk hover:text-usk">{sec.h}</a></li>
                  ))}
                </ul>
              </nav>
            )}
            <div>
              <p className="font-display text-sm font-bold">Related services</p>
              <ul className="mt-3 space-y-2">
                {others.slice(0, 5).map((o) => (
                  <li key={o.slug}><Link className="font-medium text-usk underline underline-offset-4" href={`/services/${o.slug}`}>{o.title}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-display text-sm font-bold">Newport areas I cover</p>
              <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[15px]">
                {AREAS.map((a) => (
                  <li key={a.slug}><Link href={`/areas/${a.slug}`} className="text-ink/70 hover:text-usk hover:underline">{a.name}</Link></li>
                ))}
              </ul>
            </div>
            {sources.length > 0 && (
              <div aria-labelledby="src-h">
                <p id="src-h" className="font-display text-sm font-bold">Sources</p>
                <ul className="mt-3 space-y-2 text-[15px]">
                  {sources.map((x) => (
                    <li key={x.url}><a href={x.url} target="_blank" rel="noopener noreferrer" className="font-medium text-usk underline underline-offset-4">{x.title}</a></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
        <AuthorBox />
      </article>
      <Cta title={`Want ${s.title.toLowerCase()} for your Newport business?`} text="Tell me what you sell and where. I will reply with what I would do first, and what I would leave alone." />
    </>
  );
}
