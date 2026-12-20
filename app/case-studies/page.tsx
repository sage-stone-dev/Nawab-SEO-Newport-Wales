import ResultsProof from '@/components/ResultsProof';
import PageHeader from '@/components/PageHeader';
import type { Metadata } from 'next';
import Cta from '@/components/Cta';
import { CASE_STUDIES } from '@/lib/case-studies';

export const metadata: Metadata = {
  title: 'Local SEO Results & Case Studies',
  description:
    'Local SEO case studies with real Google Search Console and Google Business Profile data: problem, work done, tools used and results.',
  alternates: { canonical: '/case-studies' },
};

export default function CaseStudies() {
  return (
    <>
      <PageHeader title={<>Real results, shown with real numbers</>} intro={<>
          Every number here comes from Google Search Console or Google Business Profile. Client results are shown only when the client says yes.
        </>} />
      <ResultsProof link={false} flush />
      <section className="wrap pt-14">

        {CASE_STUDIES.length === 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border-2 border-dashed border-ink/25 p-7">
              <h2 className="font-display text-2xl font-bold">Newport case studies are on the way</h2>
              <p className="mt-3 leading-relaxed text-ink/75">
                I will not show borrowed or made-up numbers. So this page stays empty until I have real ones. Want to be the first Newport
                business here? Ask me about a discounted plan in return for a case study.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-7">
              <h2 className="font-display text-2xl font-bold">What every case study includes</h2>
              <ul className="prose-lite mt-3">
                <li>The problem and where the business started</li>
                <li>What was changed and why</li>
                <li>Tools used</li>
                <li>Search Console and profile screenshots</li>
                <li>Timeline and results in calls, clicks and rankings</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {CASE_STUDIES.map((c) => (
              <article key={c.title} className="rounded-2xl bg-white p-7">
                <h2 className="font-display text-2xl font-bold">{c.title}</h2>
                <p className="mt-1 text-sm text-ink/70">{c.sector} · {c.timeline}</p>
                <dl className="mt-4 space-y-3 text-[15px] leading-relaxed">
                  <div><dt className="font-semibold">Problem</dt><dd className="text-ink/80">{c.problem}</dd></div>
                  <div><dt className="font-semibold">What I did</dt><dd className="text-ink/80">{c.work}</dd></div>
                  <div><dt className="font-semibold">Result</dt><dd className="text-ink/80">{c.result}</dd></div>
                </dl>
                {c.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.image} alt={`Search Console results for ${c.title}`} className="mt-4 w-full rounded-lg border border-ink/10" loading="lazy" />
                )}
              </article>
            ))}
          </div>
        )}

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">How to read numbers like these</h2>
            <p className="mt-3 max-w-[44ch] leading-relaxed text-ink/75">
              You do not need to be an SEO to understand a Search Console chart. Here is what each line means, using the project above as the example.
            </p>
          </div>
          <dl className="divide-y divide-ink/10 border-y border-ink/10">
            {[
              ['Clicks', 'How many times someone clicked through to the site from Google. This is the number closest to real visitors.'],
              ['Impressions', 'How many times the site appeared in a search, whether or not anyone clicked. It grows first when Google starts to trust a site.'],
              ['Position', 'The average spot in the results. Lower is better: 6.9 means the site is, on average, in the first page.'],
              ['CTR (click rate)', 'Clicks divided by impressions. It can dip when impressions jump, because the site now appears for more searches where people only glance.'],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-display font-bold">{k}</dt>
                <dd className="leading-relaxed text-ink/75">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h2 className="mt-14 font-display text-2xl font-extrabold sm:text-3xl">What these numbers can and cannot tell you</h2>
        <div className="prose-lite mt-3 max-w-[70ch] text-lg">
          <p>
            They show that a site I work on is being found more often on Google, and showing higher up. They do not prove that every business will see the same.
            Every site has a different starting point, a different market and a different amount of competition.
          </p>
          <p>
            For a local business, I care about calls, direction requests and enquiries even more than clicks. That is why I report on those first, and why your Google
            Business Profile numbers will sit next to your Search Console numbers in every report.
          </p>
        </div>
      </section>
      <Cta title="Want results you can check?" text="I show real numbers from Search Console and your Business Profile, so you always know what is working." />
    </>
  );
}
