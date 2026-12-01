import { useId, type ReactNode } from "react";

/**
 * Problem vignettes — four small 4:3 scenes (400 × 300) used on the homepage
 * "everyday difficulty" cards. Each shows the difficulty itself (never a Sahaj
 * product): an older hand meeting a small, stiff, everyday Indian object.
 * Transparent backgrounds, soft render style, restrained strain marks.
 * Server components.
 */

type Props = { className?: string; title?: string };

const SKIN = { hi: "#D7A27A", light: "#C8916A", base: "#B07A55", dark: "#8E5C3D", deep: "#744628", nail: "#E4BFA2" };
const INK = "#173D32";
const GOLD = "#D9B266";

const rad = (a: number) => (a * Math.PI) / 180;
const r2 = (n: number) => Math.round(n * 100) / 100;

function Svg({ uid, title, className, children }: { uid: string; title?: string; className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 300"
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

/** Shared gradients/filters. Every id is prefixed with the instance uid. */
function CommonDefs({ uid }: { uid: string }) {
  const id = (n: string) => `${uid}-${n}`;
  return (
    <>
      <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.6" />
        <stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0.18" />
        <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={id("contact")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#1F2A25" stopOpacity="0.28" />
        <stop offset="0.6" stopColor="#1F2A25" stopOpacity="0.09" />
        <stop offset="1" stopColor="#1F2A25" stopOpacity="0" />
      </radialGradient>
      {/* cylindrical finger shading (across the capsule's width) */}
      <linearGradient id={id("cyl")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={SKIN.light} />
        <stop offset="0.3" stopColor={SKIN.hi} />
        <stop offset="0.7" stopColor={SKIN.base} />
        <stop offset="1" stopColor={SKIN.dark} />
      </linearGradient>
      <linearGradient id={id("back")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor={SKIN.hi} />
        <stop offset="0.5" stopColor={SKIN.light} />
        <stop offset="1" stopColor={SKIN.base} />
      </linearGradient>
      <linearGradient id={id("arm")} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor={SKIN.light} />
        <stop offset="0.6" stopColor={SKIN.base} />
        <stop offset="1" stopColor={SKIN.dark} />
      </linearGradient>
      <linearGradient id={id("steel")} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#6F7874" />
        <stop offset="0.1" stopColor="#B4BBB8" />
        <stop offset="0.2" stopColor="#FFFFFF" />
        <stop offset="0.32" stopColor="#C5CBC8" />
        <stop offset="0.5" stopColor="#858E8A" />
        <stop offset="0.68" stopColor="#D9DDDB" />
        <stop offset="0.76" stopColor="#FFFFFF" />
        <stop offset="0.88" stopColor="#A3ABA7" />
        <stop offset="1" stopColor="#59625E" />
      </linearGradient>
      <linearGradient id={id("steelV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#F4F6F5" />
        <stop offset="0.35" stopColor="#D3D8D5" />
        <stop offset="0.7" stopColor="#A9B0AC" />
        <stop offset="1" stopColor="#8A9390" />
      </linearGradient>
      <filter id={id("blur")} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.4" />
      </filter>
      <filter id={id("blurL")} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </>
  );
}

type Seg = [angle: number, len: number];

/**
 * A finger built from jointed capsules. Starts at (x, y); each segment runs
 * `len` along `angle` (degrees, 0 = pointing right, 90 = down).
 */
function Finger({ uid, x, y, segs, w, nail = true }: { uid: string; x: number; y: number; segs: Seg[]; w: number; nail?: boolean }) {
  const pts: { x: number; y: number; a: number; len: number }[] = [];
  let cx = x;
  let cy = y;
  for (const [a, len] of segs) {
    pts.push({ x: cx, y: cy, a, len });
    cx += Math.cos(rad(a)) * len;
    cy += Math.sin(rad(a)) * len;
  }
  const cap = (p: (typeof pts)[number], extra: number) => (
    <rect x={-w / 2 - extra} y={-w / 2 - extra} width={p.len + w + extra * 2} height={w + extra * 2} rx={w / 2 + extra} transform={`translate(${r2(p.x)} ${r2(p.y)}) rotate(${p.a})`} />
  );
  const last = pts[pts.length - 1];
  return (
    <g>
      <g fill={SKIN.dark} opacity="0.55">{pts.map((p, i) => <g key={i}>{cap(p, 0.7)}</g>)}</g>
      <g fill={`url(#${uid}-cyl)`}>{pts.map((p, i) => <g key={i}>{cap(p, 0)}</g>)}</g>
      {/* knuckle creases at each joint */}
      {pts.slice(1).map((p, i) => (
        <g key={i} transform={`translate(${r2(p.x)} ${r2(p.y)}) rotate(${p.a})`} fill="none" stroke={SKIN.deep} strokeWidth="0.8" strokeLinecap="round" opacity="0.4">
          <path d={`M-1 ${-w * 0.32}q2 ${w * 0.32} 0 ${w * 0.64}`} />
          <path d={`M2.2 ${-w * 0.22}q1.4 ${w * 0.22} 0 ${w * 0.44}`} opacity="0.7" />
        </g>
      ))}
      {nail ? (
        <g transform={`translate(${r2(last.x)} ${r2(last.y)}) rotate(${last.a})`}>
          <rect x={last.len - w * 0.55} y={-w * 0.3} width={w * 0.7} height={w * 0.6} rx={w * 0.28} fill={SKIN.nail} opacity="0.75" />
          <path d={`M${last.len - w * 0.45} ${-w * 0.18}h${w * 0.45}`} stroke="#fff" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
        </g>
      ) : null}
    </g>
  );
}

/** Small curved strain marks — restrained, not alarming. */
function Strain({ x, y, rotate = 0, scale = 1 }: { x: number; y: number; rotate?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity="0.5">
      <path d="M0 -14Q4 -20 2 -27" />
      <path d="M9 -10Q15 -14 18 -21" />
      <path d="M13 0Q20 -1 25 -5" />
    </g>
  );
}

function Halo({ uid, cx, cy, rx, ry }: { uid: string; cx: number; cy: number; rx: number; ry: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${uid}-halo)`} />;
}

function Contact({ uid, cx, cy, rx, ry }: { uid: string; cx: number; cy: number; rx: number; ry: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${uid}-contact)`} />;
}

/** Simple steel tumbler, centred on cx, standing on `bottom`. */
function Tumbler({ uid, cx, top, bottom, rt, rb }: { uid: string; cx: number; top: number; bottom: number; rt: number; rb: number }) {
  const ry = (r: number) => r * 0.26;
  const body = `M${cx - rt} ${top}L${cx - rb} ${bottom}A${rb} ${ry(rb)} 0 0 0 ${cx + rb} ${bottom}L${cx + rt} ${top}A${rt} ${ry(rt)} 0 0 1 ${cx - rt} ${top}Z`;
  return (
    <g>
      <path d={body} fill={`url(#${uid}-steel)`} />
      <path d={`M${cx + rb - 1} ${bottom - 7}A${rb - 1} ${ry(rb - 1)} 0 0 1 ${cx - rb + 1} ${bottom - 7}`} fill="none" stroke="#fff" strokeWidth="1.1" opacity="0.6" />
      <ellipse cx={cx} cy={top} rx={rt - 1.5} ry={ry(rt) - 0.8} fill="#9AA29E" />
      <ellipse cx={cx} cy={top + 2} rx={rt - 5} ry={ry(rt) - 2.4} fill="#C3CAC6" />
      <ellipse cx={cx} cy={top} rx={rt} ry={ry(rt)} fill="none" stroke="#EEF0EF" strokeWidth="2.4" />
    </g>
  );
}

/**
 * An older right hand seen from the back, arriving from the upper right.
 * index="pinch": thumb + index pinch at ~(218, 198); index="curl": only the thumb reaches.
 * The forearm fades out so it never ends in a hard edge.
 */
function HandUpperRight({ uid, index, transform }: { uid: string; index: "pinch" | "curl"; transform?: string }) {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${uid}-${n})`;
  return (
    <g transform={transform}>
      <defs>
        <linearGradient id={id("fadeG")} gradientUnits="userSpaceOnUse" x1="300" y1="120" x2="372" y2="8">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.45" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={id("fade")} maskUnits="userSpaceOnUse" x="-200" y="-200" width="800" height="700">
          <rect x="-200" y="-200" width="800" height="700" fill={url("fadeG")} />
        </mask>
      </defs>
      <Finger uid={uid} x={266} y={160} segs={[[96, 20], [140, 12]]} w={15} nail={false} />
      <Finger uid={uid} x={278} y={166} segs={[[92, 17], [138, 10]]} w={14} nail={false} />
      <Finger uid={uid} x={289} y={169} segs={[[88, 13], [134, 9]]} w={13} nail={false} />
      {index === "pinch" ? (
        <Finger uid={uid} x={252} y={152} segs={[[100, 26], [118, 22], [140, 12]]} w={15} />
      ) : (
        <Finger uid={uid} x={254} y={154} segs={[[100, 22], [144, 13]]} w={15.5} nail={false} />
      )}
      <g mask={url("fade")}>
        <path d="M246 146C246 128 262 112 280 100L306 70L330 0H400V40L352 110C336 132 316 156 298 172C286 180 262 176 250 164C246 158 245 152 246 146Z" fill={url("back")} />
        <path d="M330 0H400V40L352 110C346 118 340 126 332 134C344 108 360 70 372 0Z" fill={SKIN.dark} opacity="0.28" />
        <path d="M282 94C298 110 326 120 350 116" stroke={GOLD} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M283 92C299 107 326 117 348 113.5" stroke="#F6E3B0" strokeWidth="1" fill="none" strokeLinecap="round" />
      </g>
      {/* knuckles + tendons, gently aged */}
      <g fill="none" stroke={SKIN.deep} strokeLinecap="round" opacity="0.3" strokeWidth="0.9">
        <path d="M252 150Q256 146 261 149" />
        <path d="M266 158Q270 154 275 157" />
        <path d="M279 164Q283 161 287 164" />
        <path d="M262 140C274 128 290 116 302 104" opacity="0.6" />
        <path d="M276 150C288 138 304 124 316 112" opacity="0.6" />
      </g>
      <Finger uid={uid} x={252} y={134} segs={[[138, 36], [112, 34]]} w={16} />
    </g>
  );
}

/** An older right hand reaching up from below, back of the hand towards us. */
function HandFromBelow({ uid }: { uid: string }) {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${uid}-${n})`;
  return (
    <g>
      <defs>
        <linearGradient id={id("fadeG")} gradientUnits="userSpaceOnUse" x1="262" y1="236" x2="292" y2="300">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.3" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={id("fade")} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="300">
          <rect x="0" y="0" width="400" height="300" fill={url("fadeG")} />
        </mask>
      </defs>
      <Finger uid={uid} x={242} y={204} segs={[[-84, 14], [-40, 9]]} w={14.5} nail={false} />
      <Finger uid={uid} x={254} y={208} segs={[[-78, 12], [-36, 8]]} w={14} nail={false} />
      <Finger uid={uid} x={264} y={214} segs={[[-70, 10], [-30, 7]]} w={13} nail={false} />
      <Finger uid={uid} x={230} y={204} segs={[[-100, 20], [-120, 16]]} w={14.5} />
      <g mask={url("fade")}>
        <path d="M222 206C224 196 236 192 248 194C262 196 272 204 274 216C278 232 284 246 296 262L330 300H250L240 274C232 262 222 246 220 228C219 220 220 212 222 206Z" fill={url("back")} />
        <path d="M274 216C278 232 284 246 296 262L330 300H300C290 280 282 262 276 244Z" fill={SKIN.dark} opacity="0.25" />
        <path d="M232 262C248 272 272 272 292 262" stroke={GOLD} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M233 260C249 269 272 269 291 259.5" stroke="#F6E3B0" strokeWidth="1" fill="none" strokeLinecap="round" />
      </g>
      <g fill="none" stroke={SKIN.deep} strokeLinecap="round" opacity="0.3" strokeWidth="0.9">
        <path d="M227 205Q231 201 235 204" />
        <path d="M240 208Q244 204 248 207" />
        <path d="M252 212Q256 208 260 211" />
        <path d="M236 216C238 228 240 240 244 252" opacity="0.6" />
        <path d="M252 220C254 232 258 244 262 254" opacity="0.6" />
      </g>
      <Finger uid={uid} x={224} y={236} segs={[[-120, 32], [-95, 28]]} w={16} />
    </g>
  );
}

/* ───────────────────────────── Kitchen ───────────────────────────── */

export function KitchenScene({ className, title }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${uid}-${n})`;
  return (
    <Svg uid={uid} title={title} className={className}>
      <defs>
        <CommonDefs uid={uid} />
        <radialGradient id={id("knob")} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#5A625E" />
          <stop offset="0.5" stopColor="#2E3431" />
          <stop offset="1" stopColor="#151917" />
        </radialGradient>
        <linearGradient id={id("ridge")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#4A524E" />
          <stop offset="0.45" stopColor="#272C2A" />
          <stop offset="1" stopColor="#121614" />
        </linearGradient>
        <linearGradient id={id("glass")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3A423E" />
          <stop offset="1" stopColor="#1C2220" />
        </linearGradient>
      </defs>

      <Halo uid={uid} cx={220} cy={160} rx={200} ry={140} />
      <Contact uid={uid} cx={250} cy={266} rx={150} ry={10} />
      <Contact uid={uid} cx={70} cy={262} rx={36} ry={6} />

      {/* stove: glass top + brushed steel front panel */}
      <path d="M112 128H384L392 150H104Z" fill={url("glass")} />
      <path d="M116 129H380" stroke="#6D7672" strokeWidth="1" opacity="0.7" />
      <path d="M150 128L156 112H176L172 128M300 128L306 112H326L322 128" fill="#1B201E" />
      <rect x="104" y="148" width="288" height="112" rx="14" fill={url("steelV")} />
      <rect x="104" y="148" width="288" height="112" rx="14" fill="none" stroke="#8A9390" strokeWidth="1" opacity="0.6" />
      <path d="M118 151H378" stroke="#fff" strokeWidth="1.4" opacity="0.8" />
      <g stroke="#fff" strokeWidth="0.6" opacity="0.25">
        {[170, 186, 202, 218, 234].map((y) => (
          <path key={y} d={`M116 ${y}H380`} />
        ))}
      </g>

      {/* idle knob (right) */}
      <g transform="translate(326 206)">
        <ellipse cx="2" cy="30" rx="26" ry="5" fill="#1F2A25" opacity="0.15" filter={url("blur")} />
        <circle r="27" fill="#BFC5C2" />
        <circle r="23" fill={url("knob")} />
        <rect x="-5" y="-21" width="10" height="42" rx="5" fill={url("ridge")} />
        <path d="M-3 -19V17" stroke="#6B7470" strokeWidth="1" opacity="0.6" />
        <circle cx="0" cy="-16" r="1.6" fill="#E9E4D8" />
      </g>

      {/* the knob being turned (left) */}
      <g transform="translate(214 206)">
        <ellipse cx="2" cy="30" rx="26" ry="5" fill="#1F2A25" opacity="0.15" filter={url("blur")} />
        <circle r="27" fill="#BFC5C2" />
        <circle r="23" fill={url("knob")} />
        <g transform="rotate(38)">
          <rect x="-5" y="-21" width="10" height="42" rx="5" fill={url("ridge")} />
          <path d="M-3 -19V17" stroke="#6B7470" strokeWidth="1" opacity="0.6" />
          <circle cx="0" cy="-16" r="1.6" fill="#E9E4D8" />
        </g>
        {/* intended turn — dashed, quiet */}
        <path d="M-36 -10A38 38 0 0 1 -6 -37" fill="none" stroke={INK} strokeWidth="1.4" strokeDasharray="3 4" strokeLinecap="round" opacity="0.45" />
        <path d="M-11 -41L-4 -37L-10 -31" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      </g>

      {/* tumbler on the counter */}
      <Tumbler uid={uid} cx={62} top={170} bottom={258} rt={28} rb={23} />

      {/* hand: pinch grip on the ridge, coming in from the upper right */}
      <HandUpperRight uid={uid} index="pinch" />

      <Strain x={184} y={176} rotate={-80} scale={0.9} />
      <Strain x={238} y={238} rotate={100} scale={0.8} />
    </Svg>
  );
}

/* ───────────────────────────── Medication ───────────────────────────── */

export function MedicationScene({ className, title }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${uid}-${n})`;
  // pack drawn in its own plane, then tilted into perspective
  const plane = "translate(96 136) skewX(-24) scale(1 0.58)";
  const domes: { x: number; y: number; state: "full" | "empty" | "pressed" }[] = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 5; col++) {
      const state = row === 0 && col < 2 ? "empty" : row === 0 && col === 2 ? "pressed" : "full";
      domes.push({ x: 30 + col * 44, y: 34 + row * 58, state });
    }
  }
  return (
    <Svg uid={uid} title={title} className={className}>
      <defs>
        <CommonDefs uid={uid} />
        <linearGradient id={id("foil")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#F4F6F5" />
          <stop offset="0.35" stopColor="#C9CFCC" />
          <stop offset="0.55" stopColor="#EEF0EF" />
          <stop offset="0.8" stopColor="#B5BCB8" />
          <stop offset="1" stopColor="#D9DDDB" />
        </linearGradient>
        <radialGradient id={id("dome")} cx="0.38" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#F3F1EA" stopOpacity="0.75" />
          <stop offset="1" stopColor="#C9CCC6" stopOpacity="0.85" />
        </radialGradient>
        <radialGradient id={id("pill")} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#FFFDF7" />
          <stop offset="1" stopColor="#E6DDC8" />
        </radialGradient>
      </defs>

      <Halo uid={uid} cx={200} cy={160} rx={200} ry={140} />
      <Contact uid={uid} cx={176} cy={212} rx={150} ry={16} />

      {/* pack edge thickness */}
      <g transform={`translate(0 4) ${plane}`}>
        <rect x="0" y="0" width="236" height="126" rx="12" fill="#8E9692" />
      </g>
      <g transform={plane}>
        <rect x="0" y="0" width="236" height="126" rx="12" fill={url("foil")} />
        <rect x="3" y="3" width="230" height="120" rx="10" fill="none" stroke="#fff" strokeWidth="1.4" opacity="0.6" />
        <path d="M0 63H236" stroke="#9AA29E" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
        {domes.map((d, i) => (
          <g key={i} transform={`translate(${d.x + 6} ${d.y})`}>
            {d.state === "empty" ? (
              <g>
                <circle r="16" fill="#AEB5B1" />
                <path d="M-12 -6L-4 -2L-9 6L2 3L6 12L8 0L14 -4L4 -6L0 -14L-3 -6Z" fill="#E7EAE8" opacity="0.9" />
                <circle r="16" fill="none" stroke="#868F8B" strokeWidth="1.2" />
              </g>
            ) : (
              <g>
                <circle r="17" fill="#8E9692" opacity="0.35" transform="translate(3 6)" />
                <circle r="16" fill={url("dome")} />
                <ellipse cx="0" cy="0" rx="11" ry="11" fill={url("pill")} opacity={d.state === "pressed" ? 0.9 : 1} />
                <path d="M-8 0H8" stroke="#D4CAB3" strokeWidth="1" />
                <path d="M-10 -8A13 13 0 0 1 2 -13" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.9" />
                {d.state === "pressed" ? <path d="M-14 4Q0 12 14 4" stroke="#9AA29E" strokeWidth="1.2" fill="none" opacity="0.8" /> : null}
              </g>
            )}
          </g>
        ))}
      </g>

      {/* a loose tablet that finally came out */}
      <Contact uid={uid} cx={336} cy={236} rx={20} ry={4} />
      <ellipse cx="334" cy="228" rx="15" ry="8.5" fill={url("pill")} />
      <path d="M322 227Q334 231 346 227" stroke="#D4CAB3" strokeWidth="1" fill="none" />
      <ellipse cx="330" cy="225" rx="6" ry="2" fill="#fff" opacity="0.8" />

      {/* hand from the upper right; thumb pressing on a dome */}
      <HandUpperRight uid={uid} index="curl" transform="translate(3 -40)" />

      <Strain x={180} y={150} rotate={-110} scale={0.85} />
      <Strain x={218} y={134} rotate={20} scale={0.7} />
    </Svg>
  );
}

/* ───────────────────────────── Mobility ───────────────────────────── */

export function MobilityScene({ className, title }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${uid}-${n})`;
  return (
    <Svg uid={uid} title={title} className={className}>
      <defs>
        <CommonDefs uid={uid} />
        <linearGradient id={id("door")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#F5F0E4" />
          <stop offset="1" stopColor="#E3DAC6" />
        </linearGradient>
        <linearGradient id={id("frame")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#B88B63" />
          <stop offset="0.4" stopColor="#CFA47C" />
          <stop offset="1" stopColor="#9C7049" />
        </linearGradient>
        <linearGradient id={id("rod")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7E8783" />
          <stop offset="0.25" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#B9C0BD" />
          <stop offset="1" stopColor="#6F7874" />
        </linearGradient>
        <linearGradient id={id("plate")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#EEF0EF" />
          <stop offset="0.5" stopColor="#C5CBC8" />
          <stop offset="1" stopColor="#959E9A" />
        </linearGradient>
        <radialGradient id={id("ball")} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#C5CBC8" />
          <stop offset="1" stopColor="#6F7874" />
        </radialGradient>
        <linearGradient id={id("brass")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#E6CB8A" />
          <stop offset="0.5" stopColor="#C9A45C" />
          <stop offset="1" stopColor="#A8823C" />
        </linearGradient>
      </defs>

      <Halo uid={uid} cx={200} cy={150} rx={200} ry={145} />

      {/* door leaf + frame, cut away as a soft panel */}
      <rect x="40" y="28" width="250" height="244" rx="16" fill={url("door")} />
      <rect x="64" y="52" width="196" height="196" rx="8" fill="none" stroke="#D6CBB3" strokeWidth="2" opacity="0.8" />
      <rect x="66" y="54" width="192" height="192" rx="7" fill="none" stroke="#fff" strokeWidth="1" opacity="0.6" />
      <rect x="290" y="20" width="44" height="260" rx="8" fill={url("frame")} />
      <path d="M292 22V278" stroke="#7A5434" strokeWidth="3" opacity="0.35" />
      <path d="M300 24V276" stroke="#E7C9A6" strokeWidth="1" opacity="0.5" />

      {/* tower bolt: plate on the door, keeper on the frame */}
      <ellipse cx="200" cy="162" rx="80" ry="8" fill="#1F2A25" opacity="0.12" filter={url("blur")} />
      <rect x="132" y="128" width="136" height="30" rx="5" fill={url("plate")} />
      <rect x="132" y="128" width="136" height="30" rx="5" fill="none" stroke="#868F8B" strokeWidth="0.8" />
      {[146, 254].map((x) => (
        <g key={x}>
          <circle cx={x} cy="143" r="4" fill="#A9B0AC" />
          <path d={`M${x - 2.6} ${143 - 1}l5.2 2`} stroke="#6F7874" strokeWidth="1" />
        </g>
      ))}
      <rect x="160" y="135" width="112" height="16" rx="8" fill={url("rod")} />
      <rect x="164" y="131" width="12" height="24" rx="3" fill={url("plate")} stroke="#868F8B" strokeWidth="0.6" />
      <rect x="232" y="131" width="12" height="24" rx="3" fill={url("plate")} stroke="#868F8B" strokeWidth="0.6" />
      {/* keeper on the frame, bolt not yet home */}
      <rect x="296" y="129" width="28" height="28" rx="4" fill={url("plate")} stroke="#868F8B" strokeWidth="0.8" />
      <ellipse cx="300" cy="143" rx="4" ry="8" fill="#59625E" />
      {/* the small knob the fingers must pinch */}
      <rect x="203" y="149" width="8" height="18" rx="3" fill={url("rod")} />
      <circle cx="207" cy="172" r="9" fill={url("ball")} />

      {/* small brass padlock key hanging nearby */}
      <g transform="translate(96 168)">
        <circle cx="0" cy="0" r="3" fill="#8A9390" />
        <path d="M0 0V8" stroke="#A9B0AC" strokeWidth="1.6" />
        <circle cx="0" cy="16" r="9" fill="none" stroke="#A9B0AC" strokeWidth="2" />
        <g transform="translate(0 25) rotate(8)">
          <circle cx="0" cy="8" r="8" fill={url("brass")} />
          <circle cx="0" cy="8" r="2.6" fill="#E3DAC6" />
          <rect x="-2.4" y="15" width="4.8" height="30" rx="1.6" fill={url("brass")} />
          <path d="M2.4 32h4v4h-2v4h2v3h-4" fill="#C9A45C" />
        </g>
      </g>

      {/* hand reaching up from below, pinching the knob */}
      <HandFromBelow uid={uid} />

      {/* direction the bolt needs to travel */}
      <path d="M232 112H286" stroke={INK} strokeWidth="1.4" strokeDasharray="3 4" strokeLinecap="round" opacity="0.45" />
      <path d="M281 107L287 112L281 117" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />

      <Strain x={190} y={176} rotate={-120} scale={0.75} />
    </Svg>
  );
}

/* ───────────────────────────── Routines ───────────────────────────── */

export function RoutinesScene({ className, title }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${uid}-${n})`;
  return (
    <Svg uid={uid} title={title} className={className}>
      <defs>
        <CommonDefs uid={uid} />
        <linearGradient id={id("pen")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3E6B58" />
          <stop offset="0.35" stopColor="#5E8A76" />
          <stop offset="1" stopColor="#173D32" />
        </linearGradient>
        <linearGradient id={id("brush")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#E9E4D8" />
          <stop offset="1" stopColor="#BDB6A6" />
        </linearGradient>
        <linearGradient id={id("spoonBowl")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#BFC5C2" />
          <stop offset="1" stopColor="#7E8783" />
        </linearGradient>
      </defs>

      <Halo uid={uid} cx={200} cy={160} rx={200} ry={140} />

      {/* pen */}
      <Contact uid={uid} cx={110} cy={246} rx={90} ry={6} />
      <g transform="translate(30 236) rotate(-4)">
        <rect x="0" y="0" width="150" height="9" rx="4.5" fill={url("pen")} />
        <path d="M150 0.5L166 4.5L150 8.5Z" fill="#C5CBC8" />
        <path d="M162 3.6L168 4.5L162 5.4Z" fill="#59625E" />
        <rect x="16" y="-3" width="44" height="4" rx="2" fill="#C5CBC8" />
        <path d="M4 2.5H140" stroke="#fff" strokeWidth="1" opacity="0.35" />
      </g>
      {/* toothbrush */}
      <Contact uid={uid} cx={118} cy={274} rx={96} ry={6} />
      <g transform="translate(24 262) rotate(-2)">
        <path d="M0 4C0 1 3 0 8 0H150C158 0 166 1 172 3V8C166 10 158 11 150 11H8C3 11 0 9 0 6Z" fill={url("brush")} />
        <path d="M10 3H140" stroke={GOLD} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <rect x="150" y="-8" width="34" height="10" rx="3" fill="#E9F0EA" />
        <g stroke="#B9CFBB" strokeWidth="2.4" strokeLinecap="round">
          {[154, 159, 164, 169, 174, 179].map((x) => (
            <path key={x} d={`M${x} -8V-1`} />
          ))}
        </g>
      </g>

      {/* thin steel spoon, half-lifted — too thin to pinch securely */}
      <Contact uid={uid} cx={122} cy={224} rx={34} ry={5} />
      <g transform="translate(100 222) rotate(-26)">
        <ellipse cx="18" cy="0" rx="26" ry="14" fill={url("spoonBowl")} />
        <ellipse cx="13" cy="-3" rx="13" ry="5" fill="#fff" opacity="0.6" />
        <path d="M42 -2C60 -3 70 -3 90 -2.5L232 -3.2V3.2L90 2.5C70 3 60 3 42 2Z" fill={url("steel")} />
        <path d="M60 -1.2H228" stroke="#fff" strokeWidth="1" opacity="0.8" />
      </g>
      <HandUpperRight uid={uid} index="pinch" transform="translate(32 -48) rotate(25 218 198)" />

      <Strain x={240} y={120} rotate={-30} scale={0.85} />
    </Svg>
  );
}
