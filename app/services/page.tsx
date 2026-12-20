import ServiceRows from '@/components/ServiceRows';
import PageHeader from '@/components/PageHeader';
import Link from 'next/link';
import type { Metadata } from 'next';
import Cta from '@/components/Cta';
import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbSchema, pageSchema, faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'Local SEO, Google Business Profile, AEO & Google Ads Services | Newport' },
  description:
    'All my services for Newport, Wales businesses: local SEO, Google Business Profile, AEO and GEO for AI search, Google Ads, technical SEO, content and audits. See which one to start with.',
  alternates: { canonical: '/services' },
};

const FAQS = [
  {
    q: 'Which service should I start with?',
    a: 'Most Newport businesses should start with an SEO audit or a Google Business Profile clean-up. Both are quick to do and show you where the biggest gaps are. After that, local SEO and content build the long-term results.',
  },
  {
    q: 'Can I buy just one service?',
    a: 'Yes. You can take one service on its own, for example only Google Business Profile help, or mix several. I will tell you honestly if a service will not help you yet.',
  },
  {
    q: 'What affects the cost of SEO in Newport?',
    a: 'Mainly how competitive your trade is, how big and how healthy your website is, how many services and areas you want to cover, and how much content is needed. A plumber in one postcode needs less work than a firm covering all of South Wales. I give a clear quote after the audit.',
  },
  {
    q: 'Do you work with businesses outside Newport?',
    a: 'Yes. Newport is my main focus, and I also help businesses in nearby places such as Cardiff, Cwmbran, Caerphilly and Pontypool. I work remotely from Pakistan and talk with clients on WhatsApp, email and video calls.',
  },
  {
    q: 'How long before I see results?',
    a: 'Google Business Profile fixes can show a change in a few weeks. Website and content work usually takes three to six months to show clearly. Anyone who promises page one in days is not telling you the truth.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          pageSchema('CollectionPage', '/services', 'SEO services in Newport, Wales', 'SEO services for Newport businesses: local SEO, Google Business Profile, AI search and Google Ads.'),
          faqSchema(FAQS),
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]),
        )}
      />
      <PageHeader
        title={<>Every SEO service, in one place</>}
        intro={<>
          Local SEO, Google Business Profile, AI search, Google Ads and more for Newport, Wales businesses. Pick one service or combine them. Every plan starts with an audit, so you only pay for what moves your rankings.
        </>}
      />
      <section className="wrap pt-12">
        <ServiceRows />
      </section>

      <section className="wrap grid gap-10 py-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-tight">How to choose where to start</h2>
          <p className="mt-4 leading-relaxed text-ink/75">
            Not sure what you need? Use this simple guide. It is how I decide with new clients.
          </p>
          <ul className="prose-lite mt-4 space-y-2 text-ink/80">
            <li>You are not showing on Google Maps: start with <Link className="text-usk underline" href="/services/google-business-profile-optimisation">Google Business Profile</Link> and <Link className="text-usk underline" href="/services/local-seo-newport">local SEO</Link>.</li>
            <li>You do not know what is wrong: start with an <Link className="text-usk underline" href="/services/seo-audit">SEO audit</Link>.</li>
            <li>You want customers fast while SEO builds: look at <Link className="text-usk underline" href="/services/google-ads-management">Google Ads</Link>.</li>
            <li>You want to show up in ChatGPT and Google AI answers: read about <Link className="text-usk underline" href="/services/aeo-geo-ai-search-optimisation">AEO and GEO</Link>.</li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-tight">What affects the cost</h2>
          <p className="mt-4 leading-relaxed text-ink/75">
            I do not post fixed prices, because two Newport businesses can need very different amounts of work. These are the things that change the quote:
          </p>
          <ul className="prose-lite mt-4 space-y-2 text-ink/80">
            <li>How many businesses already compete for the same searches in your trade.</li>
            <li>The size and condition of your website.</li>
            <li>How many services and areas you want to be found for.</li>
            <li>How much new content, and how many links or listings, are needed.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-ink/75">
            You get a clear written quote after the audit, with no hidden extras and no long contract.
          </p>
        </div>
      </section>

      <section className="bg-mist/60 py-16">
        <div className="wrap max-w-3xl">
          <h2 className="font-display text-3xl font-extrabold leading-tight">Questions about my SEO services</h2>
          <div className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none font-display text-lg font-bold">{f.q}</summary>
                <p className="mt-2 leading-relaxed text-ink/75">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-ink/75">
            Looking for help in your trade or neighbourhood? See <Link className="text-usk underline" href="/industries">who I help</Link> and <Link className="text-usk underline" href="/areas">the Newport areas I cover</Link>.
          </p>
        </div>
      </section>

      <Cta title="Not sure which service you need?" text="That is normal. Send your website or profile link and I will tell you which one to start with, and which can wait." />
    </>
  );
}
