'use client';
import { useEffect, useState } from 'react';

const QUERIES = ['plumber Newport', 'dentist Newport', 'solicitor Newport', 'accountant Newport', 'electrician Newport'];
const ROW = 46;

// An animated example: a search is typed, then "Your business" climbs into the top spot. Loops through different trades and professions.
export default function SearchDemo() {
  const [qi, setQi] = useState(0);
  const [typed, setTyped] = useState(QUERIES[0].length);
  const [win, setWin] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    const timers: number[] = [];
    const run = (idx: number) => {
      if (cancelled) return;
      const q = QUERIES[idx];
      setQi(idx); setTyped(0); setWin(false);
      let i = 0;
      const type = window.setInterval(() => {
        i += 1; setTyped(i);
        if (i >= q.length) window.clearInterval(type);
      }, 65);
      timers.push(type);
      timers.push(window.setTimeout(() => setWin(true), 65 * q.length + 1300));
      timers.push(window.setTimeout(() => run((idx + 1) % QUERIES.length), 65 * q.length + 4800));
    };
    run(0);
    return () => { cancelled = true; timers.forEach((t) => { window.clearTimeout(t); window.clearInterval(t); }); };
  }, []);

  const q = QUERIES[qi];
  const rows = [
    { name: 'Competitor A', pos: win ? 1 : 0 },
    { name: 'Competitor B', pos: win ? 2 : 1 },
    { name: 'Your business', pos: win ? 0 : 2, you: true },
  ];
  return (
    <div className="w-[236px] rounded-2xl bg-white p-3 text-ink shadow-2xl sm:w-[256px]" role="img" aria-label="Example: a local search where Your business moves up to the first spot on the map results">
      <div className="flex items-center gap-2 rounded-full bg-paper px-3 py-2 text-sm font-medium">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5A6A8F" strokeWidth="2.4" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
        <span className="truncate">{q.slice(0, typed)}<span className="ml-px inline-block h-4 w-[2px] translate-y-0.5 bg-usk" aria-hidden /></span>
      </div>
      <div className="relative mt-2.5" style={{ height: ROW * 3 }}>
        {rows.map((r) => (
          <div
            key={r.name}
            className={`absolute inset-x-0 flex h-10 items-center gap-2.5 rounded-lg px-2 ${typed >= q.length ? "transition-all duration-700 ease-out" : ""} ${r.you && win ? 'bg-bridge/30 ring-1 ring-bridge' : ''}`}
            style={{ transform: `translateY(${r.pos * ROW}px)`, opacity: typed >= q.length ? 1 : 0.25 }}
          >
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${r.you ? 'bg-pin text-white' : 'bg-mist text-ink'}`}>{r.pos + 1}</span>
            <span className="text-sm font-semibold">{r.name}</span>
          </div>
        ))}
      </div>
      <p className="text-[11px] font-medium text-ink/45">Example only. Not a real search result.</p>
    </div>
  );
}
