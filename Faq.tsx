import { Faq } from '@/lib/site';

export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-ink/15 border-y border-ink/15">
      {faqs.map((f) => (
        <details key={f.q} className="group py-1">
          <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 py-3 font-display text-lg font-semibold">
            {f.q}
            <span className="chev text-2xl leading-none text-usk" aria-hidden>+</span>
          </summary>
          <p className="max-w-[68ch] pb-5 leading-relaxed text-ink/80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
