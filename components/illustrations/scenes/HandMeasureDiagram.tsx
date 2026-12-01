import { useId } from "react";

/**
 * HandMeasureDiagram — explains the home fitting method (4:3, cropped to 364 × 273):
 * an open, palm-down hand with two dimensions (A: width across the knuckles,
 * B: index-finger length) beside a printed paper template carrying four grip
 * reference circles (20 / 25 / 30 / 35 mm). Blueprint-thin annotation lines.
 * Server component; scales to its container. Labels are sized to stay
 * legible at ~320px wide.
 *
 * Ids come from useId(), so render each placement as its own element: one
 * element shown in two places (e.g. a hidden mobile copy and a desktop panel)
 * would share ids, and the copy whose ids resolve into a display:none subtree
 * loses its gradient and mask fills.
 */

type Props = { className?: string; title?: string };

const SKIN = {
  hi: "#E2B796",
  light: "#D3A27E",
  base: "#C08B64",
  dark: "#8E5C3D",
};
const INK = "#173D32";
const MUTED = "#545D59";

const rad = (a: number) => (a * Math.PI) / 180;
const r2 = (n: number) => Math.round(n * 100) / 100;

type FingerSpec = { x: number; y: number; a: number; len: number; w: number };

/* Palm-down right hand: thumb on the left. Bases sit on the knuckle line. */
const FINGERS: FingerSpec[] = [
  { x: 89, y: 152, a: -96, len: 66, w: 17.5 }, // index
  { x: 110, y: 148, a: -90.5, len: 74, w: 18 }, // middle
  { x: 131, y: 150, a: -85, len: 68, w: 17 }, // ring
  { x: 150, y: 158, a: -76, len: 52, w: 15 }, // little
];
const THUMB: FingerSpec[] = [
  { x: 84, y: 226, a: -130, len: 32, w: 21 },
  {
    x: 84 + Math.cos(rad(-130)) * 32,
    y: 226 + Math.sin(rad(-130)) * 32,
    a: -110,
    len: 26,
    w: 18.5,
  },
];
const PALM =
  "M78 162C78 148 86 141 98 141H148C161 141 168 150 167 163L163 236C161 252 154 262 150 274V300H94V274C88 262 81 250 79 236Z";

/* Index-finger geometry for dimension B */
const IDX = FINGERS[0];
const ux = Math.cos(rad(IDX.a));
const uy = Math.sin(rad(IDX.a));
const px = Math.cos(rad(IDX.a - 90)); // perpendicular, pointing left of the finger
const py = Math.sin(rad(IDX.a - 90));
const B_OFF = 20;
const bStart = {
  x: IDX.x + 4 * ux + px * B_OFF,
  y: IDX.y + 4 * uy + py * B_OFF,
};
const bEnd = {
  x: IDX.x + (IDX.len + IDX.w / 2) * ux + px * B_OFF,
  y: IDX.y + (IDX.len + IDX.w / 2) * uy + py * B_OFF,
};

/* Template circles */
const CIRCLE_GAP = 8;
const CIRCLE_R = [20, 25, 30, 35].map((mm) => ({ mm, r: mm * 0.52 }));
const ROW_W = CIRCLE_R.reduce((s, c) => s + c.r * 2, 0) + CIRCLE_GAP * (CIRCLE_R.length - 1);
/** Circles laid out in a row, centred on the sheet (x = 297). */
const CIRCLES = CIRCLE_R.map((c, i) => ({
  ...c,
  cx: 297 - ROW_W / 2 + CIRCLE_R.slice(0, i).reduce((s, p) => s + p.r * 2 + CIRCLE_GAP, 0) + c.r,
}));
const rowY = 132;

function Capsule({ f, grow = 0 }: { f: FingerSpec; grow?: number }) {
  return (
    <rect
      x={-f.w / 2 - grow}
      y={-f.w / 2 - grow}
      width={f.len + f.w + grow * 2}
      height={f.w + grow * 2}
      rx={f.w / 2 + grow}
      transform={`translate(${r2(f.x)} ${r2(f.y)}) rotate(${f.a})`}
    />
  );
}

function Arrow({ x, y, a }: { x: number; y: number; a: number }) {
  return <path d="M0 0L-7 -3.2L-7 3.2Z" transform={`translate(${r2(x)} ${r2(y)}) rotate(${a})`} fill={INK} />;
}

