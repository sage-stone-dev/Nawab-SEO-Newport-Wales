import Link from 'next/link';
import Logo from '@/components/Logo';
import { SITE, SERVICES, NAV } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="mt-24 overflow-hidden bg-night pb-28 text-paper md:pb-10">
      <div className="marquee overflow-hidden border-b border-white/10 py-6" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <p key={k} className="flex shrink-0 items-center gap-10 pr-10 font-display text-4xl font-extrabold sm:text-6xl">
              {[1, 2, 3, 4].map((n) => (<span key={n} className="flex items-center gap-10 whitespace-nowrap">Let&apos;s work together<span className="text-bridge">✦</span></span>))}
            </p>
          ))}
        </div>
      </div>
      <div className="wrap mt-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link href="/" aria-label="Nawab Khan, home"><Logo tone="light" size={40} /></Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/70">
            Local SEO, AEO and GEO for businesses in Newport, Wales. Working remotely from Pakistan, reporting on calls and enquiries.
          </p>
        </div>
        <div>
          <p className="font-display font-bold text-white">Services</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/75">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link className="hover:text-white" href={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display font-bold text-white">Site</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/75">
            {NAV.map((n) => (
              <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link className="hover:text-white" href="/glossary">Glossary</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact</Link></li>
            <li><Link className="hover:text-white" href="/privacy">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-display font-bold text-white">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/75">
            <li><a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><a className="hover:text-white" href={`https://wa.me/${SITE.whatsappNumber}`}>WhatsApp {SITE.whatsappDisplay}</a></li>
            <li>Serving Newport and South Wales</li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-10 border-t border-paper/15 pt-6 text-xs text-paper/55">
        © {new Date().getFullYear()} Nawab Khan. All rights reserved.
      </div>
      <p className="wrap mt-12 select-none whitespace-nowrap font-display text-[17vw] font-extrabold leading-[.85] tracking-tight text-white/[.06] md:text-[12.5vw]" aria-hidden>Nawab Khan</p>
    </footer>
  );
}
