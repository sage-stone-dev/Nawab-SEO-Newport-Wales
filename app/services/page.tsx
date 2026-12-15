import Link from 'next/link';
import type { Metadata } from 'next';
import Cta from '@/components/Cta';
import JsonLd from '@/components/JsonLd';
import { SERVICES } from '@/lib/site';
import { graph, breadcrumbSchema, pageSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'SEO Services Newport | Local SEO, GBP, AEO & Google Ads' },
  description:
    'SEO services for Newport, Wales: local SEO, Google Business Profile, AEO and GEO for AI search, Google Ads, technical SEO and content.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={graph(pageSchema('CollectionPage', '/services', 'SEO services in Newport', 'SEO services for Newport businesses.'), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]))} />
      <section className="wrap pt-12">
        <h1 className="max-w-[20ch] font-display text-4xl font-extrabold leading-tight sm:text-5xl">SEO services for Newport businesses</h1>
        <p className="mt-5 max-w-[60ch] text-lg text-ink/80">
          Pick one service or combine them. Every plan starts with an audit, so you only pay for what moves your rankings.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-2xl bg-white p-7 hover:bg-mist">
              <h2 className="font-display text-2xl font-bold">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-ink/75">{s.short}</p>
              <p className="mt-5 text-sm font-semibold text-usk">See what is included</p>
            </Link>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
