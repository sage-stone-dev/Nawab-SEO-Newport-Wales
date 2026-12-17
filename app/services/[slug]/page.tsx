import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Cta from '@/components/Cta';
import FaqList from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { SERVICES, AREAS, SITE } from '@/lib/site';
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
  const sections = SERVICE_SECTIONS[s.slug] ?? [];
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
          faqSchema(s.faqs),
          pageSchema('WebPage', `/services/${s.slug}`, s.h1, s.metaDescription),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: s.title, path: `/services/${s.slug}` },
          ]),
        )}
      />
      <article className="wrap pt-10">
        <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
          <Link href="/" className="hover:text-ink">Home</Link> / <Link href="/services" className="hover:text-ink">Services</Link> / {s.title}
        </nav>
        <h1 className="mt-4 max-w-[22ch] font-display text-4xl font-extrabold leading-tight sm:text-5xl">{s.h1}</h1>
        <div className="mt-6 max-w-[62ch] rounded-2xl bg-white p-5 shadow-[inset_4px_0_0_#2343D6]">
          <p className="font-display text-sm font-bold text-usk">In short</p>
          <p className="mt-1 text-lg leading-relaxed">{s.short}</p>
        </div>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink/85">{s.intro}</p>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-bold">What is included</h2>
            <ul className="mt-4 space-y-3">
              {s.includes.map((i) => (
                <li key={i} className="flex gap-3 leading-relaxed">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-pin" aria-hidden />
                  {i}
                </li>
              ))}
            </ul>

            {sections.length > 2 && (
              <nav aria-label="On this page" className="mt-10 rounded-2xl bg-white p-5">
                <p className="font-display text-sm font-bold">On this page</p>
                <ul className="mt-2 space-y-1.5 text-[15px]">
                  {sections.map((sec) => (
                    <li key={sec.h}><a href={`#${slugify(sec.h)}`} className="text-usk underline underline-offset-4">{sec.h}</a></li>
                  ))}
                </ul>
              </nav>
            )}

            {sections.map((sec) => (
              <section key={sec.h} id={slugify(sec.h)} className="prose-lite mt-12 scroll-mt-24">
                <h2 className="mb-3 font-display text-2xl font-bold">{sec.h}</h2>
                {sec.p.map((t, i) => <p key={i}>{t}</p>)}
                {sec.list && <ul>{sec.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            ))}

            <h2 className="mt-12 font-display text-2xl font-bold">Questions about {s.title.toLowerCase()}</h2>
            <div className="mt-4"><FaqList faqs={s.faqs} /></div>
          </div>

          <div className="space-y-6">
          {Mock && <Mock />}
          <aside className="h-fit rounded-2xl bg-white p-6">
            <h2 className="font-display text-lg font-bold">Areas covered</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {AREAS.map((a) => (
                <li key={a.slug}>
                  <Link href={`/areas/${a.slug}`} className="inline-flex min-h-[40px] items-center rounded-full bg-paper px-4 text-sm font-medium hover:bg-mist">{a.name}</Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-8 font-display text-lg font-bold">Related services</h2>
            <ul className="mt-3 space-y-2">
              {others.slice(0, 5).map((o) => (
                <li key={o.slug}><Link className="font-medium text-usk underline underline-offset-4" href={`/services/${o.slug}`}>{o.title}</Link></li>
              ))}
            </ul>
          </aside>
          {sources.length > 0 && (
            <aside className="rounded-2xl bg-white p-6" aria-labelledby="src-h">
              <h2 id="src-h" className="font-display text-lg font-bold">Sources</h2>
              <ul className="mt-3 space-y-2 text-[15px]">
                {sources.map((x) => (
                  <li key={x.url}><a href={x.url} target="_blank" rel="noopener noreferrer" className="font-medium text-usk underline underline-offset-4">{x.title}</a></li>
                ))}
              </ul>
            </aside>
          )}
          </div>
        </div>
        <AuthorBox />
      </article>
      <Cta />
    </>
  );
}
