/** 画面の下に敷く、夜の川沿いの工場街のシルエット（装飾）。スマホは工場まわりを切り出し、PCは全景 */
function RiverTownSvg({ uid, viewBox, className }: { uid: string; viewBox: string; className: string }) {
  return (
    <svg aria-hidden viewBox={viewBox} preserveAspectRatio="xMidYMax meet" className={className}>
      <defs>
        <linearGradient id={`${uid}-river`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12204a" />
          <stop offset="1" stopColor="#060a17" />
        </linearGradient>
        <radialGradient id={`${uid}-moon`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe8b0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffe8b0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 月 */}
      <circle cx={700} cy={40} r={46} fill={`url(#${uid}-moon)`} />
      <circle cx={700} cy={40} r={15} fill="#fbf4e2" opacity={0.9} />

      {/* 遠い山並み */}
      <path d="M0 150 L80 120 L160 142 L250 112 L330 140 L420 118 L520 146 L600 124 L700 140 L800 128 L800 220 L0 220 Z" fill="#0d1737" />

      {/* 町の家並み（左） */}
      <g fill="#0a122b">
        <rect x={30} y={140} width={36} height={32} />
        <path d="M24 140 L48 124 L72 140 Z" />
        <rect x={84} y={148} width={30} height={24} />
        <path d="M80 148 L99 134 L118 148 Z" />
        <rect x={132} y={132} width={22} height={40} />
      </g>
      <g fill="#ffd67c" opacity={0.75}>
        <rect x={42} y={150} width={7} height={8} />
        <rect x={92} y={156} width={6} height={7} />
        <rect x={139} y={142} width={6} height={7} />
      </g>

      {/* のこぎり屋根の工場（右）。窓にあかり */}
      <g transform="translate(470 96)">
        <rect x={0} y={34} width={230} height={44} fill="#0a122b" />
        <path d="M0 34 L0 14 L38 34 L38 14 L76 34 L76 14 L114 34 L114 14 L152 34 L152 14 L190 34 L190 14 L230 34 Z" fill="#0a122b" />
        <g fill="#ffd67c" opacity={0.85}>
          <path d="M2 30 L2 18 L30 32 Z" opacity={0.5} />
          <path d="M40 30 L40 18 L68 32 Z" opacity={0.5} />
          <path d="M78 30 L78 18 L106 32 Z" opacity={0.5} />
          <rect x={16} y={46} width={18} height={10} />
          <rect x={52} y={46} width={18} height={10} />
          <rect x={88} y={46} width={18} height={10} />
          <rect x={160} y={46} width={18} height={10} />
        </g>
        {/* 煙突と、ゆっくり上る湯気 */}
        <rect x={204} y={-24} width={12} height={58} fill="#0a122b" />
        <circle cx={214} cy={-34} r={7} fill="#a8b0d0" opacity={0.18} className="animate-floaty" />
        <circle cx={224} cy={-48} r={9} fill="#a8b0d0" opacity={0.12} className="animate-floaty" />
        {/* 看板 */}
        <rect x={118} y={40} width={34} height={12} rx={2} fill="#ffc247" opacity={0.85} />
      </g>

      {/* 橋 */}
      <path d="M220 168 Q300 140 380 168" stroke="#1a2552" strokeWidth={6} fill="none" />
      <path d="M214 168 L386 168" stroke="#1a2552" strokeWidth={4} />

      {/* 川 */}
      <rect x={0} y={172} width={800} height={48} fill={`url(#${uid}-river)`} />
      <g stroke="#ffd67c" strokeOpacity={0.25} strokeWidth={1.5} strokeLinecap="round">
        <path d="M530 184 h44 M600 194 h60 M560 206 h80 M690 186 h30" />
      </g>
      <g stroke="#79a8ff" strokeOpacity={0.22} strokeWidth={1.5} strokeLinecap="round">
        <path d="M60 186 h50 M240 194 h70 M360 182 h40 M120 206 h80 M300 210 h50" />
      </g>
    </svg>
  );
}

export function RiverTownArt() {
  const base = "pointer-events-none absolute inset-x-0 bottom-0 w-full";
  return (
    <>
      <RiverTownSvg uid="m" viewBox="360 0 440 220" className={`${base} h-auto sm:hidden`} />
      <RiverTownSvg uid="d" viewBox="0 0 800 220" className={`${base} hidden h-auto max-h-[38vh] sm:block`} />
    </>
  );
}
