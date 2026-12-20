import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/site';

// E-E-A-T: who wrote this, what they know, and when it was last checked.
export default function AuthorBox({ note }: { note?: string }) {
  return (
    <aside className="mt-12 flex max-w-3xl gap-4 rounded-2xl bg-white p-5" aria-label="About the author">
      <Image src="/nawab-avatar.webp" alt="Nawab Khan" width={64} height={64} className="h-16 w-16 shrink-0 rounded-full object-cover" />
      <div className="text-[15px] leading-relaxed">
        <p className="font-display text-base font-bold">Written by <Link href="/about" className="underline underline-offset-4 hover:text-usk">{SITE.name}</Link></p>
        <p className="text-ink/75">
          Local SEO specialist with 3 years of hands-on work in Google Business Profile, AEO, GEO and Google Ads. {note}
        </p>
        <p className="mt-1 text-sm text-ink/70">Last checked {SITE.updated}. Google and the rules around it change, so I review these pages from time to time.</p>
      </div>
    </aside>
  );
}
