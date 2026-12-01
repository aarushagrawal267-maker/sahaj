import { useId } from "react";

/**
 * Tower-Bolt Lever — a marigold lever that clips onto the small knob of a
 * classic Indian tower bolt, turning a fingertip pinch into a whole-hand grip.
 */

type Props = { className?: string; title?: string };

const M = { light: "#F4D892", base: "#E9BD63", dark: "#C3953A", deep: "#8F6A22" };

function a11y(id: string, title?: string) {
  return title
    ? ({ role: "img", "aria-labelledby": `${id}-title` } as const)
    : ({ "aria-hidden": true, focusable: "false" } as const);
}

/* ------------------------------------------------------------------ */
/* Shared drawing (local 480 × 480 space)                              */
/* ------------------------------------------------------------------ */

/** Knob centre in scene space — the lever pivots here. */
const KNOB = { x: 204, y: 206 };

/** Paddle outline in lever space (origin on the knob, pointing up). */
const PADDLE =
  "M -12.5 -6 C -13.5 -46 -23 -88 -24.5 -112 A 24.5 24.5 0 0 1 24.5 -112 C 23 -88 13.5 -46 12.5 -6 Z";

function BoltDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-door`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#C4D1D3" />
        <stop offset="0.55" stopColor="#A8B9BD" />
        <stop offset="1" stopColor="#91A4A9" />
      </linearGradient>
      <linearGradient id={`${id}-panel`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#B3C3C6" />
        <stop offset="1" stopColor="#9BAEB3" />
      </linearGradient>
      <linearGradient id={`${id}-jamb`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F1EADB" />
        <stop offset="1" stopColor="#DCCFB5" />
      </linearGradient>
      <linearGradient id={`${id}-plate`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F7F8F8" />
        <stop offset="0.35" stopColor="#DDE1DF" />
        <stop offset="0.8" stopColor="#B4BBB7" />
        <stop offset="1" stopColor="#959E9A" />
      </linearGradient>
      <linearGradient id={`${id}-rod`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7C8581" />
        <stop offset="0.28" stopColor="#E9ECEB" />
        <stop offset="0.4" stopColor="#FFFFFF" />
        <stop offset="0.72" stopColor="#B4BBB7" />
        <stop offset="1" stopColor="#6E7773" />
      </linearGradient>
      <radialGradient id={`${id}-screw`} cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.5" stopColor="#C5CBC8" />
        <stop offset="1" stopColor="#6E7773" />
      </radialGradient>
      <radialGradient id={`${id}-ball`} cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.35" stopColor="#DDE1DF" />
        <stop offset="0.8" stopColor="#959E9A" />
        <stop offset="1" stopColor="#6E7773" />
      </radialGradient>
      <linearGradient id={`${id}-lever`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={M.light} />
        <stop offset="0.35" stopColor="#EFCB7A" />
        <stop offset="0.62" stopColor={M.base} />
        <stop offset="1" stopColor={M.dark} />
      </linearGradient>
      <radialGradient id={`${id}-boss`} cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor={M.light} />
        <stop offset="0.55" stopColor={M.base} />
        <stop offset="1" stopColor={M.dark} />
      </radialGradient>
      <radialGradient id={`${id}-dimple`} cx="0.62" cy="0.7" r="0.7">
        <stop offset="0" stopColor={M.light} />
        <stop offset="0.6" stopColor={M.base} />
        <stop offset="1" stopColor={M.dark} />
      </radialGradient>
      <radialGradient id={`${id}-floor`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#173D32" stopOpacity="0.3" />
        <stop offset="0.6" stopColor="#173D32" stopOpacity="0.1" />
        <stop offset="1" stopColor="#173D32" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      <filter id={`${id}-tight`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.2" />
      </filter>
      <clipPath id={`${id}-paddle`}>
        <path d={PADDLE} />
        <circle cx="0" cy="0" r="21" />
      </clipPath>
    </defs>
  );
}

function Screw({ id, x, y, r = 6, a = 20 }: { id: string; x: number; y: number; r?: number; a?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 0.8} fill="#6E7773" opacity="0.35" />
      <circle r={r} fill={`url(#${id}-screw)`} />
      <path
        d={`M ${-r * 0.7} 0 H ${r * 0.7}`}
        transform={`rotate(${a})`}
        stroke="#59625E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </g>
  );
}

