import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Cta from '@/components/Cta';
import AuthorBox from '@/components/AuthorBox';
import JsonLd from '@/components/JsonLd';
import { POSTS, SITE } from '@/lib/site';
import { graph, breadcrumbSchema, abs } from '@/lib/schema';

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: { absolute: p.title.length <= 48 ? `${p.title} | Nawab Khan` : p.title.length <= 62 ? p.title : p.title.split(/[:|]/)[0].trim() },
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: 'article', title: p.title, description: p.description, url: abs(`/blog/${p.slug}`) },
  };
}

export default async function Post({ params }: P) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <>
      <JsonLd
        data={graph(
          {
            '@type': 'Article',
            headline: p.title,
            description: p.description,
            datePublished: p.date,
            dateModified: SITE.updated,
            author: { '@id': `${SITE.url}/#person` },
            publisher: { '@id': `${SITE.url}/#business` },
            mainEntityOfPage: abs(`/blog/${p.slug}`),
          },
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: p.title, path: `/blog/${p.slug}` },
          ]),
        )}
      />
      <article className="wrap pt-10">
        <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
          <Link href="/" className="hover:text-ink">Home</Link> / <Link href="/blog" className="hover:text-ink">Blog</Link>
        </nav>
        <h1 className="mt-4 max-w-[24ch] font-display text-4xl font-extrabold leading-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-3 text-sm text-ink/60">Written by {SITE.name} · Last updated {SITE.updated}</p>
        <div className="prose-lite mt-8 text-[17px]">
          {p.sections.map((s) => (
            <section key={s.h} className="mb-8">
              <h2 className="mb-3 font-display text-2xl font-bold">{s.h}</h2>
              {s.p.map((t, i) => <p key={i}>{t}</p>)}
              {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
        </div>
        {p.sources && p.sources.length > 0 && (
          <aside className="mt-10 max-w-[68ch] rounded-2xl bg-white p-5" aria-labelledby="sources-h">
            <h2 id="sources-h" className="font-display text-lg font-bold">Sources</h2>
            <ul className="mt-3 space-y-2 text-[15px]">
              {p.sources.map((src) => (
                <li key={src.url}>
                  <a href={src.url} target="_blank" rel="noopener noreferrer" className="font-medium text-usk underline underline-offset-4">
                    {src.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}
        <AuthorBox />
        <section className="mt-12 max-w-3xl" aria-label="Read next">
          <h2 className="font-display text-xl font-bold">Read next</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {POSTS.filter((x) => x.slug !== p.slug).slice(0, 2).map((x) => (
              <Link key={x.slug} href={`/blog/${x.slug}`} className="rounded-2xl bg-white p-5 hover:bg-mist">
                <p className="font-display font-bold leading-snug">{x.title}</p>
                <p className="mt-2 text-sm text-ink/70">{x.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
      <Cta />
    </>
  );
}
