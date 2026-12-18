import PageHeader from '@/components/PageHeader';
import Icon from '@/components/Icons';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Cta from '@/components/Cta';
import AuthorBox from '@/components/AuthorBox';
import JsonLd from '@/components/JsonLd';
import { AREAS, SERVICES, SITE, INDUSTRIES } from '@/lib/site';
import FaqList from '@/components/Faq';
import { graph, breadcrumbSchema, faqSchema, abs } from '@/lib/schema';

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = AREAS.find((x) => x.slug === slug);
  if (!a) return {};
  const title = `Local SEO ${a.name} Newport ${a.postcodes} | Maps & GBP`;
  const description = `Local SEO and Google Business Profile help for ${a.name} businesses in Newport, Wales (${a.postcodes}). Get found for searches like "${a.searches[0]}".`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/areas/${a.slug}` },
    openGraph: { title, description, url: abs(`/areas/${a.slug}`) },
  };
}

// Pick industries that match this area's typical trades, so related links differ from page to page.
function relatedIndustries(trades: string) {
  const t = trades.toLowerCase();
  const stems = (name: string) =>
    name
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((w) => w.length >= 5)
      .map((w) => w.replace(/s$/, ''));
  const matched = INDUSTRIES.filter((i) => stems(i.name).some((s) => t.includes(s)));
  const rest = INDUSTRIES.filter((i) => !matched.includes(i));
  return [...matched, ...rest].slice(0, 5);
}

export default async function AreaPage({ params }: P) {
  const { slug } = await params;
  const a = AREAS.find((x) => x.slug === slug);
  if (!a) notFound();

  const nearby = [
    ...AREAS.filter((x) => x.zone === a.zone && x.slug !== a.slug),
    ...AREAS.filter((x) => x.zone !== a.zone),
  ].slice(0, 6);
  const industries = relatedIndustries(a.trades);

  const faqs = [
    {
      q: `What would help a ${a.name} business show up first?`,
      a: `${a.tips[0]} ${a.angle} Google says local results depend mainly on relevance, distance and prominence, so a full profile and honest reviews help too.`,
    },
    {
      q: `Which ${a.name} businesses do you help?`,
      a: `I help ${a.trades}. Customers in ${a.name} often search for things like "${a.searches[0]}". I also use places people know nearby, such as ${a.landmarks}. Send your website or profile link and I will do a free audit.`,
    },
    {
      q: `Can I pay to rank higher in ${a.name}?`,
      a: `No. Google says there is no way to pay for a better local ranking. You can run Google Ads as a separate thing, but the map results come from your profile, your reviews and your website. Here is one easy step to try in ${a.name}: ${a.tips[1]}`,
    },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          {
            '@type': 'Service',
            name: `Local SEO in ${a.name}, Newport`,
            serviceType: 'Local SEO',
            provider: { '@id': `${SITE.url}/#business` },
            areaServed: { '@type': 'Place', name: `${a.name}, Newport, Wales` },
            url: abs(`/areas/${a.slug}`),
          },
          faqSchema(faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Areas', path: '/areas' },
            { name: a.name, path: `/areas/${a.slug}` },
          ]),
        )}
      />
      <PageHeader crumbs={[{ label: 'Areas', href: '/areas' }, { label: a.name }]} title={<>Local SEO for {a.name} businesses</>} intro={a.intro} />
      {/* Story band */}
      <section className="bg-bridge/20 py-12">
        <div className="wrap grid gap-6 md:grid-cols-[auto_1fr] md:items-start md:gap-10">
          <p className="font-display text-sm font-bold text-[#8A5A00] md:w-44">Picture this<span className="block font-medium text-ink/60">An example, not a real client</span></p>
          <p className="max-w-[60ch] font-display text-xl font-semibold leading-snug sm:text-2xl">{a.story}</p>
        </div>
      </section>

      <article className="wrap pt-14">
        {/* Searches */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">What do people in {a.name} type into Google?</h2>
            <p className="mt-3 max-w-[52ch] leading-relaxed text-ink/80">
              People rarely search for a company name. They type what they need and where they are. In {a.name} ({a.postcodes}), that can look like this.
              If your profile and website do not match words like these, the customer finds someone else.
            </p>
          </div>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {a.searches.map((q) => (
              <li key={q} className="flex items-center gap-3 py-3 text-lg font-medium"><Icon name="search" size={18} className="shrink-0 text-usk" />{q}</li>
            ))}
          </ul>
        </div>

        {/* Tips */}
        <h2 className="mt-14 font-display text-2xl font-extrabold sm:text-3xl">3 quick wins for {a.name}</h2>
        <p className="mt-3 max-w-[62ch] text-ink/80">You can try these this week, even before you talk to me.</p>
        <ul className="mt-6 grid gap-8 md:grid-cols-3">
          {a.tips.map((t) => (
            <li key={t} className="border-t-2 border-ink pt-4 leading-relaxed">
              {t}
            </li>
          ))}
        </ul>

        {/* Angle + who */}
        <div className="prose-lite mt-12 text-[17px]">
          <h2 className="mb-3 font-display text-2xl font-bold">What makes {a.name} different?</h2>
          <p>{a.angle}</p>
          <h2 className="mb-3 mt-8 font-display text-2xl font-bold">Who I help here</h2>
          <p>
            In this part of Newport, I mostly help {a.trades}. People often know a place by what is nearby, so your pages and profile can
            mention places such as {a.landmarks}.
          </p>
          <h2 className="mb-3 mt-8 font-display text-2xl font-bold">How I would help you</h2>
          <ul>
            <li>Check your Google Business Profile, from your category to your photos</li>
            <li>Write a page for your main service, in plain words and with local detail</li>
            <li>Show you a simple, honest way to get more reviews</li>
            <li>Make your name, address and phone match on the sites that matter</li>
            <li>Send you a monthly report that starts with calls and enquiries</li>
          </ul>
          <p className="rounded-xl bg-mist p-4 text-[15px]">
            A quick honest note: this page is an example of how local search works in {a.name}. Every business is different, and nobody can promise a
            top spot on Google. Your results depend on your business, your competition and the work you put in.
          </p>
        </div>

        <h2 className="mt-12 font-display text-2xl font-bold">Questions from {a.name} businesses</h2>
        <div className="mt-4 max-w-3xl"><FaqList faqs={faqs} /></div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="font-display text-xl font-bold">Services</h2>
            <ul className="mt-3 space-y-2">
              {SERVICES.slice(0, 5).map((s) => (
                <li key={s.slug}><Link className="font-medium text-usk underline underline-offset-4" href={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">Businesses like yours</h2>
            <ul className="mt-3 space-y-2">
              {industries.map((i) => (
                <li key={i.slug}><Link className="font-medium text-usk underline underline-offset-4" href={`/industries/${i.slug}`}>SEO for {i.name.toLowerCase()}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">Nearby areas</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {nearby.map((n) => (
                <li key={n.slug}><Link href={`/areas/${n.slug}`} className="inline-flex min-h-[40px] items-center rounded-full bg-white px-4 text-sm font-medium hover:bg-mist">{n.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <AuthorBox />
      </article>
      <Cta title={`Want more calls from ${a.name}?`} />
    </>
  );
}
