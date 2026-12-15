'use client';
import Link from 'next/link';
import { useState } from 'react';
import { NAV, waLink } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-xl font-bold tracking-tight" onClick={() => setOpen(false)}>
          Nawab Khan<span className="ml-2 hidden text-sm font-medium text-usk sm:inline">Local SEO Newport</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-[15px] font-medium text-ink/80 hover:text-ink">
              {n.label}
            </Link>
          ))}
          <a
            href={waLink('Hi Nawab, I would like a free local SEO audit for my Newport business.')}
            className="btn btn-primary !min-h-[42px] !px-5 !py-2 text-[15px]"
          >
            Get a free audit
          </a>
        </nav>
        <button
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-ink/20 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-ink/10 bg-paper md:hidden">
          <div className="wrap flex flex-col py-2">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink/10 py-4 text-lg font-medium"
              >
                {n.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary my-4">
              Get a free audit
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
