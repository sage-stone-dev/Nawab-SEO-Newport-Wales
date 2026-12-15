import type { Metadata } from 'next';
import Checklist from '@/components/Checklist';
import Cta from '@/components/Cta';
import JsonLd from '@/components/JsonLd';
import { AuditMock } from '@/components/Mockups';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'Free Local SEO Checklist for Newport Businesses | 2-Minute Score' },
  description:
    'A free 2-minute checklist for Newport businesses. Tick what you have done, get a score out of 13 and see the first thing to fix on Google Maps.',
  alternates: { canonical: '/free-checklist' },
};

export default function FreeChecklist() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Free checklist', path: '/free-checklist' }]))} />
      <section className="wrap pt-12">
        <h1 className="max-w-[22ch] font-display text-4xl font-extrabold leading-tight sm:text-5xl">How well does Google know your business? Find out in 2 minutes.</h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink/80">
          Tick what you have already done. You get a score out of 13 and the first thing to fix. It is free and you do not need to sign up.
          This is the same list I start from when I check a business for real.
        </p>
        <div className="mt-10"><Checklist /></div>
      </section>

      <section className="wrap mt-20 grid items-center gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold">What happens after the checklist?</h2>
          <p className="mt-4 max-w-[52ch] leading-relaxed text-ink/80">
            The checklist tells you where the gaps are. A free audit shows you how big each gap is and in what order to fix them.
            You get a plain list: fix this first, then this, then this. No jargon and no pressure to buy.
          </p>
          <p className="mt-3 max-w-[52ch] leading-relaxed text-ink/80">Diolch for taking the time. Even if we never speak, ticking a few more boxes will help your business.</p>
        </div>
        <AuditMock />
      </section>
      <Cta />
    </>
  );
}
