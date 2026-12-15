import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import MapHero from '@/components/MapHero';
import FaqList from '@/components/Faq';
import Cta from '@/components/Cta';
import JsonLd from '@/components/JsonLd';
import Pricing from '@/components/Pricing';
import TrustBar from '@/components/TrustBar';
import { ProfileMock, SearchConsoleMock, AiAnswerMock } from '@/components/Mockups';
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
      <section className="wrap grid items-center gap-10 pb-6 pt-10 md:grid-cols-[1.05fr_1fr] md:pt-16">
        <div>
          <h1 className="font-display text-[2.5rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            Newport SEO specialist for businesses that want more calls from Google Maps and AI search.
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink/80">
            Croeso! I am Nawab Khan. When someone in Newport (Casnewydd) searches for what you sell, I help make sure your name is the one
            they see, and the one they call.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={waLink('Hi Nawab, I would like a free local SEO audit for my Newport business.')} className="btn btn-wa">
              Get a free audit on WhatsApp
            </a>
            <Link href="/free-checklist" className="btn btn-ghost">Try the 2-minute checklist</Link>
          </div>
          <p className="mt-4 text-sm text-ink/60">Free. No sign-up. No long contract.</p>
        </div>
        <MapHero />
      </section>

      <TrustBar />

      {/* Tools */}
      <section className="wrap mt-8" aria-label="Tools used">
        <p className="text-sm text-ink/60">The tools I use every week</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {TOOLS.map((t) => (
            <li key={t} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium">{t}</li>
          ))}
        </ul>
      </section>

      {/* Hook / problem */}
      <section className="wrap mt-24 grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
          Ever had a customer say, &quot;I couldn&apos;t find you online&quot;?
        </h2>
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
      <section className="wrap mt-24">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">What the work looks like</h2>
        <p className="mt-3 max-w-[60ch] text-ink/75">
          No black box. This is the sort of thing you will see from me: a tidy profile, a simple monthly report and a check of how AI tools talk about
          businesses like yours. These are examples with sample numbers.
        </p>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <ProfileMock />
          <SearchConsoleMock />
          <AiAnswerMock />
        </div>
      </section>

      {/* Main services */}
      <section className="wrap mt-24">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">My two main jobs</h2>
        <p className="mt-3 max-w-[60ch] text-ink/75">Most Newport businesses get the biggest boost from sorting these two things out first.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {SERVICES.slice(0, 2).map((s, i) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className={`flex flex-col justify-between rounded-3xl p-7 sm:p-9 ${i === 0 ? 'bg-ink text-paper' : 'bg-usk text-paper'}`}
            >
              <div>
                <h3 className="font-display text-2xl font-bold sm:text-3xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-paper/85">{s.short}</p>
                <ul className="mt-5 space-y-2 text-[15px] text-paper/90">
                  {s.includes.slice(0, 4).map((x) => (
                    <li key={x} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bridge" aria-hidden />{x}</li>
                  ))}
                </ul>
              </div>
              <span className="mt-7 font-semibold text-bridge">See how it works</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Other services */}
      <section className="wrap mt-16">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Other ways I can help</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.slice(2).map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-2xl bg-white p-6 transition-colors hover:bg-mist">
              <h3 className="font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/75">{s.short}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Promises */}
      <section className="wrap mt-24">
        <h2 className="max-w-[24ch] font-display text-3xl font-bold leading-tight sm:text-4xl">What you can hold me to</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['No promises of number one', 'Nobody controls Google, so nobody can promise a spot. I promise a clear plan, honest reports and steady work.'],
            ['No fake reviews. Ever.', 'Only real reviews, asked for in ways Google allows. Fake ones can get your profile removed.'],
            ['You own everything', 'Your Google profile, website and accounts stay in your name. If we stop, you keep it all.'],
            ['Month to month', 'No long contract. You stay because it is working, not because you are stuck.'],
            ['Reports you can read', 'Calls and enquiries first, rankings second, and every change explained in plain words.'],
            ['You talk to me', 'The person doing the work is the person you speak to. No middle-man.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white p-6">
              <h3 className="font-display text-lg font-bold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process: a genuine sequence */}
      <section className="wrap mt-24">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">How it works</h2>
        <p className="mt-3 max-w-[60ch] text-ink/75">Four steps. Nothing gets changed until you have seen what I found.</p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Audit', 'I check your Google profile, your website and the three businesses beating you today.'],
            ['Plan', 'I research what people type, then hand you a short list of fixes. Quick wins go first.'],
            ['Fix', 'I sort out the profile, tidy the website and write the pages that are missing.'],
            ['Grow', 'Every month you get a simple report: calls, clicks and what we do next.'],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-2xl border-2 border-ink/10 bg-white p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-usk font-display font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-bold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Checklist teaser */}
      <section className="wrap mt-24">
        <div className="grid items-center gap-6 rounded-3xl bg-usk px-6 py-10 text-paper sm:px-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight">How would your business score?</h2>
            <p className="mt-3 max-w-[50ch] text-paper/85">
              13 quick yes or no questions about your Google profile, reviews and website. Most people finish in two minutes and learn
              something they did not know.
            </p>
          </div>
          <Link href="/free-checklist" className="btn bg-white text-ink hover:bg-mist md:justify-self-end">Start the checklist</Link>
        </div>
      </section>

      {/* Industries */}
      <section className="wrap mt-24">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Who I help</h2>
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
                    <Link href={`/industries/${i.slug}`} className="inline-flex min-h-[40px] items-center rounded-full bg-white px-4 text-sm font-medium hover:bg-mist">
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
      <section className="wrap mt-24">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Every corner of Newport</h2>
        <p className="mt-3 max-w-[60ch] text-ink/75">People search by neighbourhood. So each of these {AREAS.length} areas has its own page, with its own tips.</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {ZONES.map((z) => (
            <div key={z}>
              <h3 className="font-display text-lg font-bold">{z} Newport</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {areasByZone(z).map((a) => (
                  <li key={a.slug}>
                    <Link href={`/areas/${a.slug}`} className="inline-flex min-h-[40px] items-center rounded-full bg-white px-4 text-sm font-medium hover:bg-mist">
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
        <section className="wrap mt-24">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">What clients say</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {PROOF.testimonials.map((t) => (
              <blockquote key={t.name} className="rounded-2xl bg-white p-6">
                <p className="leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-3 text-sm font-semibold">{t.name}, {t.business}</footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* Results: honest */}
      <section className="wrap mt-24">
        <div className="rounded-3xl border-2 border-dashed border-ink/25 p-6 sm:p-10">
          <h2 className="font-display text-3xl font-bold">Real results only</h2>
          <p className="mt-3 max-w-[62ch] leading-relaxed text-ink/80">
            I only show numbers that come from a real account, with the client&apos;s OK. No made-up graphs. The examples on this site are
            marked &quot;example only&quot; so you are never guessing which is which.
          </p>
          <Link href="/case-studies" className="btn btn-primary mt-6">See how I report results</Link>
        </div>
      </section>

      {/* About */}
      <section className="wrap mt-24 grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
        <Image
          src="/nawab-khan-work.webp"
          alt="Nawab Khan at his desk with a laptop, working as a local SEO specialist"
          width={1000}
          height={750}
          sizes="(min-width: 768px) 520px, 100vw"
          className="w-full rounded-3xl object-cover"
        />
        <div>
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Hello, I&apos;m Nawab.</h2>
          <div className="prose-lite mt-5 text-lg">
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
        </div>
      </section>

      <Pricing />

      {/* FAQ */}
      <section className="wrap mt-24">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Questions people ask me</h2>
        <div className="mt-8 max-w-3xl"><FaqList faqs={HOME_FAQS} /></div>
      </section>

      {/* Blog */}
      <section className="wrap mt-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Quick reads</h2>
          <Link href="/blog" className="font-semibold text-usk underline underline-offset-4">All posts</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-2xl bg-white p-6 hover:bg-mist">
              <h3 className="font-display text-lg font-bold leading-snug">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{p.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
