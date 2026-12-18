import Icon, { type IconName } from '@/components/Icons';

// "Entities" = the real-world things search engines and AI tools connect to your business.
const NODES: { title: string; icon: IconName; text: string; chips: string[] }[] = [
  { title: 'Place', icon: 'pin', text: 'Where you are and who you serve.', chips: ['Newport (Casnewydd)', 'Gwent', 'Wales', 'NP postcodes', 'River Usk'] },
  { title: 'Services', icon: 'clipboard', text: 'What you actually sell, in the words customers use.', chips: ['Your main service', 'Related services', 'Prices and hours'] },
  { title: 'Proof', icon: 'star', text: 'Evidence that real people trust you.', chips: ['Google reviews', 'Photos', 'Companies House', 'Regulator listings'] },
  { title: 'Mentions', icon: 'search', text: 'Other places that confirm your details.', chips: ['Bing Places', 'Apple Business Connect', 'Yell', 'Local directories', 'Local press'] },
  { title: 'Structure', icon: 'code', text: 'Code that explains your page to machines.', chips: ['LocalBusiness schema', 'FAQ schema', 'Same name, address, phone everywhere'] },
  { title: 'Answers', icon: 'sparkle', text: 'Where people now get the final answer.', chips: ['Google Maps', 'AI Overviews', 'ChatGPT', 'Gemini', 'Perplexity'] },
];

export default function EntityMap() {
  return (
    <section className="wrap mt-28" aria-labelledby="entity-h">
      <h2 id="entity-h" className="max-w-[22ch] font-display text-3xl font-extrabold leading-tight sm:text-4xl">How Google and AI tools understand your business</h2>
      <p className="mt-4 max-w-[66ch] text-lg leading-relaxed text-ink/75">
        Search engines do not just match words. They build a picture of your business from facts they can connect: who you are, where you are, what you do and who
        vouches for you. Specialists call these connected facts <strong>entities</strong>. The clearer and more consistent the picture, the easier it is for Google
        Maps and AI answers to name you.
      </p>
      <div className="mt-9 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <div className="hero-grid rounded-3xl bg-night p-6 text-white sm:col-span-2 lg:col-span-3 lg:flex lg:items-center lg:justify-between lg:gap-6">
          <div>
            <p className="text-sm font-semibold text-bridge">At the centre</p>
            <p className="mt-1 font-display text-2xl font-extrabold">Your business</p>
          </div>
          <p className="mt-3 max-w-[60ch] text-white/75 lg:mt-0">Every card below is a group of facts that should point back to you, and agree with each other. My job is to make them match.</p>
        </div>
        {NODES.map((n) => (
          <div key={n.title} className="border-t-2 border-ink pt-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-usk/10 text-usk"><Icon name={n.icon} size={20} /></span>
              <h3 className="font-display text-xl font-bold">{n.title}</h3>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{n.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {n.chips.map((c) => <li key={c} className="rounded-full bg-mist px-3 py-1 text-sm font-medium text-ink/80">{c}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
