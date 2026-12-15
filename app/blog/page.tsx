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
    <section className="wrap pt-12">
      <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Local SEO blog</h1>
      <p className="mt-4 max-w-[60ch] text-lg text-ink/80">
        Short, simple guides for busy business owners. No jargon, no waffle. Pick one and get a quick win today.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {POSTS.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-2xl bg-white p-7 hover:bg-mist">
            <h2 className="font-display text-2xl font-bold leading-snug">{p.title}</h2>
            <p className="mt-3 leading-relaxed text-ink/75">{p.description}</p>
            <p className="mt-4 text-sm text-ink/55">By Nawab Khan · {p.date}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
