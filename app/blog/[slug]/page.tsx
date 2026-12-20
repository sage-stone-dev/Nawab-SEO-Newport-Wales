import PageHeader from '@/components/PageHeader';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Cta from '@/components/Cta';
import AuthorBox from '@/components/AuthorBox';
import JsonLd from '@/components/JsonLd';
import { POSTS, SITE, waLink } from '@/lib/site';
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
      <PageHeader crumbs={[{ label: 'Blog', href: '/blog' }, { label: 'Guide' }]} title={p.title}><p className="mt-4 text-sm text-white/70">Written by {SITE.name} · {Math.max(2, Math.round(p.sections.reduce((n, x) => n + x.p.join(' ').split(' ').length + (x.list ? x.list.join(' ').split(' ').length : 0), 0) / 200))} min read · Updated {p.date}</p></PageHeader>
      <article className="wrap pt-12">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <div className="prose-lite text-[17px] sm:text-lg">
              {p.sections.map((s) => (
                <section key={s.h} id={s.h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')} className="mb-10 scroll-mt-24">
                  <h2 className="mb-3 font-display text-2xl font-extrabold sm:text-3xl">{s.h}</h2>
                  {s.p.map((t, i) => <p key={i}>{t}</p>)}
                  {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                </section>
              ))}
            </div>
            {p.sources && p.sources.length > 0 && (
              <aside className="mt-4 max-w-[68ch] border-t border-ink/15 pt-5" aria-labelledby="sources-h">
                <h2 id="sources-h" className="font-display text-lg font-bold">Sources</h2>
                <ul className="mt-3 space-y-2 text-[15px]">
                  {p.sources.map((src) => (
                    <li key={src.url}>
                      <a href={src.url} target="_blank" rel="noopener noreferrer" className="font-medium text-usk underline underline-offset-4">{src.title}</a>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="In this article">
              <p className="font-display text-sm font-bold">In this article</p>
              <ul className="mt-3 space-y-2 border-l-2 border-ink/10 text-[15px]">
                {p.sections.map((s) => (
                  <li key={s.h}><a href={`#${s.h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`} className="-ml-0.5 block border-l-2 border-transparent pl-4 text-ink/75 hover:border-usk hover:text-usk">{s.h}</a></li>
                ))}
              </ul>
            </nav>
            <div className="hero-grid relative overflow-hidden rounded-3xl bg-night p-6 text-white">
              <p className="font-display text-xl font-extrabold leading-tight">Want this checked for your business?</p>
              <p className="mt-2 text-[15px] text-white/75">Send your link. I will reply with a short, free audit in plain English.</p>
              <a href={waLink('Hi Nawab, I read your blog and would like a free audit.')} className="btn btn-cta mt-5 w-full">WhatsApp me</a>
            </div>
          </aside>
        </div>
        <AuthorBox />
        <section className="mt-12 max-w-3xl" aria-label="Read next">
          <h2 className="font-display text-xl font-bold">Read next</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {(() => { const i = POSTS.findIndex((x) => x.slug === p.slug); return [POSTS[(i + 1) % POSTS.length], POSTS[(i + 7) % POSTS.length]]; })().map((x) => (
              <Link key={x.slug} href={`/blog/${x.slug}`} className="card card-hover p-5">
                <p className="font-display font-bold leading-snug">{x.title}</p>
                <p className="mt-2 text-sm text-ink/70">{x.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
      <Cta title="Want me to check this on your business?" text="Send your link. I will look at your profile and site and reply in plain English, for free." />
    </>
  );
}
