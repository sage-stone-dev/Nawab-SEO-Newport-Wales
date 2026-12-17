import Link from 'next/link';
import Icon, { type IconName } from '@/components/Icons';
import { INDUSTRIES, INDUSTRY_GROUPS, ZONES, areasByZone, type Zone, type IndustryGroup } from '@/lib/site';

const GROUP_STYLE: Record<IndustryGroup, { icon: IconName; wrap: string; head: string; chip: string; blurb: string }> = {
  'Professionals and healthcare': { icon: 'shield', wrap: 'bg-usk/[.07] border-usk/15', head: 'bg-usk text-white', chip: 'hover:bg-usk hover:border-usk', blurb: 'Trust matters most. Clear facts, reviews and the right regulator rules.' },
  'Trades and home services': { icon: 'key', wrap: 'bg-bridge/20 border-bridge/40', head: 'bg-bridge text-ink', chip: 'hover:bg-ink hover:border-ink', blurb: 'Urgent searches. People ring the first few they see on the map.' },
  'Food, beauty and lifestyle': { icon: 'star', wrap: 'bg-mint/10 border-mint/30', head: 'bg-mint text-white', chip: 'hover:bg-[#0B8F66] hover:border-[#0B8F66]', blurb: 'Photos, opening hours and reviews decide who gets the visit.' },
};

export function IndustryPanels() {
  return (
    <div className="mt-9 grid gap-5 md:grid-cols-2">
      {INDUSTRY_GROUPS.map((g) => {
        const st = GROUP_STYLE[g];
        const items = INDUSTRIES.filter((i) => i.group === g);
        return (
          <div key={g} className={`rounded-3xl border p-6 ${st.wrap} ${items.length > 6 ? 'md:col-span-2' : ''}`}>
            <div className="flex items-center gap-3">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${st.head}`}><Icon name={st.icon} /></span>
              <div>
                <h3 className="font-display text-lg font-extrabold leading-tight">{g}</h3>
                <p className="text-sm text-ink/60">{items.length} types of business</p>
              </div>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{st.blurb}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {items.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className={`inline-flex min-h-[40px] items-center rounded-full border border-ink/10 bg-white px-4 text-[15px] font-medium transition-colors hover:text-white ${st.chip}`}>
                    {i.name}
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

const ZONE_STYLE: Record<Zone, { wrap: string; dot: string; blurb: string }> = {
  Central: { wrap: 'bg-usk/[.07] border-usk/15', dot: 'bg-usk', blurb: 'Shops, offices and the River Usk waterfront. Lots of "near me" searches from people on foot.' },
  North: { wrap: 'bg-mint/10 border-mint/30', dot: 'bg-mint', blurb: 'Mostly homes and local parades. People search for trusted trades and family services.' },
  West: { wrap: 'bg-bridge/20 border-bridge/40', dot: 'bg-bridge', blurb: 'Villages and suburbs towards the M4. Customers like a business that feels local.' },
  East: { wrap: 'bg-pin/[.07] border-pin/20', dot: 'bg-pin', blurb: 'Big residential areas, the Lliswerry side and historic Caerleon. Search is split by village name.' },
};

export function AreaPanels() {
  return (
    <div className="mt-9 grid gap-5 md:grid-cols-2">
      {ZONES.map((z) => {
        const st = ZONE_STYLE[z];
        const items = areasByZone(z);
        return (
          <div key={z} className={`rounded-3xl border p-6 ${st.wrap}`}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-3 font-display text-xl font-extrabold"><span className={`h-3 w-3 rounded-full ${st.dot}`} aria-hidden />{z} Newport</h3>
              <span className="text-sm text-ink/55">{items.length} areas</span>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{st.blurb}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {items.map((a) => (
                <li key={a.slug}>
                  <Link href={`/areas/${a.slug}`} className="inline-flex min-h-[40px] items-center rounded-full border border-ink/10 bg-white px-4 text-[15px] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-white">
                    {a.name}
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
