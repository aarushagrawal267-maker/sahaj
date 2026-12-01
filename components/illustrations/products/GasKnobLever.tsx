import { useId, type ReactNode } from "react";

/**
 * Gas-Knob Lever — soft "clay render" illustrations in pure SVG.
 * Server components: no client JS. Transparent backgrounds; scale to width.
 */

type IllustrationProps = { className?: string; title?: string };

/* Palette (kept local so the SVG is self-contained) */
const TC = { light: "#E2A586", base: "#C77B5B", mid: "#B46A4B", dark: "#A65F42", deep: "#86492F", rim: "#F2C7AE" };
const SKIN = { light: "#C8916A", base: "#B07A55", dark: "#8E5C3D", line: "#7A4B2F" };
const FOREST = "#173D32";
const MUTED = "#545D59";
const INK_TC = "#9B5235";

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Outline of the convex hull of two circles (a tapered capsule). */
function hull(x1: number, y1: number, ra: number, x2: number, y2: number, rb: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy);
  const a = Math.atan2(dy, dx);
  const t = Math.acos((ra - rb) / d);
  const p = (cx: number, cy: number, r: number, ang: number) => `${r2(cx + r * Math.cos(ang))} ${r2(cy + r * Math.sin(ang))}`;
  return [
    `M${p(x1, y1, ra, a + t)}`,
    `L${p(x2, y2, rb, a + t)}`,
    `A${rb} ${rb} 0 0 0 ${p(x2, y2, rb, a - t)}`,
    `L${p(x1, y1, ra, a - t)}`,
    `A${ra} ${ra} 0 1 0 ${p(x1, y1, ra, a + t)}Z`,
  ].join(" ");
}

/** Half-circle arc on the side of a cylinder that faces direction `ang` (print layer line). */
function sideArc(cx: number, cy: number, r: number, ang: number) {
  const s = ang - Math.PI / 2 + 0.06;
  const e = ang + Math.PI / 2 - 0.06;
  return `M${r2(cx + r * Math.cos(s))} ${r2(cy + r * Math.sin(s))} A${r} ${r} 0 0 1 ${r2(cx + r * Math.cos(e))} ${r2(cy + r * Math.sin(e))}`;
}

