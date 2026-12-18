'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Icon from '@/components/Icons';
import { waLink } from '@/lib/site';

// A polite popup, not an intrusive one (Google penalises pop-ups that cover content on arrival):
// - never on first load: waits for ~15s on the page, a 35% scroll, or (desktop) the mouse leaving the window
// - never on the contact, checklist and privacy pages
// - closes with Esc, the backdrop or the X, then stays away for 7 days
// - on phones it is a small bottom sheet, not a full-screen takeover
const KEY = 'nk-popup-dismissed';
const DAYS = 7;
const SKIP = ['/contact', '/free-checklist', '/privacy'];

const read = () => { try { return Number(localStorage.getItem(KEY) || 0); } catch { return 0; } };
const write = () => { try { localStorage.setItem(KEY, String(Date.now())); } catch { /* storage blocked: fine */ } };

export default function CtaPopup() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const shown = useRef(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    write();
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (SKIP.some((p) => path === p || path.startsWith(p + '/'))) return;
    if (Date.now() - read() < DAYS * 86400000) return;
    shown.current = false;
    const show = () => {
      if (shown.current) return;
      shown.current = true;
      lastFocus.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    const timer = window.setTimeout(show, 15000);
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0 && window.scrollY / h > 0.35) show();
    };
    const onLeave = (e: MouseEvent) => { if (e.clientY <= 0 && window.scrollY > 300) show(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href],button');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, close]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-night/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="popup-title" className="sheet-in relative outline-none w-full max-w-md overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="hero-grid bg-night px-6 pb-6 pt-7 text-white">
          <button onClick={close} aria-label="Close" className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white">
            <Icon name="close" size={20} />
          </button>
          <p className="font-display text-2xl font-extrabold leading-tight" id="popup-title">Not sure why customers ring someone else?</p>
          <p className="mt-2 text-[15px] leading-relaxed text-white/75">
            Send me your Google Business Profile or website. I will send back a short, plain-English audit with the fixes in order. It is free.
          </p>
        </div>
        <div className="space-y-3 px-6 py-6">
          <div className="flex items-center gap-3">
            <a href={waLink('Hi Nawab, I saw your site and I would like a free audit for my Newport business.')} onClick={close} aria-label="Chat with Nawab on WhatsApp" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#128C4A] text-white shadow-[0_10px_24px_-8px_rgba(18,140,74,.8)] transition hover:scale-105 hover:bg-[#0f7a40]">
              <Icon name="whatsapp" size={30} />
            </a>
            <Link href="/free-checklist" onClick={close} className="btn btn-ghost flex-1">
              Take the 2-minute checklist
            </Link>
          </div>
          <button onClick={close} className="mx-auto block min-h-[44px] px-4 text-sm text-ink/55 underline underline-offset-4 hover:text-ink">
            No thanks
          </button>
        </div>
      </div>
    </div>
  );
}
