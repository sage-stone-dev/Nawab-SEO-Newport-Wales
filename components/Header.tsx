'use client';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Logo from '@/components/Logo';
import Icon from '@/components/Icons';
import { NAV, waLink } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const here = (h: string) => path === h || path.startsWith(h + '/');
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/90 text-white backdrop-blur-md">
      <div className="wrap flex h-[68px] items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="rounded-lg">
          <Logo tone="light" size={38} />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={here(n.href) ? 'page' : undefined} className={`border-b-2 py-1 text-[15px] font-medium transition-colors hover:text-white ${here(n.href) ? 'border-bridge text-white' : 'border-transparent text-white/75'}`}>
              {n.label}
            </Link>
          ))}
          <a href={waLink('Hi Nawab, I would like a free local SEO audit for my Newport business.')} className="btn btn-cta !min-h-[42px] !px-5 !py-2 text-[15px]">
            Free audit
          </a>
        </nav>
        <button
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 lg:hidden"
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
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 bg-night lg:hidden">
          <div className="wrap flex flex-col py-2">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 text-lg font-medium">
                {n.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-cta my-4">
              Get a free audit <Icon name="arrow" size={18} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
