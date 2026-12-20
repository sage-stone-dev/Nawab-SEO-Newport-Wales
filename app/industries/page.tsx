import PageHeader from '@/components/PageHeader';
import Link from 'next/link';
import type { Metadata } from 'next';
import Cta from '@/components/Cta';
import JsonLd from '@/components/JsonLd';
import { INDUSTRIES, INDUSTRY_GROUPS } from '@/lib/site';
import { graph, breadcrumbSchema, pageSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'Local SEO by Industry in Newport | Clinics, Trades, Pros' },
  description:
    'Local SEO help for Newport clinics, dentists, solicitors, accountants, advisers, plumbers, restaurants and more. Pick your type of business.',
  alternates: { canonical: '/industries' },
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={graph(pageSchema('CollectionPage', '/industries', 'Local SEO by industry', 'Local SEO for Newport professionals, clinics and trades.'), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }]))} />
      <PageHeader title={<>Local SEO for Newport professionals, clinics and trades</>} intro={<>
          Every sector searches differently, and regulated professions have advertising rules too. These {INDUSTRIES.length} pages show what customers type and what works for each.
        </>} />
      <section className="wrap pt-12">
        {INDUSTRY_GROUPS.map((g) => (
          <div key={g} className="mt-12">
            <h2 className="font-display text-2xl font-bold">{g}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INDUSTRIES.filter((i) => i.group === g).map((i) => (
                <Link key={i.slug} href={`/industries/${i.slug}`} className="card card-hover p-6">
                  <h3 className="font-display text-xl font-bold">SEO for {i.name.toLowerCase()}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">{i.intro}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
        <p className="mt-12 max-w-[62ch] text-ink/75">Do not see your sector? The same method works for any business that serves customers in a local area. Ask for a free audit.</p>
      </section>
      <Cta title="Do not see your trade here?" text="The method works for any business that serves a local area. Tell me what you do and I will tell you honestly if I can help." />
    </>
  );
}
