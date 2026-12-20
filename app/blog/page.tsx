import PageHeader from '@/components/PageHeader';
import Link from 'next/link';
import type { Metadata } from 'next';
import { POSTS } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Local SEO, Google Profile & AI Search Blog',
  description: 'Easy guides on local SEO, Google Business Profile, AEO and GEO for Newport and UK local businesses.',
  alternates: { canonical: '/blog' },
};

export default function Blog() {
  return (
    <>
    <PageHeader title={<>Local SEO blog</>} intro={<>
        Short, simple guides for busy business owners. No jargon, no waffle. Pick one and get a quick win today.
      </>} />
      <section className="wrap pt-12">
      {(() => {
        const mins = (p: (typeof POSTS)[number]) => Math.max(2, Math.round(p.sections.reduce((n, x) => n + x.p.join(' ').split(' ').length + (x.list ? x.list.join(' ').split(' ').length : 0), 0) / 200));
        const [first, ...rest] = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
        return (
          <>
            <Link href={`/blog/${first.slug}`} className="group hero-grid relative block overflow-hidden rounded-3xl bg-night p-7 text-white sm:p-10">
              <p className="text-sm font-semibold text-bridge">Newest guide · {mins(first)} min read</p>
              <h2 className="mt-3 max-w-[26ch] font-display text-3xl font-extrabold leading-tight sm:text-4xl">{first.title}</h2>
              <p className="mt-4 max-w-[60ch] text-white/75">{first.description}</p>
              <span className="mt-6 inline-block font-semibold text-bridge group-hover:underline">Read the guide</span>
            </Link>
            <ul className="mt-8 grid gap-x-10 gap-y-2 md:grid-cols-2">
              {rest.map((p) => (
                <li key={p.slug} className="border-b border-ink/10">
                  <Link href={`/blog/${p.slug}`} className="group block py-5">
                    <h2 className="font-display text-xl font-bold leading-snug group-hover:text-usk">{p.title}</h2>
                    <p className="mt-2 leading-relaxed text-ink/75">{p.description}</p>
                    <p className="mt-2 text-sm text-ink/70">{mins(p)} min read · {p.date}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        );
      })()}
    </section>
    </>
  );
}