function Badge({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g transform={`translate(${r2(x)} ${r2(y)})`}>
      <circle r="13" fill={INK} />
      <text y="5.9" textAnchor="middle" fontSize="17" fontWeight="700" fill="#F8F6EF" fontFamily="inherit">
        {label}
      </text>
    </g>
  );
}

export function HandMeasureDiagram({ className, title }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${uid}-${n})`;
  const all = [...FINGERS, ...THUMB];

  return (
    <svg
      viewBox="30 26 364 273"
      xmlns="http://www.w3.org/2000/svg"
      className={className ?? "block h-auto w-full"}
      role={title ? "img" : undefined}
      aria-labelledby={title ? `${uid}-title` : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title id={`${uid}-title`}>{title}</title> : null}
      <defs>
        <pattern id={id("grid")} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke={INK} strokeWidth="0.6" opacity="0.12" />
        </pattern>
        <radialGradient id={id("gridFade")} cx="0.4" cy="0.5" r="0.6">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.7" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={id("gridMask")} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="300">
          <rect width="400" height="300" fill={url("gridFade")} />
        </mask>
        <linearGradient id={id("skin")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={SKIN.hi} />
          <stop offset="0.55" stopColor={SKIN.light} />
          <stop offset="1" stopColor={SKIN.base} />
        </linearGradient>
        <linearGradient id={id("wristFade")} gradientUnits="userSpaceOnUse" x1="0" y1="246" x2="0" y2="298">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={id("handMask")} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="300">
          <rect width="400" height="300" fill={url("wristFade")} />
        </mask>
        <linearGradient id={id("paper")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFEFA" />
          <stop offset="1" stopColor="#F7F2E6" />
        </linearGradient>
        <filter id={id("shadow")} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* blueprint grid, softly vignetted */}
      <rect width="400" height="300" fill={url("grid")} mask={url("gridMask")} />

      {/* ── Hand ── */}
      <g mask={url("handMask")}>
        {/* outline pass, then fill pass, so overlaps merge into one silhouette */}
        <g fill={SKIN.dark} opacity="0.85">
          <path d={PALM} transform="translate(0 0)" stroke={SKIN.dark} strokeWidth="2.4" />
          {all.map((f, i) => (
            <Capsule key={i} f={f} grow={1.2} />
          ))}
        </g>
        <g fill={url("skin")}>
          <path d={PALM} />
          {all.map((f, i) => (
            <Capsule key={i} f={f} />
          ))}
        </g>
        {/* finger separations, knuckles, nails — kept very light */}
        <g fill="none" stroke={SKIN.dark} strokeLinecap="round" strokeWidth="0.9" opacity="0.45">
          {FINGERS.map((f, i) => {
            const k1 = 0.42;
            const k2 = 0.72;
            const p1 = {
              x: f.x + Math.cos(rad(f.a)) * f.len * k1,
              y: f.y + Math.sin(rad(f.a)) * f.len * k1,
            };
            const p2 = {
              x: f.x + Math.cos(rad(f.a)) * f.len * k2,
              y: f.y + Math.sin(rad(f.a)) * f.len * k2,
            };
            return (
              <g key={i}>
                <path d={`M${r2(p1.x - 5)} ${r2(p1.y + 1)}q5 -2.4 10 0`} />
                <path d={`M${r2(p2.x - 4)} ${r2(p2.y + 1)}q4 -2 8 0`} opacity="0.7" />
              </g>
            );
          })}
          <path d="M94 146q4 -3 8 0M115 143q4 -3 8 0M136 146q4 -3 8 0" opacity="0.8" />
          <path d="M104 170C106 196 108 220 112 240M126 168C128 194 130 218 132 238" opacity="0.35" />
        </g>
        <g fill="#F1D3BC" opacity="0.8">
          {FINGERS.map((f, i) => {
            const t = f.len + f.w / 2 - 8;
            return (
              <rect
                key={i}
                x={-4.5}
                y={-f.w * 0.27}
                width={10}
                height={f.w * 0.54}
                rx={f.w * 0.25}
                transform={`translate(${r2(f.x + Math.cos(rad(f.a)) * t)} ${r2(f.y + Math.sin(rad(f.a)) * t)}) rotate(${f.a})`}
              />
            );
          })}
        </g>
        {/* thin silver bangle */}
        <path
          d="M94 262C110 268 134 268 150 262"
          stroke="#B9C0BD"
          strokeWidth="3.4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M95 260.5C111 266 133 266 149 260.5"
          stroke="#fff"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>

      {/* ── Dimension A: hand width across the knuckles ── */}
      <g stroke={INK} strokeWidth="1.2" fill="none" strokeLinecap="round">
        <path d="M77.5 144V176M168 144V176" strokeDasharray="2 3" opacity="0.7" />
        <path d="M79 166H166.5" />
        <path d="M168 166H185" opacity="0.7" />
      </g>
      <Arrow x={79} y={166} a={180} />
      <Arrow x={166.5} y={166} a={0} />
      <Badge x={199} y={166} label="A" />

      {/* ── Dimension B: index-finger length ── */}
      <g stroke={INK} strokeWidth="1.2" fill="none" strokeLinecap="round">
        <path
          d={`M${r2(bStart.x - px * B_OFF * 0.75)} ${r2(bStart.y - py * B_OFF * 0.75)}L${r2(bStart.x + px * 5)} ${r2(bStart.y + py * 5)}M${r2(bEnd.x - px * B_OFF * 0.75)} ${r2(bEnd.y - py * B_OFF * 0.75)}L${r2(bEnd.x + px * 5)} ${r2(bEnd.y + py * 5)}`}
          strokeDasharray="2 3"
          opacity="0.7"
        />
        <path d={`M${r2(bStart.x)} ${r2(bStart.y)}L${r2(bEnd.x)} ${r2(bEnd.y)}`} />
      </g>
      <Arrow x={bStart.x} y={bStart.y} a={IDX.a + 180} />
      <Arrow x={bEnd.x} y={bEnd.y} a={IDX.a} />
      <Badge x={(bStart.x + bEnd.x) / 2 - 16} y={(bStart.y + bEnd.y) / 2} label="B" />

      {/* ── Printed template sheet ── */}
      <g transform="rotate(-2.5 297 150)">
        <rect
          x="214"
          y="44"
          width="170"
          height="220"
          rx="6"
          fill="#1F2A25"
          opacity="0.16"
          filter={url("shadow")}
          transform="translate(2 5)"
        />
        <rect x="212" y="40" width="170" height="220" rx="6" fill={url("paper")} />
        <rect
          x="221"
          y="49"
          width="152"
          height="202"
          rx="3"
          fill="none"
          stroke={INK}
          strokeWidth="1"
          strokeDasharray="5 4"
          opacity="0.55"
        />
        {/* scissors on the cut line */}
        <g transform="translate(244 251)" stroke={INK} strokeWidth="1.1" fill="#FFFEFA" opacity="0.8">
          <circle cx="-5" cy="4.5" r="2.6" />
          <circle cx="-5" cy="-4.5" r="2.6" />
          <path d="M-3 3.2L8 -2M-3 -3.2L8 2" fill="none" strokeLinecap="round" />
        </g>
        <text x="231" y="76" fontSize="16" fontWeight="700" fill={INK} fontFamily="inherit">
          Printed template
        </text>
        <path d="M232 86H276" stroke={INK} strokeWidth="1" opacity="0.35" />

        {/* grip reference circles */}
        {CIRCLES.map((c) => (
          <g key={c.mm}>
            <circle cx={c.cx} cy={rowY} r={c.r} fill="#DCE8DC" opacity="0.7" />
            <circle cx={c.cx} cy={rowY} r={c.r} fill="none" stroke={INK} strokeWidth="1.2" />
            <path
              d={`M${r2(c.cx - 3)} ${rowY}H${r2(c.cx + 3)}M${r2(c.cx)} ${rowY - 3}V${rowY + 3}`}
              stroke={INK}
              strokeWidth="0.8"
              opacity="0.6"
            />
            <text
              x={r2(c.cx)}
              y={rowY + 36}
              textAnchor="middle"
              fontSize="16.5"
              fontWeight="700"
              fill={INK}
              fontFamily="inherit"
            >
              {c.mm}
            </text>
          </g>
        ))}
        <text x="297" y={rowY + 56} textAnchor="middle" fontSize="13.5" fill={MUTED} fontFamily="inherit">
          grip diameter, mm
        </text>

        {/* write-in fields + a print-scale check ruler */}
        <g fontSize="15" fontWeight="700" fill={INK} fontFamily="inherit">
          <text x="232" y="218">
            A
          </text>
          <text x="304" y="218">
            B
          </text>
        </g>
        <path d="M247 219H290M319 219H362" stroke={INK} strokeWidth="1" opacity="0.45" />
        <g stroke={INK} strokeWidth="0.9" opacity="0.5">
          <path d="M232 236H362" />
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${232 + i * 10} 236V${i % 5 === 0 ? 230 : 233}`} />
          ))}
        </g>
      </g>
    </svg>
  );
}
