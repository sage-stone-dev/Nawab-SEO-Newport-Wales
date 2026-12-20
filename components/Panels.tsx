import Link from 'next/link';
import { INDUSTRIES, INDUSTRY_GROUPS, ZONES, areasByZone, type Zone, type IndustryGroup } from '@/lib/site';

const GROUP: Record<IndustryGroup, { bar: string; blurb: string }> = {
  'Professionals and healthcare': { bar: 'bg-usk', blurb: 'Trust matters most. Clear facts, reviews and the right regulator rules.' },
  'Trades and home services': { bar: 'bg-bridge', blurb: 'Urgent searches. People ring the first few they see on the map.' },
  'Food, beauty and lifestyle': { bar: 'bg-mint', blurb: 'Photos, opening hours and reviews decide who gets the visit.' },
};

const linkCls = 'group flex items-center justify-between border-b border-ink/10 py-2.5 text-[17px] font-medium transition-colors hover:text-usk';

export function IndustryPanels() {
  return (
    <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-[1.4fr_1fr]">
      {INDUSTRY_GROUPS.map((g, idx) => {
        const items = INDUSTRIES.filter((i) => i.group === g);
        return (
          <div key={g} className={idx === 0 ? 'lg:row-span-2' : ''}>
            <span className={`block h-1.5 w-16 rounded-full ${GROUP[g].bar}`} aria-hidden />
            <h3 className="mt-4 font-display text-2xl font-extrabold">{g}</h3>
            <p className="mt-1 text-ink/65">{GROUP[g].blurb}</p>
            <ul className={`mt-5 ${items.length > 6 ? 'sm:columns-2 sm:gap-10' : ''}`}>
              {items.map((i) => (
                <li key={i.slug} className="break-inside-avoid">
                  <Link href={`/industries/${i.slug}`} className={linkCls}>
                    {i.name}<span aria-hidden className="text-ink/30 transition group-hover:translate-x-1 group-hover:text-usk">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

const ZONE: Record<Zone, { bar: string; blurb: string }> = {
  Central: { bar: 'bg-usk', blurb: 'Shops, offices and the River Usk waterfront. Lots of "near me" searches from people on foot.' },
  North: { bar: 'bg-mint', blurb: 'Mostly homes and local parades. People search for trusted trades and family services.' },
  West: { bar: 'bg-bridge', blurb: 'Villages and suburbs towards the M4. Customers like a business that feels local.' },
  East: { bar: 'bg-pin', blurb: 'Big residential areas, the Lliswerry side and historic Caerleon. Search is split by village name.' },
};

export function AreaPanels() {
  return (
    <div className="mt-10 grid gap-x-12 gap-y-12 md:grid-cols-2">
      {ZONES.map((z) => {
        const items = areasByZone(z);
        return (
          <div key={z}>
            <span className={`block h-1.5 w-16 rounded-full ${ZONE[z].bar}`} aria-hidden />
            <h3 className="mt-4 flex items-baseline justify-between font-display text-2xl font-extrabold">{z} Newport<span className="text-sm font-medium text-ink/70">{items.length} areas</span></h3>
            <p className="mt-1 text-ink/65">{ZONE[z].blurb}</p>
            <ul className="mt-5 sm:columns-2 sm:gap-10">
              {items.map((a) => (
                <li key={a.slug} className="break-inside-avoid">
                  <Link href={`/areas/${a.slug}`} className={linkCls}>
                    {a.name}<span aria-hidden className="text-ink/30 transition group-hover:translate-x-1 group-hover:text-usk">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