function Svg({
  uid,
  title,
  viewBox,
  className,
  children,
}: {
  uid: string;
  title?: string;
  viewBox: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      className={className ?? "block h-auto w-full"}
      role={title ? "img" : undefined}
      aria-labelledby={title ? `${uid}-title` : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title id={`${uid}-title`}>{title}</title> : null}
      {children}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Render: 3/4 view of a stove knob fitted with the lever sleeve             */
/* -------------------------------------------------------------------------- */

export function GasKnobLever({ className, title }: IllustrationProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;

  // Geometry (oblique projection: depth runs toward the viewer, down-right)
  const B = { x: 160, y: 246 }; // knob base on the fascia
  const D = { x: 0.6, y: 0.8 }; // depth direction (unit)
  const at = (t: number) => ({ x: B.x + D.x * t, y: B.y + D.y * t });
  // The stove's own black knob runs from the fascia (t=0) to K1 (t=50).
  // The printed sleeve is a collar around its middle (t=12 → 30); the knob's
  // ridged front stands proud of the collar, so the fit reads at any size.
  const RK = 33; // knob radius
  const K1 = at(50); // knob front face
  const S0 = at(12); // sleeve back
  const F = at(30); // sleeve front face centre
  const R = 49; // sleeve outer radius
  const HOLE = 36.5; // sleeve opening (knob + clearance)
  const pa = (-14 * Math.PI) / 180; // paddle angle
  const L = 98; // paddle length from the knob axis (short — less to snag)
  const Tip = { x: F.x + L * Math.cos(pa), y: F.y + L * Math.sin(pa) };
  const paddle = hull(F.x, F.y, 30, Tip.x, Tip.y, 20);
  const depthAng = Math.atan2(D.y, D.x);
  const layers = Array.from({ length: 5 }, (_, i) => at(12 + ((i + 1) * 18) / 6));
  const extrude = Array.from({ length: 8 }, (_, i) => 18 - i * 2.4); // paddle depth copies (back → front)
  // Knurled ribs on the visible (upper-left) side of the knob.
  const ribs = Array.from({ length: 11 }, (_, i) => depthAng + Math.PI + ((i - 5) * 0.24));

  // Flame tongues around the burner
  const flames = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return { x: 200 + 37 * Math.cos(a), y: 117 + 9.5 * Math.sin(a), front: Math.sin(a) > 0 };
  });
  const tongue = (x: number, y: number) =>
    `M${r2(x - 3.6)} ${r2(y)} Q${r2(x - 3.4)} ${r2(y - 9)} ${r2(x)} ${r2(y - 17)} Q${r2(x + 3.4)} ${r2(y - 9)} ${r2(x + 3.6)} ${r2(y)}Z`;

  return (
    <Svg uid={uid} title={title} viewBox="0 0 400 400" className={className}>
      <defs>
        <linearGradient id={id("fade")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.24" stopColor="#fff" />
          <stop offset="0.76" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={id("mask")} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="400">
          <rect width="400" height="400" fill={url("fade")} />
        </mask>
        <linearGradient id={id("glass")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#454B48" />
          <stop offset="1" stopColor="#1C211F" />
        </linearGradient>
        <linearGradient id={id("trim")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#C5CBC8" />
          <stop offset="1" stopColor="#858E8A" />
        </linearGradient>
        <linearGradient id={id("steel")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#EEF0EF" />
          <stop offset="0.45" stopColor="#DDE1DF" />
          <stop offset="0.85" stopColor="#C5CBC8" />
          <stop offset="1" stopColor="#A7AFAB" />
        </linearGradient>
        <linearGradient id={id("sheen")} x1="0" x2="1" y1="0" y2="0.35">
          <stop offset="0.18" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.3" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.42" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.7" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.78" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.86" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <pattern id={id("brush")} width="400" height="2.6" patternUnits="userSpaceOnUse">
          <rect width="400" height="0.7" fill="#fff" opacity="0.45" />
          <rect y="1.6" width="400" height="0.5" fill="#7d8682" opacity="0.08" />
        </pattern>
        <radialGradient id={id("brass")} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#E6CB8A" />
          <stop offset="0.6" stopColor="#C9A45C" />
          <stop offset="1" stopColor="#A8823C" />
        </radialGradient>
        <linearGradient id={id("flame")} x1="0" x2="0" y1="1" y2="0">
          <stop offset="0" stopColor="#2F6FD0" />
          <stop offset="0.55" stopColor="#6FA4EC" stopOpacity="0.9" />
          <stop offset="1" stopColor="#B9D5F7" stopOpacity="0.15" />
        </linearGradient>
        <radialGradient id={id("bezel")} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#D3D8D6" />
          <stop offset="1" stopColor="#8E9793" />
        </radialGradient>
        <linearGradient id={id("knob")} gradientUnits="userSpaceOnUse" x1={F.x - 34} y1={F.y + 26} x2={F.x + 34} y2={F.y - 26}>
          <stop offset="0" stopColor="#3A403D" />
          <stop offset="0.5" stopColor="#1E2321" />
          <stop offset="1" stopColor="#2E3431" />
        </linearGradient>
        <radialGradient id={id("knobFace")} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#4A514E" />
          <stop offset="0.55" stopColor="#2A302D" />
          <stop offset="1" stopColor="#151917" />
        </radialGradient>
        <linearGradient id={id("side")} gradientUnits="userSpaceOnUse" x1={F.x - 44} y1={F.y + 30} x2={F.x + 44} y2={F.y - 30}>
          <stop offset="0" stopColor={TC.mid} />
          <stop offset="0.5" stopColor={TC.deep} />
          <stop offset="1" stopColor={TC.dark} />
        </linearGradient>
        <linearGradient id={id("face")} gradientUnits="userSpaceOnUse" x1={F.x - 50} y1={F.y - 60} x2={F.x + 70} y2={F.y + 50}>
          <stop offset="0" stopColor={TC.light} />
          <stop offset="0.55" stopColor={TC.base} />
          <stop offset="1" stopColor={TC.mid} />
        </linearGradient>
        <radialGradient id={id("dimple")} cx="0.62" cy="0.66" r="0.7">
          <stop offset="0" stopColor="#D99A7D" />
          <stop offset="0.7" stopColor={TC.base} />
          <stop offset="1" stopColor={TC.dark} />
        </radialGradient>
        <radialGradient id={id("contact")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#1f2a25" stopOpacity="0.28" />
          <stop offset="1" stopColor="#1f2a25" stopOpacity="0" />
        </radialGradient>
        <filter id={id("blur")} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id={id("soft")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <g id={id("faceShape")}>
          <circle cx={F.x} cy={F.y} r={R} />
          <path d={paddle} />
        </g>
        <path id={id("paddle")} d={paddle} />
      </defs>

      {/* ground contact */}
      <ellipse cx="200" cy="350" rx="170" ry="12" fill={url("contact")} />

      {/* ---------- stove segment (faded at the edges) ---------- */}
      <g mask={url("mask")}>
        {/* glass top */}
        <path d="M66 82H334L374 170H26Z" fill={url("glass")} />
        <path d="M118 82H160L128 170H80Z" fill="#fff" opacity="0.05" />
        {/* burner */}
        <ellipse cx="200" cy="124" rx="68" ry="17" fill="#121614" />
        <ellipse cx="200" cy="123" rx="66" ry="15.5" fill="none" stroke="#5B6460" strokeWidth="1.2" opacity="0.7" />
        {flames.filter((f) => !f.front).map((f, i) => (
          <path key={`b${i}`} d={tongue(f.x, f.y)} fill={url("flame")} opacity="0.7" />
        ))}
        <path d="M163 117v6a37 9.5 0 0 0 74 0v-6Z" fill="#8C6A2E" />
        <ellipse cx="200" cy="117" rx="37" ry="9.5" fill={url("brass")} />
        <ellipse cx="200" cy="116.5" rx="17" ry="4.2" fill="#6E5527" />
        <ellipse cx="197" cy="115.5" rx="9" ry="1.6" fill="#F1DDA8" opacity="0.7" />
        {flames.filter((f) => f.front).map((f, i) => (
          <path key={`f${i}`} d={tongue(f.x, f.y)} fill={url("flame")} />
        ))}
        {/* steel trim between top and fascia */}
        <rect x="24" y="168" width="352" height="9" rx="4.5" fill={url("trim")} />
        {/* brushed steel fascia */}
        <path d="M24 176H376V312Q376 334 354 334H46Q24 334 24 312Z" fill={url("steel")} />
        <path d="M24 176H376V312Q376 334 354 334H46Q24 334 24 312Z" fill={url("brush")} />
        <path d="M24 176H376V312Q376 334 354 334H46Q24 334 24 312Z" fill={url("sheen")} />
        <path d="M30 331H370" stroke="#858E8A" strokeWidth="1.2" opacity="0.6" />
        {/* printed markings beside the knob */}
        <g fill="#545D59" opacity="0.55">
          <circle cx={B.x} cy={B.y - 70} r="2.6" />
          <path d={`M${B.x - 76} ${B.y + 8}c-5-6 -4-11 0-17c4 6 5 11 0 17Z`} />
          <path d={`M${B.x - 58} ${B.y + 50}c-3-4 -3-7 0-10c3 3 3 6 0 10Z`} />
        </g>
      </g>

      {/* ---------- knob + lever ---------- */}
      {/* cast shadows on the fascia */}
      <g filter={url("blur")} fill="#1d2420" opacity="0.3">
        <circle cx={F.x + 16} cy={F.y + 14} r={R - 4} />
        <path d={paddle} transform="translate(18 20)" />
      </g>

      {/* chrome bezel around the stove's knob */}
      <circle cx={B.x} cy={B.y} r="56" fill={url("bezel")} />
      <circle cx={B.x} cy={B.y} r="56" fill="none" stroke="#7E8783" strokeWidth="0.8" />
      <circle cx={B.x + 1} cy={B.y + 1} r="48" fill="#202523" />

      {/* sleeve collar (side wall) */}
      <line x1={S0.x} y1={S0.y} x2={F.x} y2={F.y} stroke={url("side")} strokeWidth={R * 2} strokeLinecap="round" />
      <g fill="none" stroke="#4A2414" strokeWidth="0.8" opacity="0.16">
        {layers.map((c, i) => (
          <path key={i} d={sideArc(c.x, c.y, R, depthAng)} />
        ))}
      </g>

      {/* paddle extrusion (stacked copies) */}
      {extrude.map((t) => (
        <use key={t} href={`#${id("paddle")}`} fill={TC.dark} transform={`translate(${r2(-D.x * t)} ${r2(-D.y * t)})`} />
      ))}
      <g fill="none" stroke="#4A2414" strokeWidth="0.8" opacity="0.14">
        {[6, 12].map((t) => (
          <path key={t} d={paddle} transform={`translate(${r2(-D.x * t)} ${r2(-D.y * t)})`} />
        ))}
      </g>

      {/* sleeve face: rim highlight, then gradient body */}
      <use href={`#${id("faceShape")}`} fill={TC.rim} transform="translate(-1.6 -1.6)" />
      <use href={`#${id("faceShape")}`} fill={url("face")} />
      {/* smooth, softly domed paddle — a broad highlight instead of ridges */}
      <path
        d={hull(F.x + 58 * Math.cos(pa), F.y + 58 * Math.sin(pa), 11, Tip.x - 6, Tip.y + 1.5, 9)}
        fill="#fff"
        opacity="0.16"
        filter={url("soft")}
      />
      <ellipse cx={F.x - 26} cy={F.y - 26} rx="16" ry="8" fill="#fff" opacity="0.2" filter={url("soft")} transform={`rotate(-40 ${F.x - 26} ${F.y - 26})`} />

      {/* opening in the sleeve, shadowed */}
      <circle cx={F.x} cy={F.y} r={HOLE + 1.4} fill={TC.deep} opacity="0.55" />
      <circle cx={F.x} cy={F.y} r={HOLE} fill="#141816" />

      {/* the stove's own knob, standing proud of the sleeve */}
      <line x1={F.x} y1={F.y} x2={K1.x} y2={K1.y} stroke={url("knob")} strokeWidth={RK * 2} strokeLinecap="round" />
      <g stroke="#6B7370" strokeWidth="1.6" strokeLinecap="round" opacity="0.75">
        {ribs.map((a, i) => (
          <line
            key={i}
            x1={r2(F.x + (RK - 0.8) * Math.cos(a) + D.x * 3)}
            y1={r2(F.y + (RK - 0.8) * Math.sin(a) + D.y * 3)}
            x2={r2(K1.x + (RK - 0.8) * Math.cos(a))}
            y2={r2(K1.y + (RK - 0.8) * Math.sin(a))}
          />
        ))}
      </g>
      {/* knob front face with its pointer */}
      <circle cx={K1.x} cy={K1.y} r={RK} fill={url("knobFace")} />
      <circle cx={K1.x} cy={K1.y} r={RK - 0.8} fill="none" stroke="#5E6663" strokeWidth="1.2" opacity="0.8" />
      <circle cx={K1.x} cy={K1.y} r={RK - 9} fill="none" stroke="#000" strokeWidth="1" opacity="0.35" />
      <path
        d={`M${r2(K1.x - 4)} ${r2(K1.y - 4)} L${r2(K1.x - 21)} ${r2(K1.y - 21)}`}
        stroke="#E7EAE8"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <ellipse cx={K1.x - 12} cy={K1.y - 14} rx="12" ry="6" fill="#fff" opacity="0.1" transform={`rotate(-35 ${K1.x - 12} ${K1.y - 14})`} />
    </Svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Diagram: Today (pinch & twist) vs Concept (palm push) — side view          */
/* -------------------------------------------------------------------------- */

function StoveSide({ uid }: { uid: string }) {
  const url = (n: string) => `url(#${uid}-${n})`;
  return (
    <g>
      {/* worktop shadow + body */}
      <ellipse cx="62" cy="252" rx="70" ry="6" fill={url("contact")} />
      <path d="M0 96H92Q100 96 100 104V246H0Z" fill={url("steelV")} mask={url("fadeL")} />
      <path d="M0 96H92Q100 96 100 104V246H0Z" fill={url("brushV")} mask={url("fadeL")} />
      <rect x="0" y="88" width="100" height="10" rx="5" fill="#2A2F2D" mask={url("fadeL")} />
      {/* burner + flame on top — kept well clear of the knob */}
      <rect x="26" y="80" width="40" height="8" rx="2" fill="#B08A45" mask={url("fadeL")} />
      <path d="M30 80q1-8 4-13q3 7 3 13Z M38 80q2-10 5-16q3 10 3 16Z M47 80q2-10 5-16q3 10 3 16Z M56 80q1-8 4-13q3 7 3 13Z" fill={url("flameV")} opacity="0.9" />
    </g>
  );
}

function TwistGlyph({ x, y, ry }: { x: number; y: number; ry: number }) {
  // rotation about the knob axis, drawn as an ellipse arc with an arrowhead
  return (
    <g fill="none" stroke={FOREST} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x} ${y - ry} A9 ${ry} 0 1 1 ${x - 7} ${y + ry * 0.7}`} />
      <path d={`M${x - 1} ${y + ry * 0.62} l-6 ${r2(ry * 0.08)} l1.4 -6.2`} />
    </g>
  );
}

function PushArrow({ x, y }: { x: number; y: number }) {
  return (
    <g fill="none" stroke={FOREST} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x + 26} ${y}H${x}`} />
      <path d={`M${x + 6} ${y - 5}L${x} ${y}L${x + 6} ${y + 5}`} />
    </g>
  );
}

function Pill({ x, y, w, text, filled }: { x: number; y: number; w: number; text: string; filled?: boolean }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 13} width={w} height="26" rx="13" fill={filled ? TC.dark : "#F8F6EF"} stroke={filled ? "none" : "#CFC8B8"} />
      <text
        x={x}
        y={y + 4.8}
        textAnchor="middle"
        fontSize="13.5"
        fontWeight="700"
        fill={filled ? "#FFFFFF" : FOREST}
        style={{ fontFamily: "var(--font-display), system-ui, sans-serif", letterSpacing: "0.01em" }}
      >
        {text}
      </text>
    </g>
  );
}

export function GasKnobBeforeAfter({ className, title }: IllustrationProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const KY = 168; // knob axis height

  return (
    <Svg uid={uid} title={title} viewBox="0 0 480 300" className={className}>
      <defs>
        <linearGradient id={id("fadeG")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.55" stopColor="#fff" />
        </linearGradient>
        <mask id={id("fadeL")} maskUnits="userSpaceOnUse" x="-10" y="0" width="130" height="300">
          <rect x="-10" y="0" width="130" height="300" fill={url("fadeG")} />
        </mask>
        <linearGradient id={id("steelV")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#C5CBC8" />
          <stop offset="0.7" stopColor="#DDE1DF" />
          <stop offset="0.93" stopColor="#EEF0EF" />
          <stop offset="1" stopColor="#A7AFAB" />
        </linearGradient>
        <pattern id={id("brushV")} width="300" height="2.6" patternUnits="userSpaceOnUse">
          <rect width="300" height="0.7" fill="#fff" opacity="0.4" />
        </pattern>
        <linearGradient id={id("flameV")} x1="0" x2="0" y1="1" y2="0">
          <stop offset="0" stopColor="#2F6FD0" />
          <stop offset="0.6" stopColor="#6FA4EC" stopOpacity="0.85" />
          <stop offset="1" stopColor="#B9D5F7" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id={id("contact")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#1f2a25" stopOpacity="0.22" />
          <stop offset="1" stopColor="#1f2a25" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("knobV")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4A514D" />
          <stop offset="0.35" stopColor="#2A302D" />
          <stop offset="1" stopColor="#161A18" />
        </linearGradient>
        <linearGradient id={id("tcV")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={TC.light} />
          <stop offset="0.45" stopColor={TC.base} />
          <stop offset="1" stopColor={TC.dark} />
        </linearGradient>
        <linearGradient id={id("skin")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={SKIN.light} />
          <stop offset="0.6" stopColor={SKIN.base} />
          <stop offset="1" stopColor={SKIN.dark} />
        </linearGradient>
        <linearGradient id={id("fadeHG")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={id("fadeR")} maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="300">
          <rect x="0" y="0" width="206" height="300" fill="#fff" />
          <rect x="206" y="0" width="30" height="300" fill={url("fadeHG")} />
        </mask>
        <pattern id={id("layers")} width="6" height="3" patternUnits="userSpaceOnUse">
          <rect width="6" height="0.7" fill="#4A2414" opacity="0.14" />
        </pattern>
      </defs>

      {/* panel divider */}
      <line x1="240" y1="44" x2="240" y2="248" stroke="#CFC8B8" strokeWidth="1" strokeDasharray="2 5" strokeLinecap="round" />

      {/* ------------------------- TODAY ------------------------- */}
      <g>
        <Pill x={120} y={24} w={74} text="Today" />
        <g transform="translate(4 0)">
          <StoveSide uid={uid} />
          {/* small knob: bezel + body + horizontal fin */}
          <rect x="100" y={KY - 26} width="6" height="52" rx="2" fill="#C5CBC8" />
          <rect x="105" y={KY - 22} width="26" height="44" rx="6" fill={url("knobV")} />
          <rect x="128" y={KY - 7} width="16" height="14" rx="4" fill={url("knobV")} />
          <rect x="108" y={KY - 19} width="20" height="3" rx="1.5" fill="#fff" opacity="0.18" />

          {/* pinching hand: thumb on top of the fin, index curled beneath */}
          <g mask={url("fadeR")}>
            <path d="M196 190c-6 10-4 26 6 32c10 6 26 4 40-2v-36Z" fill={SKIN.dark} />
            <path d="M198 186c-4 8-2 18 4 22" stroke={SKIN.line} strokeWidth="1.2" fill="none" opacity="0.4" strokeLinecap="round" />
            <path d="M190 156c4-12 20-18 34-16l22 4v66l-28 2c-14 0-26-8-30-20c-4-10-2-24 2-36Z" fill={url("skin")} />
            <path d="M210 186c-14 10-40 14-62-2" fill="none" stroke={SKIN.base} strokeWidth="12" strokeLinecap="round" />
            <path d="M210 190c-14 10-40 12-60-2" fill="none" stroke={SKIN.dark} strokeWidth="3" strokeLinecap="round" opacity="0.35" />
            <path d="M173 190q-2 3 0 6" stroke={SKIN.line} strokeWidth="1.2" fill="none" opacity="0.55" strokeLinecap="round" />
            <path d={hull(204, 157, 11, 141, 155, 6.5)} fill={SKIN.light} />
            <path d={hull(204, 160, 11, 141, 158, 6.5)} fill={SKIN.dark} opacity="0.25" />
            <path d={hull(204, 157, 10.4, 141, 155, 6)} fill={SKIN.light} />
            <ellipse cx="147.5" cy="151.5" rx="5.2" ry="2.2" fill="#E8C3A4" />
            <path d="M172 150q2 5 0 10" stroke={SKIN.line} strokeWidth="1.1" fill="none" opacity="0.45" strokeLinecap="round" />
            <path d="M228 140c-5 22-5 46 0 70" fill="none" stroke="#D9C28A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M227 142c-4 20-4 42 0 64" fill="none" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" opacity="0.55" />
          </g>
          {/* strain marks */}
          <g stroke={INK_TC} strokeWidth="1.8" strokeLinecap="round">
            <path d="M150 140l-5-9M160 138l1-10M169 141l6-8" />
          </g>
          <TwistGlyph x={118} y={KY} ry={36} />
          <PushArrow x={152} y={KY + 62} />
        </g>
        <text x="120" y="276" textAnchor="middle" fontSize="15" fontWeight="600" fill={FOREST} style={{ fontFamily: "inherit" }}>
          Pinch &amp; twist
        </text>
      </g>

      {/* ------------------------- CONCEPT ------------------------- */}
      <g>
        <Pill x={360} y={24} w={86} text="Concept" filled />
        <g transform="translate(244 0)">
          <StoveSide uid={uid} />
          {/* same knob, now inside the lever sleeve (shown cut away) */}
          <rect x="100" y={KY - 26} width="6" height="52" rx="2" fill="#C5CBC8" />
          {/* sleeve + short paddle pointing down (clear of the flame) */}
          <path d={`M112 ${KY - 30}h22q8 0 8 8v62q0 6 -4 10v20q0 9 -9 9h-4q-9 0 -9-9v-22q-4 -2 -4 -8v-62Z`} fill={url("tcV")} />
          <path d={`M112 ${KY - 30}h22q8 0 8 8v62q0 6 -4 10v20q0 9 -9 9h-4q-9 0 -9-9v-22q-4 -2 -4 -8v-62Z`} fill={url("layers")} />
          <path d={`M114 ${KY - 27}h19q6 0 6 6`} stroke={TC.rim} strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.8" />
          {/* cut-away: the cavity, and the stove's own knob sitting in it */}
          <rect x="111" y={KY - 23.5} width="25" height="47" rx="3" fill={TC.deep} />
          <rect x="105" y={KY - 22} width="27" height="44" rx="5" fill={url("knobV")} />
          <rect x="108" y={KY - 19} width="21" height="3" rx="1.5" fill="#fff" opacity="0.18" />
          <path d={`M117 ${KY - 15}v30M122 ${KY - 15}v30M127 ${KY - 15}v30`} stroke="#5B625F" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />

          {/* open palm pressing the lever face (seen from the thumb side) */}
          <g mask={url("fadeR")}>
            <path d="M150 76c8-4 16-2 18 6l4 46c2 18 6 34 14 48c8 14 22 26 40 32l20 4v52l-40-6c-26-4-50-14-60-34c-6-12-8-30-8-50v-64c0-16 2-30 12-34Z" fill={url("skin")} />
            <path d="M154 84c4 0 6 4 6 10v40" stroke={SKIN.line} strokeWidth="1.2" fill="none" opacity="0.3" strokeLinecap="round" />
            <path d="M163 128q4 2 8 0M164 104q4 2 7 0" stroke={SKIN.line} strokeWidth="1.2" fill="none" opacity="0.4" strokeLinecap="round" />
            <path d={hull(184, 204, 11, 156, 164, 6.5)} fill={SKIN.dark} opacity="0.3" transform="translate(2 2)" />
            <path d={hull(184, 204, 11, 156, 164, 6.5)} fill={SKIN.light} />
            <ellipse cx="157.5" cy="168" rx="2.3" ry="4.6" transform="rotate(-35 157.5 168)" fill="#E8C3A4" />
            <path d="M226 206c-5 18-5 36 0 52" fill="none" stroke="#D9C28A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M225 208c-4 16-4 32 0 48" fill="none" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" opacity="0.55" />
          </g>
          <TwistGlyph x={124} y={KY} ry={42} />
          <PushArrow x={186} y={KY - 64} />
        </g>
        <text x="360" y="276" textAnchor="middle" fontSize="15" fontWeight="600" fill={FOREST} style={{ fontFamily: "inherit" }}>
          Palm push
        </text>
      </g>

      {/* honesty label */}
      <text x="240" y="296" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUTED} style={{ fontFamily: "inherit", letterSpacing: "0.08em" }}>
        CONCEPTUAL ILLUSTRATION
      </text>
    </Svg>
  );
}
