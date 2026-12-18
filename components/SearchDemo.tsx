'use client';
import { useEffect, useState } from 'react';

const QUERY = 'plumber Newport';
const ROW = 50;

// A small animated example: a search is typed, then "Your business" climbs into the top spot.
export default function SearchDemo() {
  const [typed, setTyped] = useState(QUERY.length);
  const [win, setWin] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTyped(0);
    setWin(false);
    let i = 0;
    const type = window.setInterval(() => {
      i += 1;
      setTyped(i);
      if (i >= QUERY.length) window.clearInterval(type);
    }, 70);
    const climb = window.setTimeout(() => setWin(true), 70 * QUERY.length + 1500);
    return () => { window.clearInterval(type); window.clearTimeout(climb); };
  }, []);

  const rows = [
    { name: 'Competitor A', pos: win ? 1 : 0 },
    { name: 'Competitor B', pos: win ? 2 : 1 },
    { name: 'Your business', pos: win ? 0 : 2, you: true },
  ];
  return (
    <div className="w-[250px] rounded-2xl bg-white p-3.5 text-ink shadow-2xl sm:w-[270px]" role="img" aria-label="Example: a search for plumber Newport, where Your business moves up to the first spot on the map results">
      <div className="flex items-center gap-2 rounded-full bg-paper px-3 py-2 text-sm font-medium">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5A6A8F" strokeWidth="2.4" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
        <span>{QUERY.slice(0, typed)}<span className="ml-px inline-block h-4 w-[2px] translate-y-0.5 bg-usk" aria-hidden /></span>
      </div>
      <div className="relative mt-3" style={{ height: ROW * 3 }}>
        {rows.map((r) => (
          <div
            key={r.name}
            className={`absolute inset-x-0 flex h-11 items-center gap-2.5 rounded-lg px-2 transition-all duration-700 ease-out ${r.you && win ? 'bg-bridge/30 ring-1 ring-bridge' : ''}`}
            style={{ transform: `translateY(${r.pos * ROW}px)`, opacity: typed >= QUERY.length ? 1 : 0.25 }}
          >
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${r.you ? 'bg-pin text-white' : 'bg-mist text-ink'}`}>{r.pos + 1}</span>
            <span className="text-sm font-semibold">{r.name}</span>
          </div>
        ))}
      </div>
      <p className="mt-1 text-[11px] font-medium text-ink/45">Example only. Not a real search result.</p>
    </div>
  );
}
