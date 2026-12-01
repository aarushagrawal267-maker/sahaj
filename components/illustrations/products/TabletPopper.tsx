import { useId, type ReactNode } from "react";

/**
 * Tablet Popper — soft "clay render" illustrations in pure SVG.
 * Server components; transparent backgrounds; scale to container width.
 *
 * Geometry is drawn in a 400 × 400 "render space" seen from a slightly raised
 * front view (horizontal circles project to ellipses with ry = rx × K).
 */

type IllustrationProps = { className?: string; title?: string };

const TC = { light: "#E2A586", base: "#C77B5B", mid: "#B46A4B", dark: "#A65F42", deep: "#86492F", rim: "#F2C7AE" };
const SKIN = { light: "#C8916A", base: "#B07A55", dark: "#8E5C3D", line: "#7A4B2F" };
const FOREST = "#173D32";
const MUTED = "#545D59";

const K = 0.3;
const r2 = (n: number) => Math.round(n * 100) / 100;

/* ---- geometry (render space) ---- */
const BASE = { cx: 200, top: 250, bot: 276, rx: 160 };
const COL = { cx: 184, top: 198, bot: 244, rx: 66 };
const CAP = { cx: 184, plane: 140, skirt: 11, rx: 86, h: 58 };
const TRAY = { cx: 266, cy: 279, rx: 40 };
const SLOT = { y0: 210, y1: 248 };

/** Front (visible) half of a horizontal ellipse, right → left. */
const frontArc = (cx: number, y: number, rx: number) =>
  `M${r2(cx + rx)} ${r2(y)} A${r2(rx)} ${r2(rx * K)} 0 0 1 ${r2(cx - rx)} ${r2(y)}`;

/** Cylinder side + top-front silhouette. */
const cylinder = (cx: number, top: number, bot: number, rx: number) => {
  const ry = r2(rx * K);
  return `M${cx - rx} ${top}L${cx - rx} ${bot}A${rx} ${ry} 0 0 0 ${cx + rx} ${bot}L${cx + rx} ${top}A${rx} ${ry} 0 0 1 ${cx - rx} ${top}Z`;
};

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

