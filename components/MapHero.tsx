// Stylised Newport: River Usk, the Transporter Bridge, and a three-result "local pack".
// This is the one memorable element of the site.
const rows = [
  { n: 'Your business', r: '4.9', c: '86', tag: 'Open now', you: true },
  { n: 'Competitor A', r: '4.6', c: '41', tag: 'Closes 5pm', you: false },
  { n: 'Competitor B', r: '4.4', c: '29', tag: 'Open now', you: false },
];

function Pin({ x, y, n, cls, you }: { x: number; y: number; n: number; cls: string; you?: boolean }) {
  return (
    <g className={`pin-drop ${cls}`} style={{ transformBox: 'fill-box' }}>
      <path
        d={`M${x} ${y} c-12 -16 -18 -24 -18 -33 a18 18 0 1 1 36 0 c0 9 -6 17 -18 33z`}
        fill={you ? '#D7263D' : '#10242B'}
      />
      <circle cx={x} cy={y - 33} r="10" fill="#F4F6F5" />
      <text x={x} y={y - 28.5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#10242B">{n}</text>
    </g>
  );
}

export default function MapHero() {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-[0_1px_0_rgba(16,36,43,.15),0_24px_48px_-24px_rgba(16,36,43,.35)]">
      <svg viewBox="0 0 480 300" role="img" aria-label="Stylised map of Newport with the River Usk, the Transporter Bridge and three map pins" className="block w-full">
        <rect width="480" height="300" fill="#E6EDEB" />
        {/* streets */}
        <g stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none">
          <path d="M0 80 L190 96 L330 60 L480 78" />
          <path d="M40 300 L120 150 L250 120 L420 40" />
          <path d="M300 300 L330 170 L480 140" />
          <path d="M150 0 L170 200 L150 300" />
        </g>
        <g stroke="#fff" strokeWidth="3" fill="none" opacity=".8">
          <path d="M0 160 L110 170" /><path d="M360 0 L380 110" /><path d="M200 210 L300 250 L480 240" />
        </g>
        {/* parks */}
        <rect x="20" y="200" width="90" height="60" rx="14" fill="#CFE0D6" />
        <rect x="380" y="180" width="80" height="70" rx="14" fill="#CFE0D6" />
        {/* River Usk */}
        <path d="M250 0 C 270 60, 215 90, 245 140 S 300 210, 270 300" fill="none" stroke="#9CC3CB" strokeWidth="34" strokeLinecap="round" />
        <path d="M250 0 C 270 60, 215 90, 245 140 S 300 210, 270 300" fill="none" stroke="#BFDDE2" strokeWidth="26" strokeLinecap="round" />
        {/* Transporter Bridge */}
        <g stroke="#10242B" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M196 232 V150 M218 232 V150 M196 150 H218 M196 170 L218 150 M196 190 L218 170 M196 210 L218 190" />
          <path d="M298 214 V132 M320 214 V132 M298 132 H320 M298 152 L320 132 M298 172 L320 152 M298 192 L320 172" />
          <path d="M196 150 H320" strokeWidth="3" />
          <path d="M257 150 V176" strokeWidth="1.5" />
        </g>
        <rect x="249" y="176" width="16" height="7" rx="1.5" fill="#F0B429" stroke="#10242B" strokeWidth="1.2" />
        <text x="258" y="262" textAnchor="middle" fontSize="11" fill="#1F5C66" fontWeight="600">River Usk</text>
        <text x="86" y="120" textAnchor="middle" fontSize="10" fill="#4a6870">Newport city centre</text>
        <text x="410" y="128" textAnchor="middle" fontSize="10" fill="#4a6870">Maindee</text>
        <Pin x={118} y={102} n={3} cls="pin-drop-3" />
        <Pin x={372} y={96} n={2} cls="pin-drop-2" />
        <Pin x={160} y={196} n={1} cls="pin-drop-1" you />
      </svg>
      <ul className="divide-y divide-ink/10" aria-label="Example of the three Google Map Pack results">
        {rows.map((r, i) => (
          <li
            key={r.n}
            className="row-in flex items-center gap-3 px-4 py-3"
            style={{ animationDelay: `${0.5 + i * 0.3}s` }}
          >
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${r.you ? 'bg-pin text-white' : 'bg-ink text-paper'}`}>
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className={`truncate font-semibold ${r.you ? '' : 'text-ink/70'}`}>{r.n}</p>
              <p className="text-xs text-ink/60">
                <span className="font-semibold text-ink">{r.r}</span>{' '}
                <span className="text-bridge" aria-hidden>★★★★★</span> ({r.c}) · {r.tag}
              </p>
            </div>
            {r.you && <span className="rounded-md bg-pin/10 px-2 py-1 text-xs font-semibold text-pin">Where you want to be</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
