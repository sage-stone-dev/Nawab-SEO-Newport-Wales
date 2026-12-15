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
      <article className="wrap pt-10">
        <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
          <Link href="/" className="hover:text-ink">Home</Link> / <Link href="/areas" className="hover:text-ink">Areas</Link> / {a.name}
        </nav>
        <h1 className="mt-4 max-w-[22ch] font-display text-4xl font-extrabold leading-tight sm:text-5xl">Local SEO for {a.name} businesses</h1>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink/85">{a.intro}</p>

        {/* Story */}
        <div className="mt-8 max-w-[68ch] rounded-2xl bg-white p-6 shadow-[inset_4px_0_0_#D7263D]">
          <p className="font-display text-sm font-bold text-pin">Picture this (an example, not a real client)</p>
          <p className="mt-2 text-[17px] leading-relaxed">{a.story}</p>
        </div>

        {/* Searches */}
        <h2 className="mt-12 font-display text-2xl font-bold">What do people in {a.name} type into Google?</h2>
        <p className="mt-3 max-w-[62ch] leading-relaxed text-ink/80">
          People rarely search for a company name. They type what they need and where they are. In {a.name} ({a.postcodes}), that can look like this:
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {a.searches.map((s) => (
            <li key={s} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-[15px] font-medium">&quot;{s}&quot;</li>
          ))}
        </ul>
        <p className="mt-4 max-w-[62ch] leading-relaxed text-ink/80">
          If your profile and website do not match words like these, the customer finds someone else. It is as simple as that.
        </p>

        {/* Tips */}
        <h2 className="mt-12 font-display text-2xl font-bold">3 quick wins for {a.name}</h2>
        <p className="mt-3 max-w-[62ch] text-ink/80">You can try these this week, even before you talk to me.</p>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {a.tips.map((t) => (
            <li key={t} className="flex gap-3 rounded-2xl bg-white p-5 leading-relaxed">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-usk" aria-hidden />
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
          <p className="rounded-xl bg-white p-4 text-[15px]">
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
