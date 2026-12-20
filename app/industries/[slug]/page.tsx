import PageHeader from '@/components/PageHeader';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Cta from '@/components/Cta';
import AuthorBox from '@/components/AuthorBox';
import { INDUSTRY_DEEP } from '@/lib/deep';
import { SRC } from '@/lib/sources';
import FaqList from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { INDUSTRIES, SERVICES, AREAS, SITE, waLink } from '@/lib/site';
import { graph, faqSchema, breadcrumbSchema, abs } from '@/lib/schema';

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const i = INDUSTRIES.find((x) => x.slug === slug);
  if (!i) return {};
  const short = i.name.split(/ and |, /)[0];
  const title = `SEO for ${short} in Newport | Local SEO & Maps`;
  const description = `Local SEO and Google Business Profile help for Newport ${i.name.toLowerCase()}. Rank for searches like "${i.searches[0]}" and get more calls.`;
  return { title: { absolute: title }, description, alternates: { canonical: `/industries/${i.slug}` }, openGraph: { title, description, url: abs(`/industries/${i.slug}`) } };
}

export default async function IndustryPage({ params }: P) {
  const { slug } = await params;
  const i = INDUSTRIES.find((x) => x.slug === slug);
  if (!i) notFound();
  const deep = INDUSTRY_DEEP[i.slug];
  const faqs = [i.faq, ...(deep?.faqs ?? [])];

  return (
    <>
      <JsonLd
        data={graph(
          {
            '@type': 'Service',
            name: `Local SEO for ${i.name.toLowerCase()} in Newport`,
            serviceType: 'Local SEO',
            provider: { '@id': `${SITE.url}/#business` },
            areaServed: { '@type': 'City', name: 'Newport' },
            url: abs(`/industries/${i.slug}`),
          },
          faqSchema(faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Industries', path: '/industries' },
            { name: i.name, path: `/industries/${i.slug}` },
          ]),
        )}
      />
      <PageHeader crumbs={[{ label: 'Industries', href: '/industries' }, { label: i.name }]} title={<>SEO for {i.name.toLowerCase()} in Newport</>} intro={i.intro} />
      <article className="wrap pt-12">

        <div className="mt-12 grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <div className="prose-lite text-[17px]">
            <h2 className="mb-3 font-display text-2xl font-bold">How Newport customers search</h2>
            <ul>{i.searches.map((s) => <li key={s}>&quot;{s}&quot;</li>)}</ul>
            {i.why.split('\n\n').map((t, k) => <p key={k}>{t}</p>)}

            <h2 className="mb-3 mt-8 font-display text-2xl font-bold">What I do for {i.name.toLowerCase()}</h2>
            <p>The typical Google Business Profile primary category is <strong>{i.category}</strong>. The plan usually includes:</p>
            <ul>{i.tactics.map((t) => <li key={t}>{t}</li>)}</ul>

            {i.compliance && (
              <div className="mt-8 rounded-2xl border-2 border-usk/30 bg-white p-5">
                <h2 className="mb-2 font-display text-lg font-bold">Rules to keep in mind</h2>
                <p className="!mb-0">{i.compliance}</p>
              </div>
            )}

            {deep?.sections.map((sec) => (
              <section key={sec.h} className="mt-10 border-t border-ink/10 pt-8">
                <h2 className="mb-3 font-display text-2xl font-extrabold">{sec.h}</h2>
                {sec.p.map((t, k) => <p key={k}>{t}</p>)}
                {sec.list && <ul>{sec.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            ))}

            {deep?.checklist && (
              <div className="mt-10 rounded-3xl bg-white p-6 shadow-[0_12px_32px_-18px_rgba(11,27,58,.25)]">
                <h2 className="mb-3 font-display text-xl font-extrabold">A starter checklist for {i.name.toLowerCase()}</h2>
                <ul className="!mb-0 space-y-2 !pl-0">
                  {deep.checklist.map((c) => (
                    <li key={c} className="flex list-none gap-3 text-[16px]"><span className="mt-1.5 h-4 w-4 shrink-0 rounded border-2 border-usk" aria-hidden />{c}</li>
                  ))}
                </ul>
              </div>
            )}

            <h2 className="mb-3 mt-10 font-display text-2xl font-bold">Questions</h2>
            <FaqList faqs={faqs} />
          </div>

          <aside className="h-fit space-y-8 lg:sticky lg:top-24">
            <div className="hero-grid relative overflow-hidden rounded-3xl bg-night p-6 text-white">
              <p className="font-display text-xl font-extrabold leading-tight">Get found by more Newport customers</p>
              <p className="mt-2 text-[15px] text-white/75">Free audit for {i.name.toLowerCase()}. Send your link and I will reply with the fixes in order.</p>
              <a href={waLink(`Hi Nawab, I run a ${i.singular} business in Newport and would like a free audit.`)} className="btn btn-cta mt-5 w-full">WhatsApp me</a>
            </div>
            <div>
            <h2 className="font-display text-lg font-bold">Core services</h2>
            <ul className="mt-3 space-y-2">
              {SERVICES.slice(0, 3).map((s) => (
                <li key={s.slug}><Link className="font-medium text-usk underline underline-offset-4" href={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
              <li><Link className="font-medium text-usk underline underline-offset-4" href="/services/seo-audit">Free SEO audit</Link></li>
            </ul>
            </div>
            <div>
            <h2 className="font-display text-lg font-bold">Related industries</h2>
            <ul className="mt-3 space-y-2">
              {INDUSTRIES.filter((x) => x.group === i.group && x.slug !== i.slug).slice(0, 4).map((x) => (
                <li key={x.slug}><Link className="font-medium text-usk underline underline-offset-4" href={`/industries/${x.slug}`}>{x.name}</Link></li>
              ))}
            </ul>
            </div>
            <div>
            <h2 className="font-display text-lg font-bold">Areas</h2>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[15px]">
              {AREAS.slice(0, 10).map((a) => (
                <li key={a.slug}><Link href={`/areas/${a.slug}`} className="text-ink/70 hover:text-usk hover:underline">{a.name}</Link></li>
              ))}
            </ul>
            </div>
          </aside>
        </div>
        <AuthorBox note="I write these pages so you know what works in your line of work." />
        <p className="mt-4 text-sm text-ink/70">Sources: <a href={SRC.rank.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{SRC.rank.title}</a></p>
      </article>
      <Cta title={`Get more calls for your Newport ${i.singular} business`} />
    </>
  );
}
