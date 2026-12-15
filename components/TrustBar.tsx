import { PROOF, ratingIsReal } from '@/lib/proof';
import { INDUSTRIES } from '@/lib/site';

function Stars({ value }: { value: number }) {
  return (
    <span className="relative inline-block text-lg leading-none" aria-hidden>
      <span className="text-ink/20">★★★★★</span>
      <span className="absolute inset-0 overflow-hidden text-bridge" style={{ width: `${(value / 5) * 100}%` }}>★★★★★</span>
    </span>
  );
}

// Shows only facts that are real. Rating and client counts appear once filled in lib/proof.ts.
export default function TrustBar() {
  const items: React.ReactNode[] = [];
  if (ratingIsReal()) {
    items.push(
      <a key="r" href={PROOF.rating.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-usk">
        <Stars value={PROOF.rating.value} />
        <span><strong className="font-display text-xl">{PROOF.rating.value.toFixed(1)}</strong>/5 from {PROOF.rating.count} reviews on {PROOF.rating.source}</span>
      </a>,
    );
  }
  if (PROOF.clientsServed > 0) {
    items.push(<span key="c"><strong className="font-display text-xl">{PROOF.clientsServed}</strong> clients helped</span>);
  }
  if (PROOF.projectsDone > 0) {
    items.push(<span key="p"><strong className="font-display text-xl">{PROOF.projectsDone}</strong> projects finished</span>);
  }
  items.push(<span key="y"><strong className="font-display text-xl">{PROOF.yearsExperience}</strong> years doing local SEO</span>);
  items.push(<span key="s"><strong className="font-display text-xl">{INDUSTRIES.length}</strong> kinds of business I can help</span>);
  items.push(<span key="g">Follows Google&apos;s own rules</span>);

  return (
    <section aria-label="Trust facts" className="wrap mt-10">
      <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-ink/10 bg-white px-5 py-4 text-[15px]">
        {items.map((n, i) => <li key={i}>{n}</li>)}
      </ul>
    </section>
  );
}
