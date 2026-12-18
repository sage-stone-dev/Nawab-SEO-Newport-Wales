import Image from 'next/image';
import Link from 'next/link';
import { OWN_PROJECT as P } from '@/lib/proof';

export default function ResultsProof({ link = true, flush = false }: { link?: boolean; flush?: boolean }) {
  const stats = [
    { big: P.now.clicks, label: 'clicks from Google', was: `was ${P.before.clicks}` },
    { big: P.now.impressions, label: 'times it appeared in search', was: `was ${P.before.impressions}` },
    { big: P.now.position, label: 'average position', was: `was ${P.before.position}` },
  ];
  return (
    <section className={`${flush ? '' : 'mt-28 '}bg-night py-20 text-white`} aria-labelledby="proof-h">
      <div className="wrap">
        <h2 id="proof-h" className="max-w-[24ch] font-display text-3xl font-extrabold leading-tight sm:text-5xl">Real numbers, from my own project</h2>
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-white/75">
          This is one of my own live websites, not a client. It shows how I work: more people finding the site on Google, and the site showing higher up.
        </p>
        <dl className="mt-10 grid gap-8 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="border-t-2 border-bridge pt-4">
              <dd className="font-display text-5xl font-extrabold text-white sm:text-6xl">{s.big}</dd>
              <dt className="mt-1 font-semibold text-white/90">{s.label}</dt>
              <p className="text-sm text-white/55">{s.was}</p>
            </div>
          ))}
        </dl>
        <figure className="mt-10 overflow-hidden rounded-2xl bg-white p-2">
          <Image src={P.image} alt="Google Search Console chart for one of Nawab Khan's own projects: clicks rose from 527 to 1.55K, impressions from 36K to 128K, and average position improved from 9.5 to 6.9" width={1400} height={510} sizes="(min-width: 1200px) 1150px, 95vw" className="h-auto w-full rounded-xl" />
          <figcaption className="px-3 py-3 text-sm text-ink/70">
            Source: {P.source}. Solid lines: {P.now.range}. Dotted lines: {P.before.range}.
          </figcaption>
        </figure>
        <p className="mt-5 max-w-[70ch] text-sm leading-relaxed text-white/60">
          In the same time, the click rate moved from {P.before.ctr} to {P.now.ctr}. That is common when a site starts showing for many more searches. These are my own numbers, so they show what I can do on a site, not a promise for yours.
          {link && <> <Link href="/case-studies" className="font-semibold text-bridge underline underline-offset-4">How I report results</Link></>}
        </p>
      </div>
    </section>
  );
}
