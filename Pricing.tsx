import { PRICING } from '@/lib/pricing';
import { waLink } from '@/lib/site';

export default function Pricing() {
  if (PRICING.length === 0) return null;
  return (
    <section className="wrap mt-24" id="pricing">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Clear pricing</h2>
      <p className="mt-3 max-w-[60ch] text-ink/75">Month to month. Prices are shown before you speak to anyone. A free audit confirms which plan fits.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {PRICING.map((p) => (
          <div key={p.name} className={`flex flex-col rounded-2xl p-7 ${p.featured ? 'bg-ink text-paper' : 'bg-white'}`}>
            <h3 className="font-display text-xl font-bold">{p.name}</h3>
            <p className="mt-4 font-display text-4xl font-extrabold">{p.price}<span className="ml-2 text-base font-medium opacity-70">{p.period}</span></p>
            <p className={`mt-3 text-sm ${p.featured ? 'text-paper/80' : 'text-ink/70'}`}>{p.for}</p>
            <ul className="mt-5 flex-1 space-y-2 text-[15px]">
              {p.features.map((f) => <li key={f} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pin" aria-hidden />{f}</li>)}
            </ul>
            <a href={waLink(`Hi Nawab, I am interested in the ${p.name} plan.`)} className={`btn mt-6 ${p.featured ? 'bg-white text-ink hover:bg-mist' : 'btn-primary'}`}>Ask about this plan</a>
          </div>
        ))}
      </div>
    </section>
  );
}
