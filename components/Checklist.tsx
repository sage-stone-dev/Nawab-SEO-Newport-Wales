'use client';
import { useState } from 'react';
import { waLink } from '@/lib/site';

const GROUPS: { title: string; items: string[] }[] = [
  {
    title: 'Your Google profile',
    items: [
      'My Google Business Profile is claimed and verified.',
      'My main category matches the job I really do.',
      'Every service I offer is listed, with a short line about it.',
      'My opening hours are right, including bank holidays.',
      'I have at least 10 real photos, and some are new.',
      'I post an update or offer at least once a month.',
    ],
  },
  {
    title: 'Reviews',
    items: [
      'I ask every happy customer for a review.',
      'I reply to every review, good or bad.',
    ],
  },
  {
    title: 'Your website',
    items: [
      'My name, address and phone number are the same on my website and my Google profile.',
      'My website loads fast on a phone.',
      'I have a separate page for each main service.',
      'I have a page for each area I cover.',
      'I can see how many calls and clicks I get from Google.',
    ],
  },
];

const TOTAL = GROUPS.reduce((n, g) => n + g.items.length, 0);

function verdict(score: number) {
  if (score >= 12) return { h: 'Strong start. Nice one.', p: 'You have most of the basics. The gains now come from the small things: fresh photos, more reviews and pages for each area. A free audit will find them.' };
  if (score >= 8) return { h: 'Not bad. You are halfway there.', p: 'You have some good foundations, but a few gaps are probably costing you calls. The ones you left unticked are the best place to start.' };
  if (score >= 4) return { h: 'There is plenty of room to win.', p: 'Good news: the quickest wins are on this list, and most are free. Fixing your Google profile first usually makes the biggest difference.' };
  return { h: 'You are starting from scratch, and that is fine.', p: 'Lots of businesses are in the same boat. Start with your Google Business Profile. It is free and it is the fastest way onto the map.' };
}

export default function Checklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const score = Object.values(done).filter(Boolean).length;
  const pct = Math.round((score / TOTAL) * 100);
  const v = verdict(score);
  const missing = GROUPS.flatMap((g) => g.items).filter((i) => !done[i]);
  const msg = `Hi Nawab, I did your free checklist and scored ${score}/${TOTAL}. Could you take a look at my business?`;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-8">
        {GROUPS.map((g) => (
          <fieldset key={g.title}>
            <legend className="font-display text-xl font-bold">{g.title}</legend>
            <ul className="mt-3 space-y-2">
              {g.items.map((it) => (
                <li key={it}>
                  <label className={`flex min-h-[52px] cursor-pointer items-start gap-3 rounded-xl border-2 p-3 transition-colors ${done[it] ? 'border-usk bg-usk/5' : 'border-ink/10 bg-white hover:border-ink/30'}`}>
                    <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#2343D6]" checked={!!done[it]} onChange={(e) => setDone({ ...done, [it]: e.target.checked })} />
                    <span className="leading-snug">{it}</span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        ))}
      </div>

      <aside className="sticky top-20 rounded-2xl bg-ink p-6 text-paper" aria-live="polite">
        <p className="text-sm text-paper/70">Your score</p>
        <p className="font-display text-6xl font-extrabold">{score}<span className="text-2xl text-paper/60">/{TOTAL}</span></p>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-paper/20" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Checklist score">
          <div className="h-full rounded-full bg-bridge transition-all" style={{ width: `${pct}%` }} />
        </div>
        <h2 className="mt-5 font-display text-xl font-bold">{v.h}</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-paper/85">{v.p}</p>
        {missing.length > 0 && score > 0 && (
          <p className="mt-3 text-sm text-paper/70">Start with this one: <span className="font-semibold text-paper">{missing[0]}</span></p>
        )}
        <a href={waLink(msg)} className="btn mt-5 w-full bg-white text-ink hover:bg-mist">Send my score on WhatsApp</a>
        <p className="mt-3 text-xs text-paper/55">Nothing is saved or sent unless you press the button.</p>
      </aside>
    </div>
  );
}
