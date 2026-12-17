import Link from 'next/link';
import Icon from '@/components/Icons';
import { waLink } from '@/lib/site';

export default function Cta({ title = 'Find out why you are not in the top three', text = 'Send your website or Google Business Profile link. You get a plain-English audit with the fixes ranked by impact.' }: { title?: string; text?: string }) {
  return (
    <section className="wrap mt-24">
      <div className="hero-grid relative overflow-hidden rounded-3xl bg-night px-6 py-14 text-white sm:px-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-usk/50 blur-3xl" aria-hidden />
        <h2 className="relative max-w-[22ch] font-display text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
        <p className="relative mt-4 max-w-[56ch] text-white/75">{text}</p>
        <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={waLink('Hi Nawab, I would like a free local SEO audit for my Newport business.')} className="btn btn-cta">
            <Icon name="whatsapp" size={20} /> Get my free audit on WhatsApp
          </a>
          <Link href="/contact" className="btn btn-outline-light">Use the form instead</Link>
        </div>
      </div>
    </section>
  );
}
