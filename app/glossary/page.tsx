import PageHeader from '@/components/PageHeader';
import type { Metadata } from 'next';
import Cta from '@/components/Cta';
import JsonLd from '@/components/JsonLd';
import { GLOSSARY } from '@/lib/glossary';
import { SITE } from '@/lib/site';
import { graph, breadcrumbSchema, abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'Local SEO Glossary | Map Pack, GBP, AEO & GEO Explained' },
  description:
    'Plain-English definitions of local SEO, Google Business Profile (GMB), Map Pack, NAP, citations, AEO, GEO, entities, schema and E-E-A-T.',
  alternates: { canonical: '/glossary' },
};

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function Glossary() {
  return (
    <>
      <JsonLd
        data={graph(
          {
            '@type': 'DefinedTermSet',
            '@id': `${abs('/glossary')}#set`,
            name: 'Local SEO, AEO and GEO glossary',
            url: abs('/glossary'),
            author: { '@id': `${SITE.url}/#person` },
            hasDefinedTerm: GLOSSARY.map((g) => ({
              '@type': 'DefinedTerm',
              name: g.term,
              description: g.def,
              url: `${abs('/glossary')}#${slug(g.term)}`,
              inDefinedTermSet: `${abs('/glossary')}#set`,
            })),
          },
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Glossary', path: '/glossary' }]),
        )}
      />
      <PageHeader title={<>Local SEO glossary</>} intro={<>
          The terms you will hear when working on Google Maps, Google Business Profile and AI search, explained in plain English.
        </>} />
      <section className="wrap pt-12">
        <dl className="mt-10 max-w-3xl divide-y divide-ink/15 border-y border-ink/15">
          {GLOSSARY.map((g) => (
            <div key={g.term} id={slug(g.term)} className="scroll-mt-24 py-6">
              <dt className="font-display text-xl font-bold">{g.term}</dt>
              <dd className="mt-2 leading-relaxed text-ink/80">{g.def}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Cta title="Still unsure about a term?" text="Ask me on WhatsApp. I explain it in plain words, with an example from your own business." />
    </>
  );
}
