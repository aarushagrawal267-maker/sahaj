import { useId, type ReactNode } from "react";

/**
 * Tumbler Handle — soft "clay render" illustrations in pure SVG.
 * Server components; transparent backgrounds; scale to container width.
 */

type IllustrationProps = { className?: string; title?: string };

const MG = { light: "#F4D892", base: "#E9BD63", mid: "#DDAE52", dark: "#C3953A", deep: "#A97E2C" };
const SKIN = { light: "#C8916A", base: "#B07A55", dark: "#8E5C3D", line: "#7A4B2F" };
const FOREST = "#173D32";
const MUTED = "#545D59";

const r2 = (n: number) => Math.round(n * 100) / 100;

/* Tumbler geometry (render space, 400 × 400) */
const CX = 196;
const TOP = 96;
const BOT = 322;
const RX_TOP = 78;
const RX_BOT = 62;
const ry = (rx: number) => rx * 0.245;
const rxAt = (y: number) => RX_TOP - ((y - TOP) * (RX_TOP - RX_BOT)) / (BOT - TOP);

/** Front (visible) half of a horizontal ellipse, right → left. */
const frontArc = (y: number, rx: number) => `M${r2(CX + rx)} ${r2(y)} A${r2(rx)} ${r2(ry(rx))} 0 0 1 ${r2(CX - rx)} ${r2(y)}`;

/* Band geometry */
const BAND_T = 128;
const BAND_B = 170;
const BAND_GROW = 4.5;

