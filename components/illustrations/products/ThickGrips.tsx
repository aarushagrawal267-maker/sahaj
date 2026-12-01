import { useId, type ReactNode } from "react";

/**
 * Thick Adaptive Grips — slip-on sleeves for a spoon, a pen and a toothbrush.
 *
 * The drawing helpers in this file are shared with the interactive
 * GripThicknessExplorer, so they are written as plain functions that work in
 * both server and client components.
 */

export type GripThickness = 20 | 25 | 30 | 35;
export type GripObject = "spoon" | "pen" | "toothbrush";
export type GripTone = "marigold" | "terracotta" | "sage";

export const GRIP_TONES: Record<GripTone, { light: string; base: string; dark: string; deep: string }> = {
  marigold: { light: "#F4D892", base: "#E9BD63", dark: "#C3953A", deep: "#8F6A22" },
  terracotta: { light: "#DB9A7C", base: "#C77B5B", dark: "#A65F42", deep: "#7F4430" },
  sage: { light: "#D9E6DA", base: "#B9CFBB", dark: "#8FAE94", deep: "#5F8268" },
};

/** Sleeve colour used for each object, everywhere it appears. */
export const GRIP_OBJECT_TONE: Record<GripObject, GripTone> = {
  spoon: "marigold",
  pen: "terracotta",
  toothbrush: "sage",
};

/** Half-width of each object's bare handle where it enters the sleeve. */
const HANDLE_HALF: Record<GripObject, number> = { spoon: 6.5, pen: 9, toothbrush: 8 };

/** Radius (viewBox units, local space) of the thickest 35 mm sleeve. */
export const SLEEVE_MAX_R = 44;
/** Sleeve geometry in local object space: it starts at SLEEVE_TOP and runs down. */
export const SLEEVE_TOP = 6;
export const SLEEVE_LEN = 150;

/** Horizontal scale applied to the 35 mm sleeve to get the requested thickness. */
export const sleeveScale = (mm: number) => mm / 35;

/** Default scale wrapper (static). The explorer swaps in an animated one. */
export type ScaleGroup = (p: { k: number; children: ReactNode }) => ReactNode;
const StaticScale: ScaleGroup = ({ k, children }) => <g transform={`scale(${k} 1)`}>{children}</g>;

/* ------------------------------------------------------------------ */
/* Defs                                                                */
/* ------------------------------------------------------------------ */

