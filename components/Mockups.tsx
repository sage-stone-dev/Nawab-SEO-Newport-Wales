// Work illustrations: what the work and reports look like. Drawn in code, so they are light and sharp.
// Every one carries an "Example only" label. The numbers are samples, NOT results from a real client.

function Frame({ title, children, caption }: { title: string; children: React.ReactNode; caption?: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_18px_40px_-26px_rgba(16,36,43,.45)]">
      <div className="flex items-center gap-2 border-b border-ink/10 bg-paper px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-pin/70" /><span className="h-2.5 w-2.5 rounded-full bg-bridge/80" /><span className="h-2.5 w-2.5 rounded-full bg-usk/60" />
        <span className="ml-2 truncate text-xs font-semibold text-ink/70">{title}</span>
        <span className="ml-auto shrink-0 rounded-full bg-mist px-2 py-0.5 text-[10px] font-medium text-ink/70">Example only</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
      <figcaption className="border-t border-ink/10 px-4 py-2.5 text-xs text-ink/70">{caption ?? 'Illustration with sample numbers. Not a real client result.'}</figcaption>
    </figure>
  );
}

export function SearchConsoleMock() {
  const clicks = [8, 9, 9, 11, 10, 13, 14, 13, 16, 18, 17, 21, 24, 23, 27, 31];
  const imps = [30, 34, 33, 40, 44, 47, 52, 55, 60, 66, 70, 74, 82, 88, 93, 101];
  const pts = (a: number[], max: number) => a.map((v, i) => `${(i / (a.length - 1)) * 300},${100 - (v / max) * 90}`).join(' ');
  return (
    <Frame title="Search performance report (sample)">
      <div className="grid grid-cols-3 gap-2 text-center">
        {[['Clicks', '31'], ['Calls', '12'], ['Avg. position', '4.1']].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-paper p-2"><p className="text-[11px] text-ink/70">{k}</p><p className="font-display text-xl font-bold">{v}</p></div>
        ))}
      </div>
      <svg viewBox="0 0 300 110" className="mt-3 w-full" role="img" aria-label="Sample line chart: clicks and impressions rising over 16 weeks">
        {[25, 50, 75].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#DCE4F4" />)}
        <polyline points={pts(imps, 105)} fill="none" stroke="#2343D6" strokeWidth="2.5" strokeLinejoin="round" />
        <polyline points={pts(clicks, 105)} fill="none" stroke="#E5383B" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <p className="mt-1 flex gap-4 text-[11px] text-ink/65"><span><b className="text-usk">━</b> Views in Google</span><span><b className="text-pin">━</b> Clicks to the website</span></p>
    </Frame>
  );
}

export function ProfileMock() {
  return (
    <Frame title="Google Business Profile (sample)">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-usk font-display text-lg font-bold text-white">M</div>
        <div>
          <p className="font-display text-lg font-bold leading-tight">Example Plumbing Newport</p>
          <p className="text-sm text-ink/70">Plumber · Serves Newport and nearby</p>
          <p className="text-sm"><b>4.8</b> <span className="text-bridge">★★★★★</span> <span className="text-ink/70">(sample)</span></p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2 text-center text-[11px] font-semibold">
        {['Call', 'Website', 'Directions', 'Message'].map((b) => <span key={b} className="rounded-full border border-usk/40 py-1.5 text-usk">{b}</span>)}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-[13px] text-ink/80">
        {['Leak repairs', 'Boiler repairs', 'Drain unblocking', 'Bathroom fitting'].map((s) => <li key={s} className="flex gap-2"><span className="text-usk">✓</span>{s}</li>)}
      </ul>
      <p className="mt-3 text-[13px] text-ink/70">Open · Closes 6pm · Emergency call-outs</p>
      <div className="mt-3 grid grid-cols-3 gap-2" aria-hidden>
        {['#C9D6F2', '#C9D6F2', '#E4EAF6'].map((c, i) => <div key={i} className="h-14 rounded-md" style={{ background: c }} />)}
      </div>
    </Frame>
  );
}

export function AiAnswerMock() {
  return (
    <Frame title="Asking an AI assistant (sample)" caption="Illustration of how an AI answer can look. No one can guarantee a mention. Sample text only.">
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-ink px-4 py-2 text-sm text-paper">Who is a good plumber in Newport?</div>
      <div className="mt-3 max-w-[92%] rounded-2xl rounded-bl-sm bg-paper px-4 py-3 text-sm leading-relaxed">
        <p>Here are a few Newport plumbers with clear services and good reviews:</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li><b>Example Plumbing Newport</b>: boilers and leaks, open 7 days.</li>
          <li><b>Sample Heating Ltd</b>: central heating and gas safety.</li>
        </ol>
        <p className="mt-2 text-xs text-ink/70">Sources: business websites and Google listings.</p>
      </div>
    </Frame>
  );
}

export function AuditMock() {
  const rows = [
    ['Main category matches the job', 'Fix', 'pin'],
    ['Opening hours include bank holidays', 'Fix', 'pin'],
    ['At least 10 recent photos', 'Add', 'bridge'],
    ['Replies to reviews', 'Good', 'usk'],
    ['Page for each main service', 'Add', 'bridge'],
    ['Name, address, phone match everywhere', 'Good', 'usk'],
  ] as const;
  const col = { pin: 'bg-pin/10 text-pin', bridge: 'bg-bridge/20 text-[#7a5600]', usk: 'bg-usk/10 text-usk' };
  return (
    <Frame title="Audit report: fix list (sample)">
      <ul className="divide-y divide-ink/10 text-sm">
        {rows.map(([t, s, c]) => (
          <li key={t} className="flex items-center justify-between gap-3 py-2"><span>{t}</span><span className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-bold ${col[c]}`}>{s}</span></li>
        ))}
      </ul>
    </Frame>
  );
}

export function KeywordMock() {
  const rows = [['plumber newport', 'Buy now', 'Easy'], ['emergency plumber maindee', 'Buy now', 'Easy'], ['how to bleed a radiator', 'Learning', 'Skip'], ['boiler service np19', 'Buy now', 'Medium']];
  return (
    <Frame title="Keyword research sheet (sample)">
      <table className="w-full text-left text-sm">
        <thead><tr className="text-xs text-ink/70"><th className="pb-2 font-semibold">Search</th><th className="pb-2 font-semibold">Why they search</th><th className="pb-2 font-semibold">Chance</th></tr></thead>
        <tbody className="divide-y divide-ink/10">
          {rows.map(([a, b, c]) => <tr key={a}><td className="py-2 pr-2 font-medium">{a}</td><td className="py-2 pr-2 text-ink/70">{b}</td><td className="py-2">{c}</td></tr>)}
        </tbody>
      </table>
    </Frame>
  );
}
