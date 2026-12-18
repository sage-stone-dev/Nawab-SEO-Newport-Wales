'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Icon from '@/components/Icons';
import { waLink } from '@/lib/site';

// Desktop-only sticky WhatsApp button. On phones the bottom bar (StickyBar) does this job.
export default function FloatingCta() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  if (!show || path === '/contact') return null;
  return (
    <a
      href={waLink('Hi Nawab, I saw your website and would like a free audit.')}
      className="sheet-in fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-[#128C4A] py-3.5 pl-4 pr-5 font-semibold text-white shadow-[0_14px_34px_-10px_rgba(18,140,74,.8)] transition hover:-translate-y-0.5 hover:bg-[#0f7a40] lg:flex"
    >
      <Icon name="whatsapp" size={22} /> Chat on WhatsApp
    </a>
  );
}
