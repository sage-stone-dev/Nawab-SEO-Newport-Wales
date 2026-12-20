import ServiceRows from '@/components/ServiceRows';
import PageHeader from '@/components/PageHeader';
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
      <PageHeader title={<>SEO services for Newport businesses</>} intro={<>
          Pick one service or combine them. Every plan starts with an audit, so you only pay for what moves your rankings.
        </>} />
      <section className="wrap pt-12">
        <ServiceRows />
      </section>
      <Cta title="Not sure which service you need?" text="That is normal. Send your website or profile link and I will tell you which one to start with, and which can wait." />
    </>
  );
}