function Svg({ uid, title, viewBox, className, children }: { uid: string; title?: string; viewBox: string; className?: string; children: ReactNode }) {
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

function Defs({ uid }: { uid: string }) {
  const id = (n: string) => `${uid}-${n}`;
  return (
    <defs>
      <linearGradient id={id("side")} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor={TC.mid} />
        <stop offset="0.18" stopColor={TC.light} />
        <stop offset="0.34" stopColor={TC.base} />
        <stop offset="0.8" stopColor={TC.dark} />
        <stop offset="1" stopColor={TC.deep} />
      </linearGradient>
      <linearGradient id={id("baseTop")} x1="0" x2="0.35" y1="0" y2="1">
        <stop offset="0" stopColor="#E9B497" />
        <stop offset="0.55" stopColor={TC.light} />
        <stop offset="1" stopColor={TC.base} />
      </linearGradient>
      <linearGradient id={id("colTop")} x1="0" x2="0.4" y1="0" y2="1">
        <stop offset="0" stopColor={TC.base} />
        <stop offset="1" stopColor={TC.light} />
      </linearGradient>
      <radialGradient id={id("dome")} cx="0.36" cy="0.26" r="0.82">
        <stop offset="0" stopColor="#F0BFA3" />
        <stop offset="0.3" stopColor={TC.light} />
        <stop offset="0.66" stopColor={TC.base} />
        <stop offset="1" stopColor={TC.dark} />
      </radialGradient>
      <linearGradient id={id("steel")} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#6F7874" />
        <stop offset="0.25" stopColor="#F4F6F5" />
        <stop offset="0.45" stopColor="#A7AFAB" />
        <stop offset="0.8" stopColor="#E3E7E5" />
        <stop offset="1" stopColor="#59625E" />
      </linearGradient>
      <linearGradient id={id("foil")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.4" stopColor="#E3E7E5" />
        <stop offset="0.7" stopColor="#C5CBC8" />
        <stop offset="1" stopColor="#EEF0EF" />
      </linearGradient>
      <linearGradient id={id("slotFade")} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#2A1810" stopOpacity="0" />
        <stop offset="1" stopColor="#2A1810" stopOpacity="0.75" />
      </linearGradient>
      <linearGradient id={id("recess")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#5E2F1C" />
        <stop offset="0.55" stopColor={TC.dark} />
        <stop offset="1" stopColor={TC.mid} />
      </linearGradient>
      <radialGradient id={id("contact")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#1f2a25" stopOpacity="0.3" />
        <stop offset="0.6" stopColor="#1f2a25" stopOpacity="0.1" />
        <stop offset="1" stopColor="#1f2a25" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={id("ao")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#4A2414" stopOpacity="0.35" />
        <stop offset="1" stopColor="#4A2414" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={id("skin")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor={SKIN.light} />
        <stop offset="0.6" stopColor={SKIN.base} />
        <stop offset="1" stopColor={SKIN.dark} />
      </linearGradient>
      <filter id={id("soft")} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
      <filter id={id("blur6")} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>
  );
}

/** A single tablet lying flat. */
function Tablet({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  const ry = r * 0.36;
  return (
    <g>
      <path d={`M${x - r} ${y}v3.4A${r} ${ry} 0 0 0 ${x + r} ${y + 3.4}V${y}Z`} fill="#D9D2C2" />
      <ellipse cx={x} cy={y} rx={r} ry={ry} fill="#FBF9F3" />
      <path d={`M${x - r * 0.55} ${y + ry * 0.2}L${x + r * 0.55} ${y - ry * 0.2}`} stroke="#CFC8B8" strokeWidth="0.9" strokeLinecap="round" />
    </g>
  );
}

/** The blister strip: silver foil card with clear pockets (tablets inside). */
function Strip({ uid, dx = 0 }: { uid: string; dx?: number }) {
  const url = (n: string) => `url(#${uid}-${n})`;
  const x0 = 22 + dx;
  const inserted = dx === 0;
  const x1 = inserted ? 146 : 132 + dx;
  const y0 = 215;
  const y1 = 240;
  const pockets = [48, 82].map((x) => x + dx);
  return (
    <g>
      {/* edge thickness + card face */}
      <path d={`M${x0} ${y1}H${x1 - 3}q3 0 3-3v5.6H${x0 + 3}q-3 0 -3-2.6Z`} fill="#8E9793" />
      <path d={`M${x0 + 3} ${y0}H${x1 - 3}q3 0 3 3V${y1}H${x0}V${y0 + 3}q0-3 3-3Z`} fill={url("foil")} />
      <path d={`M${x0 + 3} ${y0 + 0.6}H${x1 - 3}`} stroke="#fff" strokeWidth="1.2" />
      {/* clear pockets with a tablet in each */}
      {pockets.map((x) => (
        <g key={x}>
          <ellipse cx={x + 1} cy={229} rx="15" ry="5" fill="#8E9793" opacity="0.35" />
          <path d={`M${x - 14} 228A14 13 0 0 1 ${x + 14} 228A14 4.6 0 0 1 ${x - 14} 228Z`} fill="#EEF0EF" opacity="0.5" />
          <path d={`M${x - 9.5} 223v3a9.5 3.4 0 0 0 19 0V223`} fill="#D9D2C2" />
          <ellipse cx={x} cy={223} rx="9.5" ry="3.4" fill="#FBF9F3" />
          <path d={`M${x - 14} 228A14 13 0 0 1 ${x + 14} 228`} fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.9" />
          <path d={`M${x - 14} 228A14 4.6 0 0 0 ${x + 14} 228`} fill="none" stroke="#9AA39F" strokeWidth="0.8" opacity="0.6" />
          <ellipse cx={x - 5.5} cy={218} rx="3.6" ry="1.8" fill="#fff" opacity="0.95" />
        </g>
      ))}
      {/* disappears into the guide slot */}
      {inserted ? <rect x="114" y={y0 - 1} width={x1 - 114} height={y1 - y0 + 5} fill={url("slotFade")} /> : null}
    </g>
  );
}

/** The device. `press` lowers the cap (in render px); `strip` offsets the blister strip. */
function Device({ uid, press = 0, stripDx = 0, tablet = true }: { uid: string; press?: number; stripDx?: number; tablet?: boolean }) {
  const url = (n: string) => `url(#${uid}-${n})`;
  const b = BASE;
  const c = COL;
  const p = CAP.plane + press;
  const capTop = p - CAP.h;
  const capBot = p + CAP.skirt;
  const capR = CAP.rx;

  const domePath = `M${CAP.cx - capR} ${p}A${capR} ${CAP.h} 0 0 1 ${CAP.cx + capR} ${p}L${CAP.cx + capR} ${capBot}A${capR} ${r2(capR * K)} 0 0 1 ${CAP.cx - capR} ${capBot}Z`;
  const domeLayers = Array.from({ length: 13 }, (_, i) => {
    const h = 3 + i * 4.3;
    const rr = capR * Math.sqrt(1 - (h / CAP.h) ** 2);
    return frontArc(CAP.cx, p - h, rr);
  });

  const sx = c.cx - c.rx - 2;
  const slot = `M${sx} ${SLOT.y0}H${sx + 22}Q${sx + 34} ${SLOT.y0} ${sx + 34} ${SLOT.y0 + 12}V${SLOT.y1 - 12}Q${sx + 34} ${SLOT.y1} ${sx + 22} ${SLOT.y1}H${sx}Z`;

  return (
    <g>
      {/* contact shadows */}
      <ellipse cx={b.cx + 8} cy={b.bot + b.rx * K - 4} rx={b.rx + 26} ry="30" fill={url("contact")} />
      <ellipse cx={b.cx} cy={b.bot + b.rx * K - 2} rx={b.rx - 6} ry="10" fill="#1f2a25" opacity="0.22" filter={url("soft")} />

      {/* base puck: non-slip foot, side, top */}
      <path d={frontArc(b.cx, b.bot - 1, b.rx - 4)} fill="none" stroke="#2B2420" strokeWidth="6" />
      <path d={cylinder(b.cx, b.top, b.bot, b.rx)} fill={url("side")} />
      <g fill="none" stroke="#4A2414" strokeWidth="0.8" opacity="0.13">
        {[4, 8, 12, 16, 20, 24].map((d) => (
          <path key={d} d={frontArc(b.cx, b.top + d, b.rx)} />
        ))}
      </g>
      <ellipse cx={b.cx} cy={b.top} rx={b.rx} ry={b.rx * K} fill={url("baseTop")} />
      <path d={frontArc(b.cx, b.top + 1, b.rx - 1.5)} fill="none" stroke={TC.rim} strokeWidth="2" opacity="0.85" />

      {/* collection tray (recessed scoop) */}
      <ellipse cx={TRAY.cx} cy={TRAY.cy} rx={TRAY.rx} ry={TRAY.rx * K} fill={url("recess")} />
      <path d={frontArc(TRAY.cx, TRAY.cy, TRAY.rx)} fill="none" stroke={TC.rim} strokeWidth="1.6" opacity="0.9" />
      <path d={`M${TRAY.cx - TRAY.rx + 2} ${TRAY.cy - 1}A${TRAY.rx - 2} ${(TRAY.rx - 2) * K} 0 0 1 ${TRAY.cx + TRAY.rx - 2} ${TRAY.cy - 1}`} fill="none" stroke="#3E1E12" strokeWidth="1.4" opacity="0.5" />
      {tablet ? <Tablet x={TRAY.cx - 2} y={TRAY.cy + 1} r={13} /> : null}

      {/* column */}
      <ellipse cx={c.cx + 10} cy={c.bot + 8} rx={c.rx + 14} ry="16" fill={url("ao")} />
      <path d={cylinder(c.cx, c.top, c.bot, c.rx)} fill={url("side")} />
      <g fill="none" stroke="#4A2414" strokeWidth="0.8" opacity="0.13">
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={frontArc(c.cx, c.top + 4 + i * 4, c.rx)} />
        ))}
      </g>
      {/* chute mouth feeding the tray */}
      <path d={`M${c.cx + 30} ${c.bot + 18}v-10q0-9 9-9h6q9 0 9 9v${r2(10 - 6)}Z`} fill="#3E1E12" opacity="0.85" />
      {/* guide slot */}
      <path d={slot} fill="none" stroke={TC.rim} strokeWidth="3" opacity="0.6" transform="translate(0.5 1.5)" />
      <path d={slot} fill="#3A1C10" />
      <Strip uid={uid} dx={stripDx} />

      {/* column top + steel plunger shaft */}
      <ellipse cx={c.cx} cy={c.top} rx={c.rx} ry={c.rx * K} fill={url("colTop")} />
      <path d={frontArc(c.cx, c.top + 0.8, c.rx - 1)} fill="none" stroke={TC.rim} strokeWidth="1.6" opacity="0.8" />
      <ellipse cx={c.cx + 6} cy={c.top + 3} rx="46" ry="11" fill="#4A2414" opacity="0.35" filter={url("soft")} />
      <path d={cylinder(c.cx, capBot - 4, c.top, 17)} fill={url("steel")} />
      <ellipse cx={c.cx} cy={c.top} rx="21" ry="6.3" fill="none" stroke="#6F3B26" strokeWidth="1.2" opacity="0.6" />

      {/* domed press cap */}
      <path d={frontArc(CAP.cx + 4, capBot + 4, capR - 6)} fill="none" stroke="#3E1E12" strokeWidth="6" opacity="0.28" filter={url("soft")} />
      <path d={domePath} fill={url("dome")} />
      <g fill="none" stroke="#4A2414" strokeWidth="0.8" opacity="0.12">
        {domeLayers.map((d, i) => (
          <path key={i} d={d} />
        ))}
        <path d={frontArc(CAP.cx, capBot - 4, capR)} />
        <path d={frontArc(CAP.cx, capBot - 8, capR)} />
      </g>
      {/* skirt shading + fillet highlight where dome meets skirt */}
      <path d={`M${CAP.cx - capR} ${p}L${CAP.cx - capR} ${capBot}A${capR} ${r2(capR * K)} 0 0 0 ${CAP.cx + capR} ${capBot}L${CAP.cx + capR} ${p}A${capR} ${r2(capR * K)} 0 0 1 ${CAP.cx - capR} ${p}Z`} fill="#4A2414" opacity="0.1" />
      <path d={frontArc(CAP.cx, p + 0.5, capR - 0.5)} fill="none" stroke={TC.rim} strokeWidth="1.6" opacity="0.7" />
      {/* palm target: a shallow debossed ring */}
      <ellipse cx={CAP.cx} cy={capTop + 15} rx="34" ry="9.5" fill="none" stroke="#86492F" strokeWidth="2" opacity="0.4" />
      <ellipse cx={CAP.cx} cy={capTop + 16.4} rx="34" ry="9.5" fill="none" stroke="#F6D3BF" strokeWidth="1.2" opacity="0.7" />
      {/* specular */}
      <ellipse cx={CAP.cx - 36} cy={capTop + 22} rx="22" ry="9" transform={`rotate(-24 ${CAP.cx - 36} ${capTop + 22})`} fill="#fff" opacity="0.38" filter={url("soft")} />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*  Render                                                                    */
/* -------------------------------------------------------------------------- */

export function TabletPopper({ className, title }: IllustrationProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <Svg uid={uid} title={title} viewBox="0 0 400 400" className={className}>
      <Defs uid={uid} />
      <g transform="translate(0 -4)">
        <Device uid={uid} />
      </g>
    </Svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Diagram: place → press → collect                                          */
/* -------------------------------------------------------------------------- */

function Badge({ x, y, n, label }: { x: number; y: number; n: number; label: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="11.5" fill={FOREST} />
      <text x={x} y={y + 4.6} textAnchor="middle" fontSize="13" fontWeight="700" fill="#F8F6EF" style={{ fontFamily: "var(--font-display), system-ui, sans-serif" }}>
        {n}
      </text>
      <text x={x + 19} y={y + 5.2} fontSize="15" fontWeight="600" fill={FOREST} style={{ fontFamily: "inherit" }}>
        {label}
      </text>
    </g>
  );
}

/** Palm resting flat on the dome (render space, cap lowered by `press`). */
function PalmOnDome({ uid, press }: { uid: string; press: number }) {
  const url = (n: string) => `url(#${uid}-${n})`;
  const top = CAP.plane + press - CAP.h + 18; // dome apex + palm sinking onto it, so the press reads
  return (
    <g>
      {/* soft shadow cast on the dome */}
      <ellipse cx={CAP.cx + 10} cy={top + 14} rx="74" ry="14" fill="#4A2414" opacity="0.3" filter={url("soft")} />
      {/* forearm from the upper right, tapering to the wrist */}
      <path d={`M292 ${top - 52}C330 ${top - 64} 372 ${top - 78} 410 ${top - 88}V${top + 2}C372 ${top + 4} 336 ${top + 10} 302 ${top + 16}Z`} fill={url("skin")} />
      <path d={`M302 ${top + 16}C336 ${top + 10} 372 ${top + 4} 410 ${top + 2}V${top - 14}C372 ${top - 12} 334 ${top - 4} 300 ${top + 2}Z`} fill={SKIN.dark} opacity="0.45" />
      {/* back of the hand resting on the dome */}
      <path
        d={`M300 ${top - 52}C262 ${top - 60} 206 ${top - 54} 168 ${top - 36}C156 ${top - 28} 150 ${top - 14} 152 ${top}C190 ${top + 10} 244 ${top + 16} 304 ${top + 16}Z`}
        fill={url("skin")}
      />
      <path d={`M296 ${top - 50}C258 ${top - 56} 214 ${top - 50} 180 ${top - 36}`} stroke="#DDAA86" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.55" />
      {/* fingers draped over the left of the dome, back to front */}
      {[
        [172, -30, 10, 128, 4, 7.2, SKIN.base],
        [166, -20, 11, 116, 18, 7.8, SKIN.base],
        [162, -8, 11.5, 110, 32, 8, "#BD8660"],
        [166, 4, 11.5, 116, 45, 8, SKIN.light],
      ].map(([x1, y1, ra, x2, y2, rb, fill], i) => (
        <g key={i}>
          <path d={hull(x1 as number, top + (y1 as number), ra as number, x2 as number, top + (y2 as number), rb as number)} fill={SKIN.line} opacity="0.35" transform="translate(1.2 1.8)" />
          <path d={hull(x1 as number, top + (y1 as number), ra as number, x2 as number, top + (y2 as number), rb as number)} fill={fill as string} />
        </g>
      ))}
      <path d={`M140 ${top + 2}q3 3 2 7M136 ${top + 16}q3 3 2 7M140 ${top + 30}q3 3 2 7`} stroke={SKIN.line} strokeWidth="1.1" fill="none" opacity="0.4" strokeLinecap="round" />
      <ellipse cx="113" cy={top + 37} rx="2.5" ry="4.6" transform={`rotate(28 113 ${top + 37})`} fill="#E8C3A4" opacity="0.85" />
      <ellipse cx="119" cy={top + 50} rx="2.5" ry="4.6" transform={`rotate(28 119 ${top + 50})`} fill="#E8C3A4" opacity="0.9" />
      {/* thumb along the front of the cap */}
      <path d={hull(256, top + 10, 12, 220, top + 24, 8.5)} fill={SKIN.line} opacity="0.35" transform="translate(1.2 1.8)" />
      <path d={hull(256, top + 10, 12, 220, top + 24, 8.5)} fill={SKIN.base} />
      <ellipse cx="221" cy={top + 22} rx="2.4" ry="4.6" transform={`rotate(-70 221 ${top + 22})`} fill="#E8C3A4" opacity="0.85" />
      {/* kada at the wrist */}
      <path d={`M298 ${top - 54}q-12 36 6 72`} fill="none" stroke="#A8823C" strokeWidth="7" strokeLinecap="round" />
      <path d={`M297 ${top - 54}q-12 36 6 72`} fill="none" stroke="#C9A45C" strokeWidth="5" strokeLinecap="round" />
      <path d={`M295 ${top - 48}q-9 30 5 60`} fill="none" stroke="#E6CB8A" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
    </g>
  );
}

export function TabletPopperSteps({ className, title }: IllustrationProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const S = 0.6;
  const W = 240;
  const tx = (i: number) => i * W + W / 2 - 196 * S;
  const ty = 56 - 80 * S;
  const press = 8;
  const arrow = { stroke: FOREST, strokeWidth: 1.6, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <Svg uid={uid} title={title} viewBox="0 0 720 300" className={className}>
      <Defs uid={uid} />

      {[W, W * 2].map((x) => (
        <line key={x} x1={x} y1="20" x2={x} y2="236" stroke="#CFC8B8" strokeWidth="1" strokeDasharray="2 5" strokeLinecap="round" />
      ))}

      {/* 1 — place: strip slides into the guide */}
      <g transform={`translate(${tx(0)} ${ty}) scale(${S})`}>
        <Device uid={uid} stripDx={-56} tablet={false} />
      </g>
      <g {...arrow}>
        <path d={`M${tx(0) + 8} ${ty + 98}H${tx(0) + 52}`} />
        <path d={`M${tx(0) + 46} ${ty + 93}L${tx(0) + 52} ${ty + 98}L${tx(0) + 46} ${ty + 103}`} />
      </g>

      {/* 2 — press: palm on the dome */}
      <g transform={`translate(${tx(1)} ${ty}) scale(${S})`}>
        <Device uid={uid} press={press} tablet={false} />
      </g>
      {/* the forearm is clipped to its own frame so it never crosses the divider */}
      <clipPath id={`${uid}-frame2`}>
        <rect x={W + 1} y="0" width={W - 2} height="300" />
      </clipPath>
      <g clipPath={`url(#${uid}-frame2)`}>
        <g transform={`translate(${tx(1)} ${ty}) scale(${S})`}>
          <PalmOnDome uid={uid} press={press} />
        </g>
      </g>
      <g {...arrow}>
        <path d={`M${tx(1) + 14} ${ty + 20}V${ty + 58}`} />
        <path d={`M${tx(1) + 9} ${ty + 52}L${tx(1) + 14} ${ty + 58}L${tx(1) + 19} ${ty + 52}`} />
      </g>

      {/* 3 — collect: tablet waiting in the tray */}
      <g transform={`translate(${tx(2)} ${ty}) scale(${S})`}>
        <Device uid={uid} />
      </g>
      <g>
        <circle cx={tx(2) + (TRAY.cx - 2) * S} cy={ty + (TRAY.cy + 2) * S} r="15" fill="none" stroke={FOREST} strokeWidth="1.4" strokeDasharray="3 3" />
      </g>

      <Badge x={66} y={262} n={1} label="Place" />
      <Badge x={W + 66} y={262} n={2} label="Press" />
      <Badge x={W * 2 + 60} y={262} n={3} label="Collect" />
      <text x="360" y="294" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUTED} style={{ fontFamily: "inherit", letterSpacing: "0.08em" }}>
        CONCEPTUAL ILLUSTRATION
      </text>
    </Svg>
  );
}