/* Handle centre-line (render space) */
const HANDLE = "M262 146C292 143 314 150 314 176V256C314 282 300 294 282 294L270 293";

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
      {/* mirror-polished stainless steel */}
      <linearGradient id={id("steel")} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#6F7874" />
        <stop offset="0.07" stopColor="#A7AFAB" />
        <stop offset="0.15" stopColor="#F4F6F5" />
        <stop offset="0.2" stopColor="#FFFFFF" />
        <stop offset="0.27" stopColor="#C5CBC8" />
        <stop offset="0.42" stopColor="#858E8A" />
        <stop offset="0.55" stopColor="#B3BAB7" />
        <stop offset="0.68" stopColor="#E7EAE9" />
        <stop offset="0.74" stopColor="#FFFFFF" />
        <stop offset="0.82" stopColor="#B9C0BD" />
        <stop offset="0.93" stopColor="#7E8783" />
        <stop offset="1" stopColor="#59625E" />
      </linearGradient>
      <linearGradient id={id("steelV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.25" />
        <stop offset="0.25" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.85" stopColor="#1f2a25" stopOpacity="0" />
        <stop offset="1" stopColor="#1f2a25" stopOpacity="0.18" />
      </linearGradient>
      <linearGradient id={id("inner")} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#E4E8E6" />
        <stop offset="0.45" stopColor="#8E9793" />
        <stop offset="1" stopColor="#C5CBC8" />
      </linearGradient>
      <linearGradient id={id("rim")} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#9AA39F" />
        <stop offset="0.25" stopColor="#FFFFFF" />
        <stop offset="0.6" stopColor="#C5CBC8" />
        <stop offset="0.8" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#7E8783" />
      </linearGradient>
      <radialGradient id={id("chai")} cx="0.4" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#D7A574" />
        <stop offset="0.6" stopColor="#B57B49" />
        <stop offset="1" stopColor="#8E5A31" />
      </radialGradient>
      <linearGradient id={id("band")} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor={MG.deep} />
        <stop offset="0.12" stopColor={MG.dark} />
        <stop offset="0.32" stopColor={MG.light} />
        <stop offset="0.6" stopColor={MG.base} />
        <stop offset="0.9" stopColor={MG.dark} />
        <stop offset="1" stopColor={MG.deep} />
      </linearGradient>
      <linearGradient id={id("handle")} gradientUnits="userSpaceOnUse" x1="250" y1="140" x2="330" y2="300">
        <stop offset="0" stopColor={MG.light} />
        <stop offset="0.5" stopColor={MG.base} />
        <stop offset="1" stopColor={MG.mid} />
      </linearGradient>
      <mask id={id("hLines")} maskUnits="userSpaceOnUse" x="200" y="100" width="200" height="240">
        <g fill="none" strokeLinecap="round">
          <path d={HANDLE} stroke="#fff" strokeWidth="17" />
          <path d={HANDLE} stroke="#000" strokeWidth="15.8" />
          <path d={HANDLE} stroke="#fff" strokeWidth="10" />
          <path d={HANDLE} stroke="#000" strokeWidth="8.8" />
          <path d={HANDLE} stroke="#fff" strokeWidth="3.4" />
          <path d={HANDLE} stroke="#000" strokeWidth="2.2" />
        </g>
      </mask>
      <radialGradient id={id("contact")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#1f2a25" stopOpacity="0.3" />
        <stop offset="0.6" stopColor="#1f2a25" stopOpacity="0.1" />
        <stop offset="1" stopColor="#1f2a25" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={id("steam")} x1="0" x2="0" y1="1" y2="0">
        <stop offset="0" stopColor="#C9D0CD" stopOpacity="0" />
        <stop offset="0.35" stopColor="#C9D0CD" stopOpacity="0.75" />
        <stop offset="1" stopColor="#C9D0CD" stopOpacity="0" />
      </linearGradient>
      <filter id={id("soft")} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.4" />
      </filter>
      <linearGradient id={id("skin")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor={SKIN.light} />
        <stop offset="0.6" stopColor={SKIN.base} />
        <stop offset="1" stopColor={SKIN.dark} />
      </linearGradient>
    </defs>
  );
}

/** The steel tumbler (render space). */
function Tumbler({ uid, chai = true }: { uid: string; chai?: boolean }) {
  const url = (n: string) => `url(#${uid}-${n})`;
  const body = `M${CX - RX_TOP} ${TOP}L${CX - RX_BOT} ${BOT}A${RX_BOT} ${ry(RX_BOT)} 0 0 0 ${CX + RX_BOT} ${BOT}L${CX + RX_TOP} ${TOP}A${RX_TOP} ${ry(RX_TOP)} 0 0 1 ${CX - RX_TOP} ${TOP}Z`;
  return (
    <g>
      <path d={body} fill={url("steel")} />
      <path d={body} fill={url("steelV")} />
      {/* foot ring */}
      <path d={frontArc(BOT - 9, rxAt(BOT - 9))} fill="none" stroke="#59625E" strokeWidth="1" opacity="0.35" />
      <path d={frontArc(BOT - 7, rxAt(BOT - 7))} fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.6" />
      <path d={frontArc(BOT, RX_BOT - 0.5)} fill="none" stroke="#fff" strokeWidth="1.4" opacity="0.55" />
      {/* mouth: inner wall, chai, rolled rim */}
      <ellipse cx={CX} cy={TOP} rx={RX_TOP - 2} ry={ry(RX_TOP) - 1} fill={url("inner")} />
      {chai ? (
        <g>
          <ellipse cx={CX} cy={TOP + 9} rx={RX_TOP - 9} ry={ry(RX_TOP) - 4} fill={url("chai")} />
          <ellipse cx={CX - 22} cy={TOP + 6} rx="20" ry="3" fill="#F1D3B2" opacity="0.35" />
        </g>
      ) : (
        <ellipse cx={CX} cy={TOP + 4} rx={RX_TOP - 8} ry={ry(RX_TOP) - 4} fill="#6F7874" opacity="0.45" />
      )}
      <ellipse cx={CX} cy={TOP} rx={RX_TOP} ry={ry(RX_TOP)} fill="none" stroke={url("rim")} strokeWidth="6" />
      <path d={frontArc(TOP + 1.5, RX_TOP + 1)} fill="none" stroke="#fff" strokeWidth="1.4" opacity="0.9" />
    </g>
  );
}

/** Marigold clip band, snapped below the rim (render space). */
function Band({ uid, dy = 0 }: { uid: string; dy?: number }) {
  const url = (n: string) => `url(#${uid}-${n})`;
  const t = BAND_T + dy;
  const b = BAND_B + dy;
  const rt = rxAt(BAND_T) + BAND_GROW;
  const rb = rxAt(BAND_B) + BAND_GROW;
  const face = `M${r2(CX - rt)} ${t}L${r2(CX - rb)} ${b}A${r2(rb)} ${r2(ry(rb))} 0 0 0 ${r2(CX + rb)} ${b}L${r2(CX + rt)} ${t}A${r2(rt)} ${r2(ry(rt))} 0 0 1 ${r2(CX - rt)} ${t}Z`;
  const lines = Array.from({ length: 9 }, (_, i) => {
    const y = t + ((i + 1) * (b - t)) / 10;
    return frontArc(y + ry(rxAt(y - dy) + BAND_GROW) * 0, rxAt(y - dy) + BAND_GROW);
  });
  return (
    <g>
      <path d={face} fill={url("band")} />
      <g fill="none" stroke="#6B4A12" strokeWidth="0.8" opacity="0.14">
        {lines.map((d, i) => (
          <path key={i} d={d} transform={`translate(0 ${r2(ry(rt) * ((i + 1) / 10) * 0.0)})`} />
        ))}
      </g>
      {/* top edge highlight + lower shadow line on the steel */}
      <path d={frontArc(t, rt)} fill="none" stroke="#FBEBC4" strokeWidth="2" strokeLinecap="round" />
      <path d={frontArc(b + 2.5, rb - 3)} fill="none" stroke="#1f2a25" strokeWidth="3" opacity="0.14" filter={`url(#${uid}-soft)`} />
      {/* latch seam */}
      <g transform={`translate(${CX - 42} ${t + 12 + ry(rt) * 0.82})`}>
        <rect x="-5" y="-6" width="10" height="30" rx="5" fill={MG.dark} />
        <rect x="-4" y="-6" width="5" height="28" rx="2.5" fill={MG.light} opacity="0.7" />
      </g>
    </g>
  );
}

/** Ergonomic loop handle (render space). */
function Handle({ uid, dy = 0 }: { uid: string; dy?: number }) {
  const url = (n: string) => `url(#${uid}-${n})`;
  return (
    <g transform={dy ? `translate(0 ${dy})` : undefined}>
      <path d={HANDLE} fill="none" stroke={MG.deep} strokeWidth="23" strokeLinecap="round" transform="translate(2.5 3)" />
      <path d={HANDLE} fill="none" stroke={url("handle")} strokeWidth="23" strokeLinecap="round" />
      <rect x="200" y="100" width="200" height="240" fill="#6B4A12" opacity="0.16" mask={url("hLines")} />
      <path d={HANDLE} fill="none" stroke="#FBEBC4" strokeWidth="4" strokeLinecap="round" opacity="0.75" transform="translate(-4.5 -3.5)" />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*  Render                                                                    */
/* -------------------------------------------------------------------------- */

export function TumblerHandle({ className, title }: IllustrationProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const url = (n: string) => `url(#${uid}-${n})`;
  return (
    <Svg uid={uid} title={title} viewBox="0 0 400 400" className={className}>
      <Defs uid={uid} />
      <ellipse cx="214" cy="330" rx="118" ry="17" fill={url("contact")} />
      <Tumbler uid={uid} />
      {/* warm reflection of the handle in the steel */}
      <path d="M262 150Q266 230 252 318" fill="none" stroke={MG.base} strokeWidth="5" opacity="0.28" filter={url("soft")} />
      <Handle uid={uid} />
      <Band uid={uid} />
      {/* steam */}
      <g fill="none" strokeLinecap="round" filter={url("soft")}>
        <path d="M178 86c-12-14 10-24 -2-40s6-24 2-34" stroke={url("steam")} strokeWidth="7" />
        <path d="M214 84c10-12 -8-22 4-36s-4-20 2-28" stroke={url("steam")} strokeWidth="5" />
      </g>
    </Svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Diagram: how it attaches                                                  */
/* -------------------------------------------------------------------------- */

function OpenBand({ cy }: { cy: number }) {
  // stacked elliptical arcs: an open C-band seen from above, with a gap at the front
  const rx = 84;
  const ryy = ry(rx);
  const a0 = (128 * Math.PI) / 180; // gap edge (front-left)
  const a1 = ((98 + 360) * Math.PI) / 180;
  const arc = (y: number) =>
    `M${r2(CX + rx * Math.cos(a0))} ${r2(y + ryy * Math.sin(a0))} A${rx} ${r2(ryy)} 0 1 1 ${r2(CX + rx * Math.cos(a1))} ${r2(y + ryy * Math.sin(a1))}`;
  const n = 15;
  return (
    <g fill="none" strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const k = n - 1 - i;
        const col = k === 0 ? MG.light : k === n - 1 ? MG.deep : k % 3 === 0 ? MG.mid : MG.base;
        return <path key={i} d={arc(cy + k * 2.8)} stroke={col} strokeWidth="4" />;
      })}
    </g>
  );
}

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

export function TumblerAttachDiagram({ className, title }: IllustrationProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const url = (n: string) => `url(#${uid}-${n})`;
  const S = 0.5;
  return (
    <Svg uid={uid} title={title} viewBox="0 0 600 260" className={className}>
      <Defs uid={uid} />
      <defs>
        <linearGradient id={`${uid}-fadeHG`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${uid}-fadeR`} maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="400">
          <rect x="0" y="0" width="368" height="400" fill="#fff" />
          <rect x="368" y="0" width="40" height="400" fill={url("fadeHG")} />
        </mask>
      </defs>

      {/* frame separators */}
      {[200, 400].map((x) => (
        <line key={x} x1={x} y1="24" x2={x} y2="200" stroke="#CFC8B8" strokeWidth="1" strokeDasharray="2 5" strokeLinecap="round" />
      ))}

      {/* 1 — open clip above the tumbler */}
      <g transform={`translate(${100 - 210 * S} 20) scale(${S})`}>
        <ellipse cx="214" cy="330" rx="100" ry="14" fill={url("contact")} />
        <Tumbler uid={uid} chai={false} />
        <OpenBand cy={-8} />
        <Handle uid={uid} dy={-136} />
        {/* down arrow */}
        <g fill="none" stroke={FOREST} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M90 40V104" />
          <path d="M78 92L90 104L102 92" />
        </g>
      </g>

      {/* 2 — band snapped below the rim */}
      <g transform={`translate(${300 - 210 * S} 20) scale(${S})`}>
        <ellipse cx="214" cy="330" rx="112" ry="15" fill={url("contact")} />
        <Tumbler uid={uid} chai={false} />
        <Handle uid={uid} />
        <Band uid={uid} />
        {/* snap marks */}
        <g stroke={FOREST} strokeWidth="3" strokeLinecap="round">
          <path d="M140 160l-16 -6M138 176l-18 2M144 192l-14 10" />
        </g>
      </g>

      {/* 3 — held, with an air gap between fingers and steel */}
      <g transform={`translate(${500 - 230 * S} 20) scale(${S})`}>
        <ellipse cx="214" cy="330" rx="112" ry="15" fill={url("contact")} />
        <Tumbler uid={uid} />
        <Handle uid={uid} />
        <Band uid={uid} />
        <g mask={url("fadeR")}>
          {/* back of hand */}
          <path d="M326 168c20-10 50-6 70 0v110c-24 6-52 4-66-8c-10-8-14-26-14-46c0-24 0-48 10-56Z" fill={url("skin")} />
          {/* fingers curled through the loop — tips stop short of the steel */}
          {[188, 212, 236].map((y, i) => (
            <g key={y}>
              <rect x={286 + i * 2} y={y - 10.5} width={64 - i * 2} height="21" rx="10.5" fill={i === 1 ? SKIN.light : SKIN.base} />
              <path d={`M${330} ${y - 7}q3 7 0 14`} stroke={SKIN.line} strokeWidth="1.6" fill="none" opacity="0.4" strokeLinecap="round" />
            </g>
          ))}
          <rect x="294" y="250" width="50" height="18" rx="9" fill={SKIN.dark} />
          {/* thumb resting on the top arm */}
          <rect x="282" y="116" width="76" height="20" rx="10" fill={SKIN.light} transform="rotate(8 320 126)" />
          <ellipse cx="292" cy="122" rx="7" ry="3.5" fill="#E8C3A4" transform="rotate(8 292 122)" />
          <path d="M380 152c-6 40-6 84 2 124" fill="none" stroke="#D9C28A" strokeWidth="6" strokeLinecap="round" />
        </g>
        {/* air-gap dimension between fingertip and steel wall */}
        <g stroke={FOREST} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M286 262V290" strokeDasharray="1 6" />
          <path d="M262 278H286" />
          <path d="M268 272L262 278L268 284M280 272L286 278L280 284" />
          <path d="M274 284V326H302" />
        </g>
        <circle cx="274" cy="278" r="3" fill={FOREST} />
      </g>
      <text x={500 - 230 * S + 308 * S} y={20 + 326 * S + 4.5} textAnchor="start" fontSize="13" fontWeight="600" fill={FOREST} style={{ fontFamily: "inherit" }}>
        air gap
      </text>

      <Badge x={58} y={218} n={1} label="Open" />
      <Badge x={258} y={218} n={2} label="Clip on" />
      <Badge x={468} y={218} n={3} label="Hold" />
      <text x="300" y="252" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUTED} style={{ fontFamily: "inherit", letterSpacing: "0.08em" }}>
        CONCEPTUAL ILLUSTRATION
      </text>
    </Svg>
  );
}