export function GripDefs({ id }: { id: string }) {
  const R = SLEEVE_MAX_R;
  const L = SLEEVE_LEN;
  return (
    <defs>
      <linearGradient id={`${id}-steel`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#6E7773" />
        <stop offset="0.28" stopColor="#DDE1DF" />
        <stop offset="0.42" stopColor="#FFFFFF" />
        <stop offset="0.7" stopColor="#A7AFAB" />
        <stop offset="1" stopColor="#59625E" />
      </linearGradient>
      <radialGradient id={`${id}-bowl`} cx="0.34" cy="0.3" r="0.85">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.35" stopColor="#DDE1DF" />
        <stop offset="0.75" stopColor="#A7AFAB" />
        <stop offset="1" stopColor="#6E7773" />
      </radialGradient>
      <radialGradient id={`${id}-bowlIn`} cx="0.62" cy="0.7" r="0.8">
        <stop offset="0" stopColor="#F7F8F8" />
        <stop offset="0.45" stopColor="#C5CBC8" />
        <stop offset="1" stopColor="#858E8A" />
      </radialGradient>
      <linearGradient id={`${id}-pen`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#0F2A22" />
        <stop offset="0.3" stopColor="#3C6E5B" />
        <stop offset="0.45" stopColor="#4F8370" />
        <stop offset="0.75" stopColor="#24513F" />
        <stop offset="1" stopColor="#0F2A22" />
      </linearGradient>
      <linearGradient id={`${id}-cone`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#1A1F1D" />
        <stop offset="0.38" stopColor="#59625E" />
        <stop offset="1" stopColor="#242A27" />
      </linearGradient>
      <linearGradient id={`${id}-brush`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#C9C2B2" />
        <stop offset="0.3" stopColor="#FBFAF6" />
        <stop offset="0.5" stopColor="#FFFFFF" />
        <stop offset="0.8" stopColor="#E3DDCF" />
        <stop offset="1" stopColor="#B8B09E" />
      </linearGradient>
      {(Object.keys(GRIP_TONES) as GripTone[]).map((t) => {
        const c = GRIP_TONES[t];
        return (
          <g key={t}>
            <linearGradient id={`${id}-sl-${t}`} x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor={c.deep} />
              <stop offset="0.12" stopColor={c.dark} />
              <stop offset="0.3" stopColor={c.light} />
              <stop offset="0.5" stopColor={c.base} />
              <stop offset="0.84" stopColor={c.dark} />
              <stop offset="1" stopColor={c.deep} />
            </linearGradient>
            <linearGradient id={`${id}-top-${t}`} x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="0.35" stopColor={c.light} />
              <stop offset="1" stopColor={c.base} />
            </linearGradient>
          </g>
        );
      })}
      <clipPath id={`${id}-sleeveClip`}>
        <path d={sleevePath(R, L)} />
      </clipPath>
      <clipPath id={`${id}-above`}>
        <rect x={-200} y={-400} width={400} height={400 + SLEEVE_TOP} />
      </clipPath>
      <radialGradient id={`${id}-floor`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#173D32" stopOpacity="0.32" />
        <stop offset="0.55" stopColor="#173D32" stopOpacity="0.12" />
        <stop offset="1" stopColor="#173D32" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** A gently barrelled sleeve: slimmer at the mouth, fullest where the fingers rest. */
function sleevePath(R: number, L: number) {
  const t = R * 0.93;
  const b = R * 0.9;
  return [
    `M ${-t} 0 L ${t} 0`,
    `C ${R * 1.01} ${L * 0.3} ${R * 1.01} ${L * 0.62} ${b} ${L - 16}`,
    `Q ${b * 0.97} ${L} ${b - 18} ${L}`,
    `L ${-b + 18} ${L}`,
    `Q ${-b * 0.97} ${L} ${-b} ${L - 16}`,
    `C ${-R * 1.01} ${L * 0.62} ${-R * 1.01} ${L * 0.3} ${-t} 0 Z`,
  ].join(" ");
}

/* ------------------------------------------------------------------ */
/* Objects (local space: axis on x = 0, head at the top, y ≈ -205)     */
/* ------------------------------------------------------------------ */

function Spoon({ id }: { id: string }) {
  return (
    <g>
      <path
        d="M -4.6 -112 C -4 -95 -3.6 -80 -4 -60 L -7 146 Q 0 156 7 146 L 4 -60 C 3.6 -80 4 -95 4.6 -112 Z"
        fill={`url(#${id}-steel)`}
      />
      <path d="M -1.4 -96 L -2.2 40" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.3" strokeLinecap="round" />
      <ellipse cx="0" cy="-158" rx="33" ry="50" fill={`url(#${id}-bowl)`} stroke="#858E8A" strokeOpacity="0.55" />
      <ellipse cx="1.5" cy="-155" rx="25.5" ry="41" fill={`url(#${id}-bowlIn)`} />
      <path
        d="M -19 -180 Q -17 -196 -4 -201"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      />
      <path d="M 18 -132 Q 14 -122 6 -118" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
    </g>
  );
}

function Pen({ id }: { id: string }) {
  return (
    <g>
      <rect x="-9" y="-150" width="18" height="302" rx="9" fill={`url(#${id}-pen)`} />
      <path d="M -9 -150 L -3.6 -186 L 3.6 -186 L 9 -150 Z" fill={`url(#${id}-cone)`} />
      <path d="M -3.6 -186 L -1.3 -199 L 1.3 -199 L 3.6 -186 Z" fill={`url(#${id}-steel)`} />
      <circle cx="0" cy="-199.5" r="1.3" fill="#59625E" />
      <rect x="-9.2" y="-152" width="18.4" height="7" rx="1.5" fill={`url(#${id}-steel)`} />
      <path d="M -4 -140 L -4 60" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="2" strokeLinecap="round" />
      <path d="M -2.4 -182 L -1.4 -158" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );
}

const TUFT_ROWS = [-194, -186, -178, -170, -162, -154, -146, -138];

function Toothbrush({ id }: { id: string }) {
  return (
    <g>
      <path
        d="M -4.6 -128 C -5 -90 -8 -40 -8 0 L -8 144 Q 0 156 8 144 L 8 0 C 8 -40 5 -90 4.6 -128 Z"
        fill={`url(#${id}-brush)`}
      />
      <rect x="-12.5" y="-206" width="25" height="82" rx="12.5" fill={`url(#${id}-brush)`} />
      <rect x="-12.5" y="-206" width="25" height="82" rx="12.5" fill="none" stroke="#A39B88" strokeOpacity="0.45" />
      {TUFT_ROWS.map((y, i) =>
        [-6, 0, 6].map((x) => (
          <circle
            key={`${y}-${x}`}
            cx={x}
            cy={y}
            r="2.7"
            fill={i < 3 ? "#8FB8A6" : "#FFFFFF"}
            stroke={i < 3 ? "#5F8268" : "#B5BDB8"}
            strokeWidth="0.7"
          />
        )),
      )}
      <path d="M -2 -116 C -2.5 -80 -4 -40 -4 10" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.6" fill="none" />
    </g>
  );
}

const OBJECTS: Record<GripObject, (p: { id: string }) => ReactNode> = {
  spoon: Spoon,
  pen: Pen,
  toothbrush: Toothbrush,
};

/* ------------------------------------------------------------------ */
/* Sleeve                                                              */
/* ------------------------------------------------------------------ */

const RIBS = Array.from({ length: 9 }, (_, i) => 36 + i * 9.5);
const LAYERS = Array.from({ length: Math.floor(SLEEVE_LEN / 3.2) }, (_, i) => 3 + i * 3.2);

function SleeveBody({ id, tone }: { id: string; tone: GripTone }) {
  const R = SLEEVE_MAX_R;
  const L = SLEEVE_LEN;
  const c = GRIP_TONES[tone];
  return (
    <g>
      <path d={sleevePath(R, L)} fill={`url(#${id}-sl-${tone})`} />
      <g clipPath={`url(#${id}-sleeveClip)`}>
        {LAYERS.map((y) => (
          <path
            key={y}
            d={`M ${-R} ${y} Q 0 ${y + 7} ${R} ${y}`}
            stroke={c.deep}
            strokeOpacity="0.13"
            strokeWidth="0.8"
            fill="none"
          />
        ))}
        {RIBS.map((y) => (
          <g key={y}>
            <path d={`M ${-R} ${y} Q 0 ${y + 8} ${R} ${y}`} stroke={c.deep} strokeOpacity="0.2" strokeWidth="1.8" fill="none" />
            <path
              d={`M ${-R} ${y + 2.4} Q 0 ${y + 10.4} ${R} ${y + 2.4}`}
              stroke={c.light}
              strokeOpacity="0.55"
              strokeWidth="1.2"
              fill="none"
            />
          </g>
        ))}
        <rect x={-R * 0.5} y="10" width={R * 0.16} height={L - 30} rx={R * 0.08} fill="#FFFFFF" opacity="0.24" />
      </g>
      <ellipse cx="0" cy="0" rx={R * 0.93} ry="6.5" fill={`url(#${id}-top-${tone})`} />
      <ellipse cx="0" cy="0" rx={R * 0.93} ry="6.5" fill="none" stroke={c.dark} strokeOpacity="0.5" strokeWidth="0.8" />
    </g>
  );
}

/**
 * One object with its sleeve, in local space (axis on x = 0).
 * `k` is the sleeve's horizontal scale (see `sleeveScale`).
 */
export function GripObjectArt({
  id,
  object,
  k,
  Scale = StaticScale,
}: {
  id: string;
  object: GripObject;
  k: number;
  Scale?: ScaleGroup;
}) {
  const Obj = OBJECTS[object];
  const tone = GRIP_OBJECT_TONE[object];
  const hw = HANDLE_HALF[object];
  return (
    <g>
      <Obj id={id} />
      <g transform={`translate(0 ${SLEEVE_TOP})`}>
        <Scale k={k}>
          <SleeveBody id={id} tone={tone} />
        </Scale>
        <ellipse cx="0" cy="0.5" rx={hw + 2.2} ry="2.6" fill={GRIP_TONES[tone].deep} opacity="0.75" />
      </g>
      {/* The handle re-emerges from the sleeve opening. */}
      <g clipPath={`url(#${id}-above)`}>
        <Obj id={id} />
      </g>
    </g>
  );
}

/** Small glyphs for UI controls (spoon / pen / toothbrush), 24×24. */
export function GripObjectGlyph({ object, className }: { object: GripObject; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="none">
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" transform="rotate(35 12 12)">
        {object === "spoon" && (
          <>
            <ellipse cx="12" cy="6" rx="3.2" ry="4.2" />
            <path d="M12 10.2 V21.5" />
          </>
        )}
        {object === "pen" && (
          <>
            <path d="M10.4 7 H13.6 V21 H10.4 Z" />
            <path d="M10.4 7 L12 2.5 L13.6 7" />
          </>
        )}
        {object === "toothbrush" && (
          <>
            <rect x="10.2" y="2" width="3.6" height="7" rx="1.8" />
            <path d="M12 9 V21.5" />
            <path d="M10.2 4.5 H8.6 M10.2 6.5 H8.6" />
          </>
        )}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */

const FAN: { object: GripObject; angle: number }[] = [
  { object: "spoon", angle: -13 },
  { object: "toothbrush", angle: 13 },
  { object: "pen", angle: 0 },
];

export function ThickGrips({
  className,
  title,
  thickness = 30,
}: {
  className?: string;
  title?: string;
  thickness?: GripThickness;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const k = sleeveScale(thickness);
  const a11y = title
    ? ({ role: "img", "aria-labelledby": `${id}-title` } as const)
    : ({ "aria-hidden": true, focusable: "false" } as const);

  return (
    <svg viewBox="0 0 480 480" width="100%" className={className} {...a11y}>
      {title && <title id={`${id}-title`}>{title}</title>}
      <GripDefs id={id} />
      <ellipse cx="240" cy="440" rx="170" ry="17" fill={`url(#${id}-floor)`} />
      <g transform="translate(240 246)">
        {FAN.map(({ object, angle }) => (
          <g key={object} transform={`rotate(${angle} 0 600)`}>
            <GripObjectArt id={id} object={object} k={k} />
          </g>
        ))}
      </g>
    </svg>
  );
}
