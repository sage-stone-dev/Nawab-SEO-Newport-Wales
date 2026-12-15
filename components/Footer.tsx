import Link from 'next/link';
import { SITE, SERVICES, NAV } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink pb-28 pt-14 text-paper md:pb-14">
      <div className="wrap grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-xl font-bold">Nawab Khan</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/70">
            Local SEO, AEO and GEO for businesses in Newport, Wales. Working remotely, reporting on calls and enquiries.
          </p>
        </div>
        <div>
          <p className="font-semibold">Services</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/75">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link className="hover:text-white" href={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">Site</p>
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
          <p className="font-semibold">Contact</p>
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
    </footer>
  );
}
