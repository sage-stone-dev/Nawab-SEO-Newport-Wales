import Icon from '@/components/Icons';
import { TOOLKIT } from '@/lib/toolkit';

const TINT = ['bg-usk/10 text-usk', 'bg-mint/15 text-[#0B8F66]', 'bg-bridge/30 text-[#8A5A00]', 'bg-pin/10 text-pin', 'bg-sky/30 text-usk', 'bg-usk/10 text-usk', 'bg-mint/15 text-[#0B8F66]', 'bg-bridge/30 text-[#8A5A00]'];

export default function Toolkit() {
  return (
    <section className="mt-24 bg-white py-20" aria-labelledby="toolkit-h">
      <div className="wrap">
        <h2 id="toolkit-h" className="font-display text-3xl font-extrabold sm:text-4xl">The tools behind the work</h2>
        <p className="mt-3 max-w-[62ch] text-ink/75">
          Tools do not fix a business by themselves. They show me what is really going on, so I can spend your time on the changes that matter.
        </p>
        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLKIT.map((t, i) => (
            <li key={t.name} className="card card-hover flex flex-col p-5">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${TINT[i]}`}><Icon name={t.icon} /></span>
              <p className="mt-4 font-display text-lg font-bold leading-tight">{t.name}</p>
              <p className="mt-0.5 text-sm font-semibold text-usk">{t.job}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{t.use}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
