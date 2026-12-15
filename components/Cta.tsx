import Link from 'next/link';
import { waLink } from '@/lib/site';

export default function Cta({ title = 'Find out why you are not in the top three', text = 'Send your website or Google Business Profile link. You get a plain-English audit with the fixes ranked by impact.' }: { title?: string; text?: string }) {
  return (
    <section className="wrap mt-20">
      <div className="rounded-3xl bg-usk px-6 py-12 text-paper sm:px-12">
        <h2 className="max-w-[22ch] font-display text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
        <p className="mt-4 max-w-[56ch] text-paper/85">{text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={waLink('Hi Nawab, I would like a free local SEO audit for my Newport business.')} className="btn bg-white text-ink hover:bg-mist">
            Get my free audit on WhatsApp
          </a>
          <Link href="/contact" className="btn border-2 border-paper/40 text-paper hover:border-paper">
            Use the form instead
          </Link>
        </div>
      </div>
    </section>
  );
}