function Lever({ id }: { id: string }) {
  const layers = Array.from({ length: 46 }, (_, i) => -140 + i * 3.4);
  return (
    <g>
      {/* cast shadow on the door */}
      <g transform="translate(9 11)" filter={`url(#${id}-soft)`} opacity="0.32">
        <path d={PADDLE} fill="#16302A" />
        <circle r="21" fill="#16302A" />
      </g>
      <path d={PADDLE} fill={`url(#${id}-lever)`} />
      <circle r="21" fill={`url(#${id}-boss)`} />
      <g clipPath={`url(#${id}-paddle)`}>
        {layers.map((y) => (
          <path key={y} d={`M -30 ${y} H 30`} stroke={M.deep} strokeOpacity="0.13" strokeWidth="0.8" />
        ))}
        {/* thickness edge on the shaded side */}
        <path d={PADDLE} fill="none" stroke={M.deep} strokeOpacity="0.35" strokeWidth="3" transform="translate(1.6 0.6)" />
      </g>
      {/* finger dish near the tip */}
      <ellipse cx="0" cy="-110" rx="14" ry="19" fill={`url(#${id}-dimple)`} />
      <ellipse cx="0" cy="-110" rx="14" ry="19" fill="none" stroke={M.deep} strokeOpacity="0.18" />
      {/* specular edge */}
      <path
        d="M -9 -18 C -10 -50 -17 -86 -19.5 -110 A 19.5 19.5 0 0 1 -6 -131"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.6"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* clip ring around the bolt knob */}
      <circle r="12.5" fill={M.dark} />
      <circle r="12.5" fill="none" stroke={M.deep} strokeOpacity="0.4" />
      <circle r="9" fill={`url(#${id}-ball)`} />
      <circle cx="-2.6" cy="-3" r="2.4" fill="#FFFFFF" opacity="0.9" />
      <path d="M -15 -12 A 19 19 0 0 1 4 -19" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

const GRAIN = [
  "M 78 60 C 82 150 74 260 80 420",
  "M 132 60 C 128 170 136 300 130 420",
  "M 186 60 C 190 140 182 300 188 420",
  "M 252 60 C 248 180 256 290 250 420",
  "M 300 60 C 304 160 296 280 302 420",
];

/** The tower bolt on a painted door, with or without the lever. */
const HL = {
  fill: "none",
  stroke: "#173D32",
  strokeWidth: 1.6,
  strokeDasharray: "4 4",
  vectorEffect: "non-scaling-stroke",
} as const;

function BoltScene({ id, lever, highlight }: { id: string; lever: boolean; highlight?: "knob" | "lever" }) {
  return (
    <g>
      <ellipse cx="240" cy="438" rx="200" ry="16" fill={`url(#${id}-floor)`} />

      {/* door gap */}
      <rect x="326" y="62" width="30" height="352" fill="#3F4945" opacity="0.55" />

      {/* door slab */}
      <rect x="38" y="64" width="300" height="364" rx="18" fill="#7A8E94" />
      <rect x="28" y="52" width="300" height="364" rx="18" fill={`url(#${id}-door)`} />
      <g stroke="#2B3A36" strokeOpacity="0.05" strokeWidth="1.2" fill="none">
        {GRAIN.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {/* raised panels */}
      {[
        { y: 80, h: 84 },
        { y: 318, h: 78 },
      ].map(({ y, h }) => (
        <g key={y}>
          <rect x="60" y={y + 2} width="238" height={h} rx="9" fill="#8A9DA3" opacity="0.7" />
          <rect x="58" y={y} width="238" height={h} rx="9" fill={`url(#${id}-panel)`} />
          <rect x="58.5" y={y + 0.5} width="237" height={h - 1} rx="8.5" fill="none" stroke="#DDE6E8" strokeOpacity="0.8" />
          <rect x="72" y={y + 14} width="210" height={h - 28} rx="5" fill="none" stroke="#81949A" strokeOpacity="0.45" />
        </g>
      ))}
      <path d="M 40 54 H 316" stroke="#E6EDEE" strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" />

      {/* door frame (jamb) */}
      <rect x="356" y="64" width="106" height="364" rx="14" fill="#C2B293" />
      <rect x="346" y="52" width="106" height="364" rx="14" fill={`url(#${id}-jamb)`} />
      <path d="M 350 66 V 404" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />

      <g transform={`translate(${KNOB.x} 236) scale(1.16) translate(${-KNOB.x} -236)`}>
      {/* bolt: soft shadows */}
      <g filter={`url(#${id}-soft)`} opacity="0.35" fill="#16302A">
        <rect x="116" y="212" width="196" height="64" rx="10" />
        <rect x="366" y="212" width="52" height="64" rx="8" />
      </g>

      {/* mounting plate */}
      <rect x="112" y="204" width="196" height="64" rx="10" fill={`url(#${id}-plate)`} />
      <rect x="112.5" y="204.5" width="195" height="63" rx="9.5" fill="none" stroke="#7C8581" strokeOpacity="0.5" />
      <path d="M 122 206.5 H 298" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      <Screw id={id} x={127} y={217} a={30} />
      <Screw id={id} x={127} y={255} a={-40} />
      <Screw id={id} x={294} y={217} a={70} />
      <Screw id={id} x={294} y={255} a={10} />
      {/* locking notch */}
      <path d="M 196 218 V 228" stroke="#59625E" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" />

      {/* keeper on the frame */}
      <rect x="362" y="204" width="52" height="64" rx="8" fill={`url(#${id}-plate)`} />
      <rect x="362.5" y="204.5" width="51" height="63" rx="7.5" fill="none" stroke="#7C8581" strokeOpacity="0.5" />
      <Screw id={id} x={402} y={216} r={5} a={50} />
      <Screw id={id} x={402} y={256} r={5} a={-20} />

      {/* sliding rod */}
      <g filter={`url(#${id}-tight)`} opacity="0.4">
        <rect x="146" y="231" width="244" height="22" rx="11" fill="#16302A" />
      </g>
      <rect x="146" y="225" width="244" height="22" rx="11" fill={`url(#${id}-rod)`} />
      <ellipse cx="152" cy="236" rx="5" ry="10" fill="#C5CBC8" opacity="0.7" />

      {/* guide straps */}
      {[150, 250, 366].map((x) => (
        <g key={x}>
          <rect x={x} y="218" width={x === 366 ? 30 : 32} height="36" rx="6" fill={`url(#${id}-rod)`} />
          <rect x={x + 0.5} y="218.5" width={(x === 366 ? 30 : 32) - 1} height="35" rx="5.5" fill="none" stroke="#59625E" strokeOpacity="0.45" />
        </g>
      ))}

      {/* knob: stem + ball, standing proud of the rod */}
      <g filter={`url(#${id}-tight)`} opacity="0.4" fill="#16302A">
        <ellipse cx={KNOB.x + 10} cy={KNOB.y + 26} rx="11" ry="8" />
      </g>
      <path
        d={`M ${KNOB.x + 4} 236 L ${KNOB.x - 3} ${KNOB.y + 4} L ${KNOB.x + 5} ${KNOB.y + 2} L ${KNOB.x + 12} 234 Z`}
        fill="#A7AFAB"
      />
      <circle cx={KNOB.x} cy={KNOB.y} r="11" fill={`url(#${id}-ball)`} />
      <circle cx={KNOB.x} cy={KNOB.y} r="11" fill="none" stroke="#59625E" strokeOpacity="0.4" />
      <circle cx={KNOB.x - 3.5} cy={KNOB.y - 4} r="2.6" fill="#FFFFFF" />

      {lever && (
        <g transform={`translate(${KNOB.x} ${KNOB.y}) rotate(14)`}>
          <Lever id={id} />
        </g>
      )}
      {highlight === "knob" && (
        <circle cx={KNOB.x} cy={KNOB.y} r="27" {...HL} />
      )}
      {highlight === "lever" && (
        <g transform={`translate(${KNOB.x} ${KNOB.y}) rotate(14)`}>
          <path d="M -30 8 C -32 -40 -38 -84 -39 -112 A 39 39 0 0 1 39 -112 C 38 -84 32 -40 30 8 A 30 30 0 0 1 -30 8 Z" {...HL} />
        </g>
      )}
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Exports                                                             */
/* ------------------------------------------------------------------ */

/** Square "hero render": tower bolt with the marigold lever clipped on. */
export function TowerBoltLever({ className, title }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg viewBox="0 0 480 480" width="100%" className={className} {...a11y(id, title)}>
      {title && <title id={`${id}-title`}>{title}</title>}
      <BoltDefs id={id} />
      <BoltScene id={id} lever />
    </svg>
  );
}

const INK = "#173D32";
const MUTED = "#545D59";
const DISPLAY = { fontFamily: "var(--font-display), ui-sans-serif, system-ui, sans-serif" };

/** Wide, labelled conceptual comparison: original bolt vs. bolt with lever. */
export function TowerBoltComparison({ className, title }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const s = 0.76;
  const panels = [
    { x: 200, lever: false, heading: "Original object", line1: "Small knob", line2: "needs a firm fingertip pinch" },
    { x: 600, lever: true, heading: "Adaptive accessory", line1: "Longer lever", line2: "room for a whole-hand grip" },
  ];
  return (
    <svg viewBox="0 0 800 550" width="100%" className={className} {...a11y(id, title)}>
      {title && <title id={`${id}-title`}>{title}</title>}
      <BoltDefs id={id} />
      <line x1="400" y1="24" x2="400" y2="470" stroke={INK} strokeOpacity="0.18" strokeDasharray="2 7" strokeLinecap="round" />

      {panels.map((p) => {
        const tx = p.x - 240 * s;
        const ty = 50;
        return (
          <g key={p.heading}>
            <text x={p.x} y="44" textAnchor="middle" fontSize="26" fontWeight="700" fill={INK} style={DISPLAY}>
              {p.heading}
            </text>
            <g transform={`translate(${tx} ${ty}) scale(${s})`}>
              <BoltScene id={id} lever={p.lever} highlight={p.lever ? "lever" : "knob"} />
            </g>

            <text x={p.x} y="438" textAnchor="middle" fontSize="24" fontWeight="600" fill={INK}>
              {p.line1}
            </text>
            <text x={p.x} y="468" textAnchor="middle" fontSize="24" fill={MUTED}>
              {p.line2}
            </text>
          </g>
        );
      })}

      <g transform="translate(400 522)">
        <rect x="-138" y="-19" width="276" height="38" rx="19" fill="#FFFFFF" fillOpacity="0.55" stroke={INK} strokeOpacity="0.25" />
        <text y="8" textAnchor="middle" fontSize="21" fontWeight="600" fill={INK} letterSpacing="0.3">
          Conceptual illustration
        </text>
      </g>
    </svg>
  );
}
