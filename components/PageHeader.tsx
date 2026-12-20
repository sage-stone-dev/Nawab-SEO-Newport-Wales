import Link from 'next/link';
import type { ReactNode } from 'react';

type Crumb = { label: string; href?: string };

export default function PageHeader({ crumbs, title, intro, children }: { crumbs?: Crumb[]; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <header className="hero-grid relative overflow-hidden bg-night text-white">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-usk/40 blur-[110px]" aria-hidden />
      <div className="wrap relative pb-14 pt-10 sm:pb-16 sm:pt-14">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label}> / {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white/90">{c.label}</span>}</span>
            ))}
          </nav>
        )}
        <h1 className="mt-4 max-w-[24ch] font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-white/75">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
