import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Cta from '@/components/Cta';
import JsonLd from '@/components/JsonLd';
import TrustBar from '@/components/TrustBar';
import { SITE, TOOLS, waLink } from '@/lib/site';
import { graph, breadcrumbSchema, pageSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'About Nawab Khan | Local SEO Specialist for Newport' },
  description:
    'Meet Nawab Khan: 3 years of hands-on local SEO, Google Business Profile, AEO, GEO and Google Ads work. Based in Pakistan, helping Newport, Wales businesses get found.',
  alternates: { canonical: '/about' },
};

const skills = [
  'Local SEO', 'Google Business Profile (GMB)', 'AEO', 'GEO', 'Google Ads', 'Niche research',
  'Keyword research', 'Content writing', 'Off-page SEO', 'Technical SEO', 'On-page SEO',
];

export default function About() {
  return (
    <>
      <JsonLd
        data={graph(
          pageSchema('AboutPage', '/about', 'About Nawab Khan', 'Local SEO, AEO and GEO specialist for Newport businesses.'),
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]),
        )}
      />
      <section className="hero-grid bg-night text-white"><div className="wrap grid items-center gap-8 pb-14 pt-12 md:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="max-w-[18ch] font-display text-4xl font-extrabold leading-tight sm:text-5xl">Hi, I&apos;m Nawab. Nice to meet you.</h1>
          <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-white/75">
            I help local businesses get found on Google Maps and in AI answers. I do it with plain words, honest reports and no tricks.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={waLink('Hi Nawab, I found your website and would like to talk about my Newport business.')} className="btn btn-cta">WhatsApp me</a>
            <a href={`mailto:${SITE.email}`} className="btn btn-outline-light">Email me</a>
          </div>
        </div>
        <Image
          src="/nawab-khan-work.webp"
          alt="Nawab Khan at his desk with a laptop, working as a local SEO specialist"
          width={1000}
          height={750}
          priority
          sizes="(min-width: 768px) 480px, 100vw"
          className="w-full rounded-3xl object-cover"
        />
      </div></section>

      <TrustBar />

      <section className="wrap mt-16 grid gap-10 md:grid-cols-[260px_1fr]">
        <Image
          src="/nawab-khan.webp"
          alt="Portrait of Nawab Khan, local SEO specialist"
          width={376}
          height={543}
          className="w-44 rounded-2xl object-cover md:w-full"
        />
        <div className="prose-lite text-lg">
          <h2 className="mb-3 font-display text-2xl font-bold">My story, short and honest</h2>
          <p>
            I have spent three years working on local SEO. That is the work of helping a business show up when people search nearby. Along
            the way I learned Google Business Profile, keyword and niche research, writing, on-page and technical fixes, link building, Google Ads and,
            more lately, how to show up in AI answers.
          </p>
          <p>
            Why Newport? Because I would rather know one place really well than ten places a little. I study how people in Newport
            (Casnewydd) search, which neighbourhoods they name, and which words they use. Then I build pages and profiles to match.
          </p>
          <p>
            I will be straight with you about one thing. I work online from Pakistan, not from an office in Newport. For local SEO that is
            fine, because the work happens on your Google profile, your website and your reviews. Calls and video chats are easy to arrange at UK-friendly times.
          </p>
        </div>
      </section>

      <section className="wrap mt-16">
        <h2 className="font-display text-2xl font-bold">What I do day to day</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {skills.map((s) => (
            <li key={s} className="rounded-full bg-white px-4 py-2 text-sm font-medium">{s}</li>
          ))}
        </ul>

        <h2 className="mt-12 font-display text-2xl font-bold">The tools I use</h2>
        <p className="mt-2 max-w-[62ch] text-ink/75">
          Ahrefs, Semrush and Keywords Everywhere to see what people search. Google Search Console and Google Business Profile to see what is
          working. ChatGPT and Claude to speed up research and first drafts. I always read, fix and fact-check anything an AI helps with.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {TOOLS.map((t) => (
            <li key={t} className="rounded-full border border-ink/15 px-4 py-2 text-sm">{t}</li>
          ))}
        </ul>

        <h2 className="mt-12 font-display text-2xl font-bold">The rules I work by</h2>
        <ul className="prose-lite mt-4">
          <li>I only show results I can back up with real numbers.</li>
          <li>I report on calls and enquiries first, because rankings do not pay the bills.</li>
          <li>I follow Google&apos;s rules. No fake addresses, fake reviews or keyword-stuffed names.</li>
          <li>You own your accounts. If we stop working together, everything stays with you.</li>
          <li>If something will not help you, I will say so, even if it means I do not get the work.</li>
        </ul>

        <p className="mt-8 max-w-[62ch] text-lg">
          Fancy a chat? Message me on WhatsApp {SITE.whatsappDisplay} or email{' '}
          <a className="font-semibold text-usk underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>. Or try the{' '}
          <Link href="/free-checklist" className="font-semibold text-usk underline underline-offset-4">free checklist</Link> first.
        </p>
      </section>
      <Cta />
    </>
  );
}
