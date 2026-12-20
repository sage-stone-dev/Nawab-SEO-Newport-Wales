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
        fill={you ? '#E5383B' : '#0B1B3A'}
      />
      <circle cx={x} cy={y - 33} r="10" fill="#F5F7FB" />
      <text x={x} y={y - 28.5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B1B3A">{n}</text>
    </g>
  );
}

export default function MapHero() {
  return (
    <figure className="overflow-hidden rounded-3xl bg-white shadow-[0_1px_0_rgba(16,36,43,.15),0_24px_48px_-24px_rgba(16,36,43,.35)]">
      <div className="relative">
        <svg viewBox="0 0 560 360" role="img" aria-label="Illustrated map of Newport showing the River Usk, the M4, the Transporter Bridge, neighbourhoods and three map pins" className="block w-full">
          <rect width="560" height="360" fill="#EEF2F9" />
          {/* parks */}
          <g fill="#D5EBDD">
            <path d="M40 150 q10 -24 46 -20 q30 6 24 34 q-10 26 -44 22 q-34 -6 -26 -36z" />
            <path d="M430 190 q22 -22 54 -8 q26 14 6 40 q-26 20 -54 6 q-18 -16 -6 -38z" />
            <path d="M120 40 q30 -14 56 2 q10 18 -8 28 q-30 8 -50 -6 q-6 -12 2 -24z" />
            <path d="M380 262 q30 -10 60 4 q10 14 -6 22 q-34 6 -56 -6z" />
          </g>
          {/* estuary */}
          <path d="M0 300 C 90 286, 200 306, 330 296 S 500 286, 560 296 V360 H0Z" fill="#BFD3FA" />
          <text x="110" y="336" fontSize="11" fill="#2343D6" fontWeight="600" fontStyle="italic">Severn Estuary</text>
          {/* minor roads */}
          <g stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none">
            <path d="M0 120 L120 132 L210 110 L330 124 L430 100 L560 116" />
            <path d="M20 250 L110 210 L200 200 L300 170 L420 150 L560 160" />
            <path d="M90 90 L110 220 L96 296" /><path d="M200 70 L214 170 L196 290" />
            <path d="M400 60 L414 160 L430 290" /><path d="M480 80 L500 170 L486 290" />
            <path d="M150 250 L260 230 L330 250 L420 240" />
          </g>
          {/* main roads (A48 / A4042 style) */}
          <g stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none">
            <path d="M0 190 L160 180 L260 150 L330 90 L420 40 L560 20" />
            <path d="M250 300 L262 210 L280 150 L270 60 L286 0" />
          </g>
          {/* M4 */}
          <path d="M0 62 C 120 48, 260 76, 380 56 S 520 44, 560 52" fill="none" stroke="#C47F00" strokeWidth="11" strokeLinecap="round" />
          <path d="M0 62 C 120 48, 260 76, 380 56 S 520 44, 560 52" fill="none" stroke="#FFB82E" strokeWidth="7" strokeLinecap="round" />
          <text x="40" y="44" fontSize="11" fill="#7A5200" fontWeight="700">M4</text>
          {/* River Usk */}
          <path d="M366 0 C 350 54, 306 84, 322 138 S 350 226, 300 300" fill="none" stroke="#BFD3FA" strokeWidth="26" strokeLinecap="round" />
          <path d="M366 0 C 350 54, 306 84, 322 138 S 350 226, 300 300" fill="none" stroke="#D7E3FC" strokeWidth="16" strokeLinecap="round" />
          <text x="352" y="196" fontSize="11" fill="#2343D6" fontWeight="600" transform="rotate(78 352 196)">River Usk</text>
          {/* Transporter Bridge */}
          <g stroke="#0B1B3A" strokeWidth="2" fill="none" strokeLinecap="round" transform="translate(236 214)">
            <path d="M0 62 V0 M20 62 V0 M0 0 H20 M0 14 L20 0 M0 30 L20 14 M0 46 L20 30" />
            <path d="M70 62 V0 M90 62 V0 M70 0 H90 M70 14 L90 0 M70 30 L90 14 M70 46 L90 30" />
            <path d="M0 0 H90" strokeWidth="3" /><path d="M45 0 V24" strokeWidth="1.5" />
          </g>
          <rect x="273" y="238" width="16" height="7" rx="1.5" fill="#FFB82E" stroke="#0B1B3A" strokeWidth="1.2" />
          <text x="270" y="290" fontSize="9.5" fill="#0B1B3A" textAnchor="middle" fontWeight="600">Transporter Bridge</text>
          {/* search radius */}
          <circle cx="226" cy="168" r="74" fill="#2343D6" fillOpacity=".06" stroke="#2343D6" strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="5 5" />
          {/* neighbourhood labels */}
          <g fontSize="10.5" fill="#5A6A8F" fontWeight="600" textAnchor="middle">
            <text x="226" y="116">Newport city centre</text>
            <text x="150" y="236">Pillgwenlly</text>
            <text x="428" y="144">Maindee</text>
            <text x="470" y="236">Lliswerry</text>
            <text x="86" y="108">Rogerstone</text>
            <text x="250" y="30">Bettws</text>
            <text x="470" y="30">Caerleon</text>
          </g>
          <Pin x={262} y={186} n={1} cls="pin-drop-1" you />
          <Pin x={190} y={224} n={3} cls="pin-drop-3" />
          <Pin x={420} y={176} n={2} cls="pin-drop-2" />
        </svg>
        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold shadow-md">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5A6A8F" strokeWidth="2.4" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
          trusted local business near me
        </div>
      </div>
      <ul className="divide-y divide-ink/10" aria-label="Example of the three Google Map Pack results">
        {rows.map((r, i) => (
          <li key={r.n} className="row-in flex items-center gap-3 px-4 py-3" style={{ animationDelay: `${0.5 + i * 0.3}s` }}>
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${r.you ? 'bg-pin text-white' : 'bg-ink text-paper'}`}>{i + 1}</span>
            <div className="min-w-0 flex-1">
              <p className={`truncate font-semibold ${r.you ? '' : 'text-ink/70'}`}>{r.n}</p>
              <p className="text-xs text-ink/70"><span className="font-semibold text-ink">{r.r}</span> <span className="text-bridge" aria-hidden>★★★★★</span> ({r.c}) · {r.tag}</p>
            </div>
            {r.you && <span className="rounded-md bg-pin/10 px-2 py-1 text-xs font-semibold text-[#B3262A]">Where you want to be</span>}
          </li>
        ))}
      </ul>
      <figcaption className="border-t border-ink/10 bg-paper px-4 py-2 text-xs text-ink/70">Illustration, not to scale. Names and ratings are examples, not real businesses.</figcaption>
    </figure>
  );
}
