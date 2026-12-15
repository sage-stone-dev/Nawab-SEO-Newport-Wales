import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Cta from '@/components/Cta';
import AuthorBox from '@/components/AuthorBox';
import { SRC } from '@/lib/sources';
import FaqList from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { INDUSTRIES, SERVICES, AREAS, SITE } from '@/lib/site';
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
  const faqs = [i.faq];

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
      <article className="wrap pt-10">
        <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
          <Link href="/" className="hover:text-ink">Home</Link> / <Link href="/industries" className="hover:text-ink">Industries</Link> / {i.name}
        </nav>
        <h1 className="mt-4 max-w-[22ch] font-display text-4xl font-extrabold leading-tight sm:text-5xl">SEO for {i.name.toLowerCase()} in Newport</h1>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink/85">{i.intro}</p>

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

            <h2 className="mb-3 mt-8 font-display text-2xl font-bold">Questions</h2>
            <FaqList faqs={faqs} />
          </div>

          <aside className="h-fit rounded-2xl bg-white p-6">
            <h2 className="font-display text-lg font-bold">Core services</h2>
            <ul className="mt-3 space-y-2">
              {SERVICES.slice(0, 3).map((s) => (
                <li key={s.slug}><Link className="font-medium text-usk underline underline-offset-4" href={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
              <li><Link className="font-medium text-usk underline underline-offset-4" href="/services/seo-audit">Free SEO audit</Link></li>
            </ul>
            <h2 className="mt-8 font-display text-lg font-bold">Related industries</h2>
            <ul className="mt-3 space-y-2">
              {INDUSTRIES.filter((x) => x.group === i.group && x.slug !== i.slug).slice(0, 4).map((x) => (
                <li key={x.slug}><Link className="font-medium text-usk underline underline-offset-4" href={`/industries/${x.slug}`}>{x.name}</Link></li>
              ))}
            </ul>
            <h2 className="mt-8 font-display text-lg font-bold">Areas</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {AREAS.slice(0, 10).map((a) => (
                <li key={a.slug}><Link href={`/areas/${a.slug}`} className="inline-flex min-h-[40px] items-center rounded-full bg-paper px-4 text-sm font-medium hover:bg-mist">{a.name}</Link></li>
              ))}
            </ul>
          </aside>
        </div>
        <AuthorBox note="I write these pages so you know what works in your line of work." />
        <p className="mt-4 text-sm text-ink/60">Sources: <a href={SRC.rank.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{SRC.rank.title}</a></p>
      </article>
      <Cta title={`Get more calls for your Newport ${i.singular} business`} />
    </>
  );
}
