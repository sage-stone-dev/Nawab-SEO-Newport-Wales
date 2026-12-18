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
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {POSTS.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-hover p-7">
            <h2 className="font-display text-2xl font-bold leading-snug">{p.title}</h2>
            <p className="mt-3 leading-relaxed text-ink/75">{p.description}</p>
            <p className="mt-4 text-sm text-ink/55">By Nawab Khan · {p.date}</p>
          </Link>
        ))}
      </div>
    </section>
    </>
  );
}
