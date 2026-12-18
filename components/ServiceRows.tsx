import Link from 'next/link';
import Icon, { SERVICE_ICON } from '@/components/Icons';
import { SERVICES } from '@/lib/site';

export default function ServiceRows() {
  return (
    <ul className="mt-10 border-t border-ink/15">
      {SERVICES.map((s) => (
        <li key={s.slug} className="border-b border-ink/15">
          <Link href={`/services/${s.slug}`} className="group grid items-center gap-x-6 gap-y-2 py-6 transition-colors hover:bg-white md:grid-cols-[auto_1fr_1.2fr_auto] md:px-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-usk/10 text-usk transition-colors group-hover:bg-usk group-hover:text-white"><Icon name={SERVICE_ICON[s.slug] ?? 'check'} size={24} /></span>
            <h3 className="font-display text-2xl font-extrabold leading-tight sm:text-[1.7rem]">{s.title}</h3>
            <p className="leading-relaxed text-ink/70">{s.short}</p>
            <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition group-hover:border-bridge group-hover:bg-bridge md:flex"><Icon name="arrow" size={20} className="transition-transform group-hover:translate-x-0.5" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
