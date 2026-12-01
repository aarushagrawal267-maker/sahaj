import { useId, type ReactNode } from "react";

/**
 * HeroScene — a quiet morning-chai moment in an Indian kitchen.
 * Portrait 4:5 (400 × 500), full-bleed so it can sit inside the homepage arch.
 * Key content lives in the centre ~70% width and lower ~75% height.
 * Server component; scales to its container (w-full h-auto by default).
 */

type Props = { className?: string; title?: string };

const SKIN = { hi: "#D7A27A", light: "#C8916A", base: "#B07A55", dark: "#8E5C3D", deep: "#744628" };
const HAIR = { hi: "#F1F0EB", light: "#CFD1CC", base: "#9EA39E", dark: "#666C67" };
const TC = { light: "#D98E6E", base: "#C77B5B", dark: "#A65F42", deep: "#8A4C33" };
const MG = { light: "#F4D892", base: "#E9BD63", mid: "#DDAE52", dark: "#C3953A", deep: "#A97E2C" };
const FOREST = { soft: "#2C5A47", base: "#24513F", deep: "#173D32" };
const GOLD = "#D9B266";

/* Tumbler geometry */
const CX = 226;
const TOP = 300;
const BOT = 386;
const RT = 29;
const RB = 24;
const ryOf = (rx: number) => rx * 0.26;
const rxAt = (y: number) => RT - ((y - TOP) * (RT - RB)) / (BOT - TOP);
const arc = (y: number, rx: number) => `M${CX + rx} ${y}A${rx} ${ryOf(rx)} 0 0 1 ${CX - rx} ${y}`;

