// Brand logo: a map pin with an "N" inside. Pin = local search, N = Nawab.
export function LogoMark({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lg-t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#16327A" /><stop offset="1" stopColor="#0B1B3A" /></linearGradient>
        <linearGradient id="lg-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFCB5C" /><stop offset="1" stopColor="#FFA81F" /></linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#lg-t)" />
      <path d="M32 57C20.5 43.5 14.5 35.5 14.5 26.5a17.5 17.5 0 1 1 35 0c0 9-6 17-17.5 30.5z" fill="url(#lg-p)" />
      <path d="M24.5 33V19.5L39.5 33V19.5" fill="none" stroke="#0B1B3A" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ tone = 'dark', size = 40 }: { tone?: 'dark' | 'light'; size?: number }) {
  const main = tone === 'dark' ? 'text-ink' : 'text-white';
  const sub = tone === 'dark' ? 'text-ink/70' : 'text-white/65';
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark size={size} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.35rem] font-extrabold tracking-tight ${main}`}>Nawab Khan</span>
        <span className={`mt-1 text-[0.72rem] font-semibold tracking-[0.02em] ${sub}`}>SEO Specialist, Newport</span>
      </span>
    </span>
  );
}
