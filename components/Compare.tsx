import Icon from '@/components/Icons';

const ROWS = [
  ['Who does the work', 'You speak to the same person from the first message to the report.', 'Often a sales person, then an account manager, then a junior.'],
  ['Focus', 'Newport and nearby, so I learn the streets, the searches and the competitors.', 'Many places and sectors at once.'],
  ['Reporting', 'Calls, direction requests and enquiries, in plain words.', 'Often long reports full of rankings and jargon.'],
  ['Contract', 'No long lock-in. You stay because it works.', 'Often 6 to 12 month terms.'],
  ['AI search', 'Included: checking and improving how ChatGPT, Gemini and Google AI describe you.', 'Sometimes an extra, or not offered.'],
];

export default function Compare() {
  return (
    <section className="mt-28 bg-mist/70 py-20" aria-labelledby="compare-h">
      <div className="wrap">
        <h2 id="compare-h" className="font-display text-3xl font-extrabold sm:text-4xl">A specialist or a big agency?</h2>
        <p className="mt-3 max-w-[62ch] text-ink/75">Both can be right. This is how I work, next to how larger agencies commonly work. It is a general picture, not a claim about any one company.</p>
        <div className="card mt-8 overflow-hidden">
          <div className="hidden grid-cols-[1fr_1.5fr_1.5fr] bg-night text-sm font-semibold text-white md:grid">
            <p className="p-4" /><p className="p-4 text-bridge">Working with me</p><p className="p-4 text-white/70">A typical larger agency</p>
          </div>
          {ROWS.map(([k, me, ag]) => (
            <div key={k} className="grid gap-1 border-t border-ink/10 p-4 first:border-t-0 md:grid-cols-[1fr_1.5fr_1.5fr] md:gap-0 md:p-0">
              <p className="font-display font-bold md:p-4">{k}</p>
              <p className="flex gap-2 text-[15px] md:bg-usk/[.05] md:p-4"><Icon name="check" size={18} className="mt-0.5 shrink-0 text-mint" />{me}</p>
              <p className="text-[15px] text-ink/65 md:p-4">{ag}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