function Svg({ uid, title, className, children }: { uid: string; title?: string; className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMax slice"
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

/** A finger capsule pointing left from its base (x, y), tilted by `angle` degrees. */
function Finger({ x, y, len, w, angle, fill }: { x: number; y: number; len: number; w: number; angle: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x={-len} y={-w / 2} width={len + 4} height={w} rx={w / 2} fill={fill} stroke={SKIN.dark} strokeOpacity="0.45" strokeWidth="0.8" />
      <path d={`M${-len * 0.42} ${-w / 2 + 1.5}q1.6 ${w / 2 - 1.5} 0 ${w - 3}`} fill="none" stroke={SKIN.deep} strokeWidth="0.7" opacity="0.35" />
      <path d={`M${-len * 0.72} ${-w / 2 + 2}q1.2 ${w / 2 - 2} 0 ${w - 4}`} fill="none" stroke={SKIN.deep} strokeWidth="0.6" opacity="0.28" />
    </g>
  );
}

export function HeroScene({ className, title }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${uid}-${n})`;

  const tumbler = `M${CX - RT} ${TOP}L${CX - RB} ${BOT}A${RB} ${ryOf(RB)} 0 0 0 ${CX + RB} ${BOT}L${CX + RT} ${TOP}A${RT} ${ryOf(RT)} 0 0 1 ${CX - RT} ${TOP}Z`;
  const bandT = 311;
  const bandB = 329;
  const bt = rxAt(bandT) + 2.2;
  const bb = rxAt(bandB) + 2.2;
  const band = `M${CX - bt} ${bandT}L${CX - bb} ${bandB}A${bb} ${ryOf(bb)} 0 0 0 ${CX + bb} ${bandB}L${CX + bt} ${bandT}A${bt} ${ryOf(bt)} 0 0 1 ${CX - bt} ${bandT}Z`;
  const handle = "M252 321C268 318 281 322 281 337V359C281 370 273 375 262 375L250 374";

  return (
    <Svg uid={uid} title={title} className={className}>
      <defs>
        <linearGradient id={id("wall")} x1="0" x2="0.35" y1="0" y2="1">
          <stop offset="0" stopColor="#F6F0E2" />
          <stop offset="0.55" stopColor="#EFE7D6" />
          <stop offset="1" stopColor="#E6DCC7" />
        </linearGradient>
        <linearGradient id={id("glass")} x1="0" x2="0.6" y1="0" y2="1">
          <stop offset="0" stopColor="#FFF9EA" />
          <stop offset="0.6" stopColor="#FBEBC8" />
          <stop offset="1" stopColor="#F2DDB0" />
        </linearGradient>
        <linearGradient id={id("beam")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFF6DE" stopOpacity="0.75" />
          <stop offset="0.55" stopColor="#FFF6DE" stopOpacity="0.28" />
          <stop offset="1" stopColor="#FFF6DE" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("warm")} cx="0.25" cy="0.22" r="0.7">
          <stop offset="0" stopColor="#FFE9B8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFE9B8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("bgSteel")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#B9BFBC" />
          <stop offset="0.3" stopColor="#F2F3F1" />
          <stop offset="0.6" stopColor="#CDD2CF" />
          <stop offset="1" stopColor="#A9B0AC" />
        </linearGradient>
        <linearGradient id={id("bgBrass")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#C9AE78" />
          <stop offset="0.35" stopColor="#EBD7A8" />
          <stop offset="1" stopColor="#B8975B" />
        </linearGradient>
        <linearGradient id={id("face")} x1="0.1" x2="0.9" y1="0.05" y2="1">
          <stop offset="0" stopColor={SKIN.hi} />
          <stop offset="0.45" stopColor={SKIN.light} />
          <stop offset="1" stopColor={SKIN.base} />
        </linearGradient>
        <linearGradient id={id("neck")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={SKIN.dark} />
          <stop offset="0.45" stopColor={SKIN.base} />
          <stop offset="1" stopColor={SKIN.light} />
        </linearGradient>
        <linearGradient id={id("skinV")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={SKIN.hi} />
          <stop offset="0.5" stopColor={SKIN.light} />
          <stop offset="1" stopColor={SKIN.base} />
        </linearGradient>
        <linearGradient id={id("arm")} x1="0" x2="1" y1="0" y2="0.3">
          <stop offset="0" stopColor={SKIN.light} />
          <stop offset="0.55" stopColor={SKIN.base} />
          <stop offset="1" stopColor={SKIN.dark} />
        </linearGradient>
        {/* Silver hair: lit from the window (front/top), deepening towards the nape */}
        <linearGradient id={id("hair")} x1="0.85" x2="0.15" y1="0.05" y2="0.95">
          <stop offset="0" stopColor={HAIR.hi} />
          <stop offset="0.3" stopColor={HAIR.light} />
          <stop offset="0.72" stopColor={HAIR.base} />
          <stop offset="1" stopColor={HAIR.dark} />
        </linearGradient>
        <radialGradient id={id("bun")} cx="0.6" cy="0.3" r="0.85">
          <stop offset="0" stopColor={HAIR.light} />
          <stop offset="0.6" stopColor={HAIR.base} />
          <stop offset="1" stopColor={HAIR.dark} />
        </radialGradient>
        <linearGradient id={id("blouse")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={FOREST.soft} />
          <stop offset="1" stopColor={FOREST.deep} />
        </linearGradient>
        <linearGradient id={id("sari")} x1="0.1" x2="0.8" y1="0" y2="1">
          <stop offset="0" stopColor={TC.light} />
          <stop offset="0.45" stopColor={TC.base} />
          <stop offset="1" stopColor={TC.dark} />
        </linearGradient>
        <linearGradient id={id("steel")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#6F7874" />
          <stop offset="0.08" stopColor="#B4BBB8" />
          <stop offset="0.18" stopColor="#FFFFFF" />
          <stop offset="0.3" stopColor="#C5CBC8" />
          <stop offset="0.48" stopColor="#858E8A" />
          <stop offset="0.66" stopColor="#D9DDDB" />
          <stop offset="0.74" stopColor="#FFFFFF" />
          <stop offset="0.86" stopColor="#A3ABA7" />
          <stop offset="1" stopColor="#59625E" />
        </linearGradient>
        <linearGradient id={id("band")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={MG.deep} />
          <stop offset="0.14" stopColor={MG.dark} />
          <stop offset="0.34" stopColor={MG.light} />
          <stop offset="0.62" stopColor={MG.base} />
          <stop offset="1" stopColor={MG.deep} />
        </linearGradient>
        <linearGradient id={id("handle")} gradientUnits="userSpaceOnUse" x1="250" y1="318" x2="290" y2="376">
          <stop offset="0" stopColor={MG.light} />
          <stop offset="0.55" stopColor={MG.base} />
          <stop offset="1" stopColor={MG.dark} />
        </linearGradient>
        <radialGradient id={id("chai")} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#D9A877" />
          <stop offset="1" stopColor="#9A643A" />
        </radialGradient>
        <linearGradient id={id("steam")} x1="0" x2="0" y1="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.3" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <filter id={id("blur")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id={id("blurL")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <clipPath id={id("glassClip")}>
          <rect x="40" y="58" width="104" height="160" rx="4" />
        </clipPath>
      </defs>

      {/* ── Kitchen backdrop (kept soft and low-contrast) ── */}
      <rect width="400" height="500" fill={url("wall")} />
      <rect width="400" height="500" fill={url("warm")} />
      {/* tiled backsplash */}
      <g opacity="0.55">
        <rect x="0" y="246" width="400" height="254" fill="#EAE1CE" />
        <path d="M0 246H400" stroke="#D8CDB5" strokeWidth="2" />
        <g stroke="#DDD3BE" strokeWidth="1">
          {[286, 326, 366, 406, 446, 486].map((y) => (
            <path key={y} d={`M0 ${y}H400`} />
          ))}
          {[20, 60, 100, 140, 180, 220, 260, 300, 340, 380].map((x) => (
            <path key={x} d={`M${x} 246V500`} />
          ))}
        </g>
      </g>

      {/* window */}
      <g>
        <rect x="30" y="48" width="124" height="180" rx="8" fill="#F8F2E4" />
        <rect x="40" y="58" width="104" height="160" rx="4" fill={url("glass")} />
        <g clipPath={url("glassClip")} opacity="0.5">
          <ellipse cx="60" cy="200" rx="46" ry="30" fill="#BFD0B9" filter={url("blurL")} />
          <ellipse cx="130" cy="214" rx="40" ry="22" fill="#C9D7C0" filter={url("blurL")} />
        </g>
        <path d="M92 58V218M40 136H144" stroke="#F1E8D4" strokeWidth="5" />
        <rect x="40" y="58" width="104" height="160" rx="4" fill="none" stroke="#E5D9C0" strokeWidth="1.5" />
        <rect x="22" y="226" width="140" height="9" rx="3" fill="#EDE3CF" />
        <rect x="22" y="234" width="140" height="3" rx="1.5" fill="#D9CCB1" opacity="0.7" />
      </g>

      {/* tulsi on the sill */}
      <g opacity="0.92">
        <g fill="#8FAE8F">
          <ellipse cx="114" cy="182" rx="5" ry="9" transform="rotate(-28 114 182)" />
          <ellipse cx="128" cy="176" rx="5" ry="10" transform="rotate(12 128 176)" />
          <ellipse cx="121" cy="164" rx="4.5" ry="9" transform="rotate(-6 121 164)" />
          <ellipse cx="108" cy="198" rx="4.5" ry="8" transform="rotate(-60 108 198)" />
          <ellipse cx="138" cy="192" rx="4.5" ry="8" transform="rotate(52 138 192)" />
          <ellipse cx="133" cy="160" rx="4" ry="8" transform="rotate(28 133 160)" />
        </g>
        <g fill="#A9C3A6">
          <ellipse cx="117" cy="190" rx="3.5" ry="7" transform="rotate(-38 117 190)" />
          <ellipse cx="131" cy="186" rx="3.5" ry="7" transform="rotate(34 131 186)" />
          <ellipse cx="124" cy="150" rx="3" ry="7" transform="rotate(8 124 150)" />
        </g>
        <path d="M123 204C123 186 122 170 124 150" stroke="#7E9A7E" strokeWidth="1.4" fill="none" />
        <path d="M106 204H142L138 226H110Z" fill="#CFA084" />
        <rect x="103" y="201" width="42" height="7" rx="2.5" fill="#D9AD92" />
      </g>

      {/* light beam from the window */}
      <path d="M40 58H150L360 500H150Z" fill={url("beam")} opacity="0.55" filter={url("blurL")} />

      {/* steel shelf with vessels */}
      <g opacity="0.82">
        <ellipse cx="320" cy="152" rx="60" ry="4" fill="#C8BDA5" opacity="0.5" filter={url("blur")} />
        <rect x="284" y="96" width="34" height="52" rx="4" fill={url("bgSteel")} />
        <rect x="282" y="92" width="38" height="8" rx="3" fill="#DADEDC" />
        <path d="M285 112H317" stroke="#9BA39F" strokeWidth="0.8" opacity="0.5" />
        <path d="M340 148C330 148 326 140 327 130C328 121 336 116 344 114V106H356V114C364 116 372 121 373 130C374 140 370 148 360 148Z" fill={url("bgBrass")} />
        <rect x="341" y="102" width="18" height="5" rx="2" fill="#E6CB8A" />
        <path d="M331 126H369" stroke="#fff" strokeWidth="1" opacity="0.35" />
        <path d="M262 150H400" stroke="#C9CECB" strokeWidth="4" strokeLinecap="round" />
        <path d="M262 148.5H400" stroke="#F4F5F3" strokeWidth="1" />
        <path d="M276 152V166M392 152V166" stroke="#BFC4C1" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* soft shadow of the figure on the wall */}
      <path d="M210 150C262 150 288 200 290 250C320 270 360 300 372 360L388 500H230Z" fill="#CDBFA3" opacity="0.28" filter={url("blurL")} />

      {/* ── Figure ── */}
      {/* neck */}
      <path d="M178 228C179 248 176 266 168 282H224C214 267 211 251 214 238Z" fill={url("neck")} />

      {/* torso: blouse */}
      <path d="M170 270C150 276 116 282 96 296C74 312 66 344 62 388L54 500H366L352 386C346 334 330 300 304 288C280 278 244 272 222 270Z" fill={url("blouse")} />
      {/* neckline */}
      <path d="M166 272C172 296 186 308 198 308C212 308 224 294 228 273C216 270 200 270 186 270Z" fill={url("skinV")} />
      <path d="M182 286C188 292 196 294 204 292" stroke={SKIN.dark} strokeWidth="0.8" fill="none" opacity="0.35" />
      {/* thin gold chain */}
      <path d="M172 276C180 296 190 302 198 302C208 302 216 294 222 276" stroke={GOLD} strokeWidth="1" fill="none" opacity="0.9" />

      {/* her right arm, relaxed at her side (viewer's left) */}
      <path d="M96 296C78 306 68 330 64 360L60 400H104L108 352C110 330 108 308 96 296Z" fill={FOREST.deep} opacity="0.5" />
      <path d="M62 392C60 430 58 470 58 500H102C102 470 104 432 106 394Z" fill={url("arm")} />
      <path d="M60 392C72 398 92 399 106 394L106 386C92 390 72 390 61 384Z" fill={FOREST.base} />

      {/* pallu — draped over her left shoulder, across the chest */}
      <path d="M226 270C252 272 288 278 310 290C334 304 348 340 354 386L366 500H112C140 452 172 392 196 336C208 308 218 286 226 270Z" fill={url("sari")} />
      {/* folds */}
      <g fill="none" strokeLinecap="round">
        <path d="M244 290C228 340 204 410 180 500" stroke={TC.deep} strokeWidth="5" opacity="0.18" filter={url("blur")} />
        <path d="M290 300C270 360 248 430 236 500" stroke={TC.deep} strokeWidth="6" opacity="0.16" filter={url("blur")} />
        <path d="M262 296C246 350 226 420 210 500" stroke="#F0B194" strokeWidth="3" opacity="0.3" filter={url("blur")} />
        <path d="M318 312C312 370 300 440 296 500" stroke="#F0B194" strokeWidth="3" opacity="0.22" filter={url("blur")} />
      </g>
      {/* woven border along the pallu edge */}
      <path d="M232 272C222 292 212 314 200 340C178 392 150 448 124 500" stroke="#F1E3C6" strokeWidth="12" fill="none" />
      <path d="M238 274C228 294 218 316 207 342C185 394 158 450 133 500" stroke={GOLD} strokeWidth="1.4" fill="none" opacity="0.95" />
      <path d="M227 271C217 291 206 313 194 339C172 391 144 447 117 500" stroke={GOLD} strokeWidth="1" fill="none" opacity="0.8" />
      <g fill={TC.base} opacity="0.55">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const t = i / 7;
          const x = 226 - t * 98 + 6;
          const y = 286 + t * 200;
          return <circle key={i} cx={x - 7} cy={y} r="1.6" />;
        })}
      </g>

      {/* ── Head ── */}
      <g transform="translate(196 262) scale(1.2) translate(-196 -256)">
      {/* low bun at the nape, partly hidden behind the head */}
      <ellipse cx="161" cy="228" rx="15.5" ry="13" fill={url("bun")} />
      <g fill="none" strokeLinecap="round" strokeWidth="0.9">
        <path d="M147 221C153 215 165 214 173 219" stroke={HAIR.hi} opacity="0.75" />
        <path d="M146 229C153 224 165 224 173 228" stroke={HAIR.hi} opacity="0.5" />
        <path d="M148 216C154 212 162 211 168 213" stroke={HAIR.dark} opacity="0.6" />
        <path d="M148 225C155 220 163 220 170 223" stroke={HAIR.dark} opacity="0.45" />
        <path d="M150 236C156 233 164 233 170 236" stroke={HAIR.dark} opacity="0.55" />
      </g>
      {/* a small string of jasmine (gajra) curled around the bun */}
      <g>
        <path d="M151 213C143 219 142 233 150 241" fill="none" stroke="#7E9A7E" strokeWidth="1" opacity="0.7" />
        {[
          [151, 212.5], [146.5, 216.5], [144, 222], [143.5, 228], [145, 234], [149, 239.5],
        ].map(([x, y], k) => (
          <g key={k}>
            <circle cx={x} cy={y} r="2.7" fill="#FFFDF6" stroke="#D9D3C2" strokeWidth="0.6" />
            <circle cx={x + 0.4} cy={y - 0.4} r="0.8" fill="#F3E3B5" />
          </g>
        ))}
        <ellipse cx="141" cy="225" rx="1.6" ry="3.2" transform="rotate(-20 141 225)" fill="#8FAE8F" />
      </g>
      {/* face */}
      <path d="M168 176C170 156 188 146 206 148C224 150 234 166 234 184C235 190 236 196 240 204C242 208 240 211 236 212C236 216 237 220 235 223C236 227 235 232 231 236C228 244 220 250 208 251C196 252 184 246 177 236C171 228 167 214 168 196Z" fill={url("face")} />
      {/* soft jaw shadow + cheek warmth */}
      <path d="M177 234C186 246 198 252 210 251C200 246 190 238 184 224Z" fill={SKIN.dark} opacity="0.3" filter={url("blur")} />
      <ellipse cx="212" cy="214" rx="11" ry="7" fill={TC.base} opacity="0.16" />
      {/* features: eyes softly closed, looking down at the chai */}
      <g fill="none" strokeLinecap="round">
        <path d="M201 194Q208 199 216 195" stroke="#4B2E1E" strokeWidth="1.6" />
        <path d="M226 193Q229.5 196 232 193.5" stroke="#4B2E1E" strokeWidth="1.4" />
        <path d="M200 186Q208 182 217 184" stroke="#8E8F8A" strokeWidth="1.6" />
        <path d="M225 184Q229 182 233 184" stroke="#8E8F8A" strokeWidth="1.4" />
        <path d="M217 199Q213 202 210 201" stroke={SKIN.deep} strokeWidth="0.7" opacity="0.35" />
        <path d="M229 200C232 206 235 209 233 212C231 214 228 214 226 212" stroke={SKIN.deep} strokeWidth="1" opacity="0.55" />
        <path d="M216 211C213 219 214 226 219 231" stroke={SKIN.deep} strokeWidth="0.9" opacity="0.28" />
        <path d="M219 225Q226 229 233 224" stroke="#7A3F2A" strokeWidth="1.7" />
        <path d="M222 229.5Q226 231 229 229" stroke={SKIN.deep} strokeWidth="0.7" opacity="0.4" />
      </g>
      <circle cx="221" cy="178" r="2.2" fill={TC.dark} />
      <path d="M231 166C218 164 204 166 194 172C186 178 180 188 177 200" stroke={SKIN.dark} strokeWidth="4" fill="none" opacity="0.22" filter={url("blur")} />

      {/* hair: silver, centre parting swept back into a low bun */}
      <path d="M231 164C229 150 216 139 199 138C181 137 166 147 160 163C155 178 156 198 161 213C163 222 166 230 170 236C168 226 166 216 166 206C168 196 176 184 186 175C198 166 216 161 231 164Z" fill={url("hair")} />
      <path d="M162 204C157 190 158 172 166 160" stroke={HAIR.hi} strokeWidth="5" fill="none" opacity="0.2" />
      <g fill="none" strokeLinecap="round" strokeWidth="0.9">
        <path d="M224 156C208 152 190 158 179 172C172 182 169 196 169 210" stroke={HAIR.hi} opacity="0.95" />
        <path d="M229 161C214 158 196 164 186 176C179 186 175 198 174 214" stroke={HAIR.dark} opacity="0.5" />
        <path d="M214 146C198 146 182 154 172 168C167 176 164 186 164 196" stroke={HAIR.hi} opacity="0.85" />
        <path d="M206 141C190 143 176 152 168 166" stroke={HAIR.dark} opacity="0.35" />
        <path d="M220 150C204 148 188 154 177 166" stroke={HAIR.dark} opacity="0.3" />
        <path d="M226 158C210 155 193 161 183 174C177 182 173 192 172 202" stroke="#6E736E" opacity="0.35" />
        <path d="M200 139C184 141 171 150 164 164C160 172 159 182 159 192" stroke="#6E736E" opacity="0.3" />
        <path d="M218 153C202 151 186 158 176 171" stroke={HAIR.hi} opacity="0.7" />
        <path d="M228 160C212 156 194 160 182 172C175 180 170 192 168 206" stroke={HAIR.dark} strokeWidth="0.7" opacity="0.4" />
        <path d="M210 143C193 144 178 153 169 168C164 177 162 188 162 198" stroke={HAIR.dark} strokeWidth="0.7" opacity="0.35" />
        <path d="M203 140C188 142 175 150 167 162" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.55" />
      </g>
      {/* soft shadow where the hair meets the nape */}
      <path d="M163 214C165 224 168 231 171 236" stroke={HAIR.dark} strokeWidth="3" fill="none" opacity="0.25" filter={url("blur")} />
      <path d="M231 164C220 162 206 163 196 168" stroke={HAIR.dark} strokeWidth="0.8" fill="none" opacity="0.45" />
      {/* ear + earring */}
      <ellipse cx="172" cy="208" rx="6.5" ry="10" fill={SKIN.base} />
      <path d="M173 202C170 205 170 211 173 214" stroke={SKIN.deep} strokeWidth="0.9" fill="none" opacity="0.45" />
      <circle cx="172" cy="220" r="2.6" fill={GOLD} />
      <circle cx="171.3" cy="219.3" r="0.9" fill="#FFF3D1" />
      </g>

      {/* ── Chai: steam, tumbler, marigold clip-on handle ── */}
      <g filter={url("blur")} fill="none" strokeLinecap="round">
        <path d="M218 290C212 276 224 266 218 252C213 241 220 232 218 222" stroke={url("steam")} strokeWidth="6" opacity="0.75" />
        <path d="M234 288C240 276 230 266 236 254C240 245 236 238 238 230" stroke={url("steam")} strokeWidth="5" opacity="0.6" />
      </g>

      <path d={tumbler} fill={url("steel")} />
      <path d={arc(BOT - 7, rxAt(BOT - 7))} fill="none" stroke="#fff" strokeWidth="1.1" opacity="0.55" />
      <path d={arc(BOT - 9, rxAt(BOT - 9))} fill="none" stroke="#59625E" strokeWidth="0.8" opacity="0.35" />
      {/* warm reflection of the sari in the steel */}
      <path d={`M${CX + 10} ${TOP + 32}L${CX + 9} ${BOT - 12}`} stroke={TC.base} strokeWidth="6" opacity="0.18" filter={url("blur")} />
      <ellipse cx={CX} cy={TOP} rx={RT - 1.5} ry={ryOf(RT) - 1} fill="#9AA29E" />
      <ellipse cx={CX} cy={TOP + 3} rx={RT - 5} ry={ryOf(RT) - 2.6} fill={url("chai")} />
      <ellipse cx={CX - 7} cy={TOP + 2} rx="8" ry="1.4" fill="#F3D9B9" opacity="0.4" />
      <ellipse cx={CX} cy={TOP} rx={RT} ry={ryOf(RT)} fill="none" stroke="#E7EAE8" strokeWidth="2.6" />
      <path d={arc(TOP + 0.8, RT + 0.6)} fill="none" stroke="#fff" strokeWidth="1" />

      {/* handle loop (behind the fingers) */}
      <path d={handle} fill="none" stroke={MG.deep} strokeWidth="10.5" strokeLinecap="round" opacity="0.5" transform="translate(1 1.5)" />
      <path d={handle} fill="none" stroke={url("handle")} strokeWidth="9" strokeLinecap="round" />
      <path d="M256 320C268 318 276 320 278 328" fill="none" stroke={MG.light} strokeWidth="2" strokeLinecap="round" opacity="0.9" />
      {/* band */}
      <path d={band} fill={url("band")} />
      <g fill="none" stroke="#6B4A12" strokeWidth="0.6" opacity="0.14">
        {[314, 317, 320, 323, 326].map((y) => (
          <path key={y} d={arc(y, rxAt(y) + 2.2)} />
        ))}
      </g>
      <path d={arc(bandT, bt)} fill="none" stroke="#FBEBC4" strokeWidth="1.4" />
      <path d={arc(bandB + 2, bb - 2)} fill="none" stroke="#1f2a25" strokeWidth="2" opacity="0.12" filter={url("blur")} />

      {/* ── Her left hand on the handle ── */}
      {/* forearm rising from below the frame */}
      <path d="M296 352C312 350 326 360 334 378L384 500H318L288 392C284 376 286 358 296 352Z" fill={url("arm")} />
      <path d="M300 400C314 440 326 470 334 500" stroke={SKIN.dark} strokeWidth="5" fill="none" opacity="0.2" filter={url("blur")} />
      {/* fingers wrapped around the grip */}
      <Finger x={300} y={338} len={30} w={10.5} angle={-6} fill={url("skinV")} />
      <Finger x={302} y={348} len={30} w={10.5} angle={-2} fill={url("skinV")} />
      <Finger x={302} y={358} len={28} w={10} angle={2} fill={url("skinV")} />
      <Finger x={300} y={367} len={24} w={9} angle={6} fill={url("skinV")} />
      {/* back of the hand */}
      <path d="M294 334C302 328 316 330 322 340C328 352 326 368 318 378C310 386 296 388 290 380C286 372 288 344 294 334Z" fill={url("arm")} />
      <path d="M298 342C301 346 301 352 298 356M299 362C302 365 302 369 299 372" stroke={SKIN.deep} strokeWidth="0.8" fill="none" opacity="0.3" />
      {/* thumb resting on top of the handle */}
      <g transform="translate(299 337) rotate(-157)">
        <rect x="-2" y="-5" width="27" height="10" rx="5" fill={url("skinV")} stroke={SKIN.dark} strokeOpacity="0.45" strokeWidth="0.8" />
        <ellipse cx="20.5" cy="-1.4" rx="3.4" ry="2.5" fill="#E7C2A4" opacity="0.7" />
      </g>
      {/* kada at the wrist */}
      <path d="M288 392C298 400 314 398 326 388" stroke={GOLD} strokeWidth="3.6" fill="none" strokeLinecap="round" />
      <path d="M289 390.5C298 397 312 396 323 387.5" stroke="#F6E3B0" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.9" />
      <path d="M290 398C300 405 316 403 328 394" stroke={SKIN.deep} strokeWidth="1.2" fill="none" opacity="0.2" />
    </Svg>
  );
}
