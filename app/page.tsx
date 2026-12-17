import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import MapHero from '@/components/MapHero';
import FaqList from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import Pricing from '@/components/Pricing';
import TrustBar from '@/components/TrustBar';
import Icon, { SERVICE_ICON } from '@/components/Icons';
import { ProfileMock, SearchConsoleMock, AiAnswerMock } from '@/components/Mockups';
import AuditForm from '@/components/AuditForm';
import { PROOF } from '@/lib/proof';
import { SERVICES, AREAS, INDUSTRIES, INDUSTRY_GROUPS, ZONES, areasByZone, HOME_FAQS, TOOLS, POSTS, waLink } from '@/lib/site';
import { graph, faqSchema, pageSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'SEO Newport | Local SEO Specialist for Google Maps & AI Search' },
  description:
    'Newport SEO specialist Nawab Khan. Get found on Google Maps, fix your Google Business Profile and show up in ChatGPT and Google AI. Free audit, no lock-in.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={graph(
          faqSchema(HOME_FAQS),
          pageSchema('WebPage', '/', 'SEO Newport | Local SEO Specialist', 'Local SEO, Google Business Profile and AI search help for Newport businesses.'),
        )}
      />

      {/* Hero */}
      <section className="hero-grid relative overflow-hidden bg-night text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-usk/45 blur-[120px]" aria-hidden />
        <div className="wrap relative grid items-center gap-12 pb-28 pt-12 md:grid-cols-[1.1fr_0.9fr] md:pb-32 md:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/80">
              <Icon name="pin" size={16} className="text-bridge" /> Remote SEO specialist for Newport, Wales
            </p>
            <h1 className="mt-6 font-display text-[2.55rem] font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.2rem]">
              Newport SEO specialist for businesses that want more calls from Google Maps and AI search.
            </h1>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-white/75">
              Croeso! I am Nawab Khan. When someone in Newport (Casnewydd) searches for what you sell, I help make sure your name is the one
              they see, and the one they call.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={waLink('Hi Nawab, I would like a free local SEO audit for my Newport business.')} className="btn btn-cta">
                <Icon name="whatsapp" size={20} /> Get a free audit on WhatsApp
              </a>
              <Link href="/free-checklist" className="btn btn-outline-light">Try the 2-minute checklist</Link>
            </div>
            <p className="mt-4 text-sm text-white/55">Free. No sign-up. No long contract.</p>
          </div>

          <div className="relative mx-auto w-full max-w-[420px] md:max-w-none">
            <span className="absolute -left-6 top-1/2 hidden -translate-y-1/2 -rotate-90 text-xs font-semibold tracking-widest text-white/40 lg:block" aria-hidden>NEWPORT · WALES · UK</span>
            <div className="absolute -right-2 top-24 md:-right-5 h-[80%] w-[80%] rounded-full bg-bridge" aria-hidden />
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[2rem] border-4 border-night shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)]">
              <Image
                src="/nawab-khan-work.webp"
                alt="Nawab Khan at his desk with a laptop, working as a local SEO specialist"
                width={1000}
                height={750}
                priority
                sizes="(min-width: 768px) 460px, 90vw"
                className="aspect-[4/5] w-full object-cover object-[62%_50%]"
              />
            </div>
            <div className="absolute -left-3 bottom-6 w-[230px] rounded-2xl bg-white p-3.5 text-ink shadow-2xl sm:-left-8" aria-hidden>
              <p className="text-[11px] font-semibold text-ink/50">Example only: map results</p>
              {[['Your business', true], ['Competitor A', false], ['Competitor B', false]].map(([n, you], i) => (
                <div key={String(n)} className={`mt-2 flex items-center gap-2.5 rounded-lg px-2 py-1.5 ${you ? 'bg-bridge/25' : ''}`}>
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${you ? 'bg-pin text-white' : 'bg-mist text-ink'}`}>{i + 1}</span>
                  <span className="text-sm font-semibold">{n}</span>
                </div>
              ))}
            </div>
            <div className="absolute -right-2 -top-4 rounded-2xl bg-bridge px-4 py-3 text-ink shadow-xl sm:-right-5" aria-hidden>
              <p className="font-display text-3xl font-extrabold leading-none">{PROOF.yearsExperience}</p>
              <p className="text-xs font-semibold">years in local SEO</p>
            </div>
          </div>
        </div>
      </section>

      <div className="-mt-12 relative z-10"><TrustBar /></div>

      {/* Keyword band */}
      <section className="marquee mt-14 overflow-hidden bg-bridge py-4 text-ink" aria-label="What I do">
        <div className="marquee-track" aria-hidden>
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center gap-8 pr-8 font-display text-xl font-extrabold sm:text-2xl">
              {['Local SEO', 'Google Business Profile', 'AI search (AEO + GEO)', 'Google Ads', 'Keyword research', 'Technical SEO', 'Content and links'].map((t) => (
                <li key={t} className="flex items-center gap-8 whitespace-nowrap">{t}<span className="text-ink/40">✦</span></li>
              ))}
            </ul>
          ))}
        </div>
        <p className="sr-only">Local SEO, Google Business Profile, AI search, Google Ads, keyword research, technical SEO, content and links.</p>
      </section>

      <section className="wrap mt-10" aria-label="Tools used">
        <p className="text-sm font-medium text-ink/60">The tools I use every week</p>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
          {TOOLS.map((t) => (
            <li key={t} className="font-display text-xl font-bold text-ink/45">{t}</li>
          ))}
        </ul>
      </section>

      {/* Hook / problem */}
      <section className="wrap mt-28 grid items-center gap-10 md:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            Ever had a customer say, &quot;I couldn&apos;t find you online&quot;?
          </h2>
          <div className="mt-8"><MapHero /></div>
        </div>
        <div className="prose-lite text-lg">
          <p>
            Here is the thing. Most people do not scroll. They type &quot;plumber Newport&quot;, look at the top three on the map, and ring one of them.
            If you are not in those three, you are not in the running. It does not matter how good your work is.
          </p>
          <p>
            And now there is a second place people ask: ChatGPT, Gemini and Google&apos;s AI answers. They give a short list, not ten links.
            So you need to show up on the map and in those answers. That is what I help with.
          </p>
          <p className="!mb-0">
            <Link href="/free-checklist" className="font-semibold text-usk underline underline-offset-4">Want to see where you stand? Take the 2-minute checklist.</Link>
          </p>
        </div>
      </section>

      {/* What the work looks like */}
      <section className="mt-28 bg-mist/70 py-20"><div className="wrap">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">What the work looks like</h2>
        <p className="mt-3 max-w-[60ch] text-ink/75">
          No black box. This is the sort of thing you will see from me: a tidy profile, a simple monthly report and a check of how AI tools talk about
          businesses like yours. These are examples with sample numbers.
        </p>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <ProfileMock />
          <SearchConsoleMock />
          <AiAnswerMock />
        </div>
      </div></section>

      {/* Services */}
      <section className="wrap mt-28">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">My two main jobs</h2>
        <p className="mt-3 max-w-[60ch] text-ink/75">Most Newport businesses get the biggest boost from sorting these two things out first.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {SERVICES.slice(0, 2).map((s, i) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className={`group flex flex-col justify-between rounded-3xl p-7 transition-transform duration-200 hover:-translate-y-1 sm:p-9 ${i === 0 ? 'bg-night text-white' : 'bg-gradient-to-br from-usk to-[#16327A] text-white'}`}
            >
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-bridge text-ink"><Icon name={SERVICE_ICON[s.slug] ?? 'check'} size={26} /></span>
                <h3 className="mt-5 font-display text-2xl font-extrabold sm:text-3xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-white/80">{s.short}</p>
                <ul className="mt-5 space-y-2.5 text-[15px] text-white/90">
                  {s.includes.slice(0, 4).map((x) => (
                    <li key={x} className="flex gap-3"><Icon name="check" size={18} className="mt-0.5 shrink-0 text-bridge" />{x}</li>
                  ))}
                </ul>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold text-bridge">See how it works <Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
        <h3 className="mt-14 font-display text-2xl font-extrabold">Other ways I can help</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.slice(2).map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="card card-hover p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-usk/10 text-usk"><Icon name={SERVICE_ICON[s.slug] ?? 'check'} /></span>
              <h4 className="mt-4 font-display text-xl font-bold">{s.title}</h4>
              <p className="mt-2 leading-relaxed text-ink/75">{s.short}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* AI search */}
      <section className="relative mt-28 overflow-hidden bg-gradient-to-br from-night to-[#1B1456] py-24 text-white">
        <span className="outline-word pointer-events-none absolute -right-4 -top-6 select-none font-display text-[12rem] font-extrabold leading-none sm:text-[18rem]" aria-hidden>AI</span>
        <div className="wrap relative">
          <h2 className="max-w-[20ch] font-display text-3xl font-extrabold leading-tight sm:text-5xl">People now ask ChatGPT who to call. Does it name you?</h2>
          <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-white/75">
            More Newport customers ask AI tools and Google&apos;s AI answers for a plumber, a dentist or a solicitor. These tools only name businesses they can
            understand and trust. That is what AEO and GEO work is about.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ['Check', 'I ask the AI tools the questions your customers ask, and note who gets named and why.'],
              ['Fix', 'I make your facts clear and consistent: who you are, what you do, where, and for whom.'],
              ['Earn', 'I help you earn honest mentions and reviews that tools can find and quote.'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-white/[.05] p-6">
                <h3 className="font-display text-xl font-bold text-bridge">{t}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{d}</p>
              </div>
            ))}
          </div>
          <Link href="/services/aeo-geo-ai-search-optimisation" className="btn btn-cta mt-9">See how AI search work goes <Icon name="arrow" size={18} /></Link>
        </div>
      </section>

      {/* Promises */}
      <section className="mt-28 bg-night py-20 text-white"><div className="wrap">
        <h2 className="max-w-[24ch] font-display text-3xl font-extrabold leading-tight sm:text-4xl">What you can hold me to</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['No promises of number one', 'Nobody controls Google, so nobody can promise a spot. I promise a clear plan, honest reports and steady work.'],
            ['No fake reviews. Ever.', 'Only real reviews, asked for in ways Google allows. Fake ones can get your profile removed.'],
            ['You own everything', 'Your Google profile, website and accounts stay in your name. If we stop, you keep it all.'],
            ['Month to month', 'No long contract. You stay because it is working, not because you are stuck.'],
            ['Reports you can read', 'Calls and enquiries first, rankings second, and every change explained in plain words.'],
            ['You talk to me', 'The person doing the work is the person you speak to. No middle-man.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-white/10 bg-white/[.04] p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-mint/15 text-mint"><Icon name="shield" size={20} /></span>
              <h3 className="mt-4 font-display text-lg font-bold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{d}</p>
            </div>
          ))}
        </div>
      </div></section>

      {/* Process: a genuine sequence */}
      <section className="wrap mt-28">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">How it works</h2>
        <p className="mt-3 max-w-[60ch] text-ink/75">Four steps. Nothing gets changed until you have seen what I found.</p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Audit', 'I check your Google profile, your website and the three businesses beating you today.'],
            ['Plan', 'I research what people type, then hand you a short list of fixes. Quick wins go first.'],
            ['Fix', 'I sort out the profile, tidy the website and write the pages that are missing.'],
            ['Grow', 'Every month you get a simple report: calls, clicks and what we do next.'],
          ].map(([t, d], i) => (
            <li key={t} className="card relative p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-usk font-display font-bold text-white ring-4 ring-usk/15">{i + 1}</span>
              {i < 3 && <span className="absolute left-[4.2rem] right-[-1.1rem] top-[2.2rem] hidden border-t-2 border-dashed border-usk/30 lg:block" aria-hidden />}
              <h3 className="mt-4 font-display text-xl font-bold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* First chat */}
      <section className="wrap mt-28 grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">Before our first chat</h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-ink/75">
            You do not need to prepare much. A few small things make the free audit quicker and more useful.
          </p>
        </div>
        <ul className="space-y-3">
          {[
            ['Have your link ready', 'Your website, your Google Business Profile, or both. No website yet? That is fine too.'],
            ['Tell me your area', 'Which parts of Newport you serve, and what you want to be found for.'],
            ['Say what a good month looks like', 'More calls, more bookings, more walk-ins. That is what I measure against.'],
          ].map(([t, d]) => (
            <li key={t} className="card flex gap-4 p-5">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint"><Icon name="check" size={18} /></span>
              <div><p className="font-display text-lg font-bold">{t}</p><p className="mt-1 text-[15px] leading-relaxed text-ink/70">{d}</p></div>
            </li>
          ))}
        </ul>
      </section>

      {/* Checklist teaser */}
      <section className="wrap mt-28">
        <div className="grid items-center gap-6 rounded-3xl bg-gradient-to-br from-usk to-[#16327A] px-6 py-12 text-white sm:px-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight">How would your business score?</h2>
            <p className="mt-3 max-w-[50ch] text-paper/85">
              13 quick yes or no questions about your Google profile, reviews and website. Most people finish in two minutes and learn
              something they did not know.
            </p>
          </div>
          <Link href="/free-checklist" className="btn btn-cta md:justify-self-end">Start the checklist</Link>
        </div>
      </section>

      {/* Industries */}
      <section className="wrap mt-28">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Who I help</h2>
        <p className="mt-3 max-w-[60ch] text-ink/75">
          A dentist and a plumber do not get found the same way. So each type of business has its own page, with the rules that apply to it.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {INDUSTRY_GROUPS.map((g) => (
            <div key={g}>
              <h3 className="font-display text-lg font-bold">{g}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {INDUSTRIES.filter((i) => i.group === g).map((i) => (
                  <li key={i.slug}>
                    <Link href={`/industries/${i.slug}`} className="chip">
                      {i.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Areas */}
      <section className="wrap mt-28">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Every corner of Newport</h2>
        <p className="mt-3 max-w-[60ch] text-ink/75">People search by neighbourhood. So each of these {AREAS.length} areas has its own page, with its own tips.</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {ZONES.map((z) => (
            <div key={z}>
              <h3 className="font-display text-lg font-bold">{z} Newport</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {areasByZone(z).map((a) => (
                  <li key={a.slug}>
                    <Link href={`/areas/${a.slug}`} className="chip">
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Real testimonials, only if added */}
      {PROOF.testimonials.length > 0 && (
        <section className="wrap mt-28">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">What clients say</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {PROOF.testimonials.map((t) => (
              <blockquote key={t.name} className="card p-6">
                <p className="leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-3 text-sm font-semibold">{t.name}, {t.business}</footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* Results: honest */}
      <section className="wrap mt-28">
        <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-[0_12px_32px_-18px_rgba(11,27,58,.25)] sm:p-10">
          <h2 className="font-display text-3xl font-bold">Real results only</h2>
          <p className="mt-3 max-w-[62ch] leading-relaxed text-ink/80">
            I only show numbers that come from a real account, with the client&apos;s OK. No made-up graphs. The examples on this site are
            marked &quot;example only&quot; so you are never guessing which is which.
          </p>
          <Link href="/case-studies" className="btn btn-primary mt-6">See how I report results</Link>
        </div>
      </section>

      {/* About */}
      <section className="wrap mt-28 grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-[380px]">
          <div className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-bridge" aria-hidden />
          <Image
            src="/nawab-khan.webp"
            alt="Portrait of Nawab Khan, local SEO specialist"
            width={376}
            height={543}
            sizes="(min-width: 768px) 380px, 80vw"
            className="relative w-full rounded-3xl object-cover grayscale transition duration-500 hover:grayscale-0"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl font-extrabold leading-none sm:text-6xl">Hello, I&apos;m Nawab.</h2>
          <div className="prose-lite mt-6 text-lg">
            <p>
              I have spent three years helping businesses get found on Google. That means Google profiles, local SEO, AI search, Google Ads,
              keyword research, writing, links and the technical bits behind the scenes.
            </p>
            <p>
              I work online from Pakistan and I focus on Newport, because it is better to know one place well than ten places a little.
              You always speak to me, and I explain everything in plain words.{' '}
              <Link href="/about" className="font-semibold text-usk underline underline-offset-4">Read my story</Link>
            </p>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              [String(PROOF.yearsExperience), 'years in local SEO'],
              [String(AREAS.length), 'Newport areas covered'],
              [String(INDUSTRIES.length), 'kinds of business'],
              [String(SERVICES.length), 'services'],
            ].map(([n, l]) => (
              <div key={l} className="card p-4">
                <dt className="font-display text-3xl font-extrabold text-usk">{n}</dt>
                <dd className="mt-1 text-sm leading-snug text-ink/65">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Pricing />

      {/* FAQ */}
      <section className="wrap mt-28">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Questions people ask me</h2>
        <div className="mt-8 max-w-3xl"><FaqList faqs={HOME_FAQS} /></div>
      </section>

      {/* Blog */}
      <section className="wrap mt-28">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Quick reads</h2>
          <Link href="/blog" className="font-semibold text-usk underline underline-offset-4">All posts</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-hover p-6">
              <h3 className="font-display text-lg font-bold leading-snug">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{p.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="wrap mt-28" id="contact">
        <div className="hero-grid relative overflow-hidden rounded-3xl bg-night p-6 text-white sm:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-usk/50 blur-3xl" aria-hidden />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <Image src="/nawab-avatar.webp" alt="" width={56} height={56} className="h-14 w-14 rounded-full border-2 border-bridge object-cover" />
                <p className="font-semibold text-white/80">Message me directly on WhatsApp or email</p>
              </div>
              <h2 className="mt-6 max-w-[16ch] font-display text-3xl font-extrabold leading-tight sm:text-5xl">Find out why you are not in the top three</h2>
              <p className="mt-4 max-w-[48ch] text-white/75">Fill in four quick boxes. It opens WhatsApp or email with your message ready, so you do not type it twice.</p>
              <ul className="mt-6 space-y-2 text-white/85">
                <li className="flex gap-3"><Icon name="whatsapp" size={20} className="text-bridge" /> +92 330 6418738</li>
                <li className="flex gap-3"><Icon name="mail" size={20} className="text-bridge" /> nawabkhanpk74@gmail.com</li>
                <li className="flex gap-3"><Icon name="pin" size={20} className="text-bridge" /> Remote. Serving Newport, Wales</li>
              </ul>
            </div>
            <div className="text-ink"><AuditForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
