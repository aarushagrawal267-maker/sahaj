import { useId } from "react";

/**
 * Padlock-Key Turner — a broad terracotta holder that clasps the bow of a
 * small key, so a brass padlock can be opened with the whole hand.
 */

type Props = { className?: string; title?: string };

const T = { light: "#DB9A7C", base: "#C77B5B", dark: "#A65F42", deep: "#7F4430" };
const INK = "#173D32";
const MUTED = "#545D59";
const DISPLAY = { fontFamily: "var(--font-display), ui-sans-serif, system-ui, sans-serif" };

function a11y(id: string, title?: string) {
  return title
    ? ({ role: "img", "aria-labelledby": `${id}-title` } as const)
    : ({ "aria-hidden": true, focusable: "false" } as const);
}

/**
 * Turner outline in local space: centred on x = 0. A narrow collar clasps the
 * key bow (y = 0 to 26), then the part opens into two broad, rounded wings —
 * a paddle wide enough to turn with the whole hand. Bottom edge at y = 120.
 */
const TURNER =
  "M -22 0 Q 0 -6 22 0 L 26 24 C 28 32 34 36 46 34 C 62 31 76 28 90 36 C 104 45 106 80 96 98 C 86 116 56 120 0 120 C -56 120 -86 116 -96 98 C -106 80 -104 45 -90 36 C -76 28 -62 31 -46 34 C -34 36 -28 32 -26 24 Z";
/** Centre of the key bow inside the collar. */
const BOW_Y = 24;
const HOLE_Y = 106;
const PADDLE_HALF = 100;
const PADDLE_BOTTOM = 120;

/** Vertical grip ridges on each wing (x offsets from centre). */
const RIDGE_XS = [54, 62, 70, 78, 86];

function TurnerDefs({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={`${id}-tFront`} x1="0" y1="0" x2="1" y2="0.35">
        <stop offset="0" stopColor={T.light} />
        <stop offset="0.4" stopColor="#D08A6B" />
        <stop offset="0.75" stopColor={T.base} />
        <stop offset="1" stopColor={T.dark} />
      </linearGradient>
      <linearGradient id={`${id}-tInner`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#E2A98E" />
        <stop offset="1" stopColor="#C98364" />
      </linearGradient>
      <radialGradient id={`${id}-tGloss`} cx="0.3" cy="0.3" r="0.6">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.4" />
        <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-dish`} cx="0.62" cy="0.7" r="0.75">
        <stop offset="0" stopColor="#E7B39A" />
        <stop offset="0.6" stopColor={T.base} />
        <stop offset="1" stopColor={T.dark} />
      </radialGradient>
      <radialGradient id={`${id}-hole`} cx="0.6" cy="0.65" r="0.7">
        <stop offset="0" stopColor="#5E301F" />
        <stop offset="1" stopColor="#7F4430" />
      </radialGradient>
      <linearGradient id={`${id}-keyMetal`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#A8823C" />
        <stop offset="0.35" stopColor="#F1DDA6" />
        <stop offset="0.55" stopColor="#D9B871" />
        <stop offset="1" stopColor="#8E6B2C" />
      </linearGradient>
      <clipPath id={`${id}-turner`}>
        <path d={TURNER} />
      </clipPath>
    </>
  );
}

/** Outer face of a turner half: layer lines, grip ribs, lanyard hole. */
function TurnerOuter({ id }: { id: string }) {
  const layers = Array.from({ length: 41 }, (_, i) => -4 + i * 3.1);
  return (
    <g>
      {/* thickness: the second half peeks out behind */}
      <path d={TURNER} transform="translate(7 -5)" fill={T.dark} />
      <path d={TURNER} transform="translate(7 -5)" fill="none" stroke={T.deep} strokeOpacity="0.35" />
      <path d={TURNER} fill={`url(#${id}-tFront)`} />
      <g clipPath={`url(#${id}-turner)`}>
        {layers.map((y) => (
          <path key={y} d={`M -100 ${y} H 100`} stroke={T.deep} strokeOpacity="0.12" strokeWidth="0.7" />
        ))}
        <ellipse cx="-44" cy="52" rx="60" ry="34" fill={`url(#${id}-tGloss)`} />
        {/* thumb dish in the centre of the paddle */}
        <ellipse cx="0" cy="74" rx="34" ry="23" fill={`url(#${id}-dish)`} />
        <path d="M -30 80 A 34 23 0 0 0 30 80" fill="none" stroke="#F0C3AE" strokeOpacity="0.75" strokeWidth="1.3" />
        <path d="M -28 64 A 34 23 0 0 1 28 64" fill="none" stroke={T.deep} strokeOpacity="0.3" strokeWidth="1.4" />
        {/* grip ridges on both wings, following the outline */}
        {RIDGE_XS.flatMap((x) =>
          [-1, 1].map((side) => {
            const top = 44 + (x - 54) * 0.15;
            const bot = 104 - (x - 54) * 0.45;
            return (
              <g key={`${x}${side}`} transform={`scale(${side} 1)`}>
                <path d={`M ${x} ${top} Q ${x + 3} ${(top + bot) / 2} ${x} ${bot}`} fill="none" stroke={T.deep} strokeOpacity="0.34" strokeWidth="2.4" strokeLinecap="round" />
                <path d={`M ${x - 2.2} ${top + 1} Q ${x + 0.8} ${(top + bot) / 2} ${x - 2.2} ${bot - 1}`} fill="none" stroke="#F0C3AE" strokeOpacity="0.65" strokeWidth="1.1" strokeLinecap="round" />
              </g>
            );
          }),
        )}
        <path d={TURNER} fill="none" stroke={T.deep} strokeOpacity="0.35" strokeWidth="2" transform="translate(1.4 1.4)" />
      </g>
      <path d={TURNER} fill="none" stroke="#F3CDBB" strokeOpacity="0.55" strokeWidth="1.2" transform="translate(-0.8 -0.8)" clipPath={`url(#${id}-turner)`} />
      {/* lanyard hole */}
      <circle cy={HOLE_Y} r="6" fill={`url(#${id}-hole)`} />
      <path d={`M -5.6 ${HOLE_Y + 2} A 6 6 0 0 0 5.6 ${HOLE_Y + 2}`} fill="none" stroke="#F0C3AE" strokeOpacity="0.8" strokeWidth="1.4" />
      {/* pins joining the two halves */}
      {[-15, 15].map((x) => (
        <g key={x}>
          <circle cx={x} cy={BOW_Y + 6} r="3.6" fill={T.dark} />
          <circle cx={x - 0.6} cy={BOW_Y + 5.4} r="2.2" fill="#E8B79F" />
        </g>
      ))}
    </g>
  );
}

/** A small key in local turner space: bow centred on (0, BOW_Y), blade up. */
function Key({ id, bladeTop = -64 }: { id: string; bladeTop?: number }) {
  return (
    <g>
      <path
        d={`M -5.5 6 L -5.5 ${bladeTop + 6} Q -5.5 ${bladeTop} 0 ${bladeTop} L 5.5 ${bladeTop + 4} L 5.5 ${bladeTop + 12} L 9 ${bladeTop + 16} L 5.5 ${bladeTop + 20} L 5.5 ${bladeTop + 27} L 8.5 ${bladeTop + 31} L 5.5 ${bladeTop + 35} L 5.5 6 Z`}
        fill={`url(#${id}-keyMetal)`}
      />
      <path d={`M -2 2 V ${bladeTop + 8}`} stroke="#FFF6DC" strokeOpacity="0.8" strokeWidth="1.3" strokeLinecap="round" />
      <rect x="-10" y="-2" width="20" height="7" rx="2" fill={`url(#${id}-keyMetal)`} />
      <circle cy={BOW_Y} r="21" fill={`url(#${id}-keyMetal)`} />
      <circle cy={BOW_Y} r="21" fill="none" stroke="#7A5A22" strokeOpacity="0.5" />
      <circle cy={BOW_Y + 6} r="6" fill="#7A5A22" opacity="0.85" />
      <path d={`M -14 ${BOW_Y - 9} A 17 17 0 0 1 2 ${BOW_Y - 17}`} fill="none" stroke="#FFF6DC" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */

export function PadlockKeyTurner({ className, title }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg viewBox="0 0 480 480" width="100%" className={className} {...a11y(id, title)}>
      {title && <title id={`${id}-title`}>{title}</title>}
      <defs>
        <TurnerDefs id={id} />
        <linearGradient id={`${id}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F0DCA2" />
          <stop offset="0.3" stopColor="#D9B76E" />
          <stop offset="0.65" stopColor="#C9A45C" />
          <stop offset="1" stopColor="#97722F" />
        </linearGradient>
        <linearGradient id={`${id}-brassSide`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A8823C" />
          <stop offset="1" stopColor="#7F6026" />
        </linearGradient>
        <radialGradient id={`${id}-floor`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#173D32" stopOpacity="0.3" />
          <stop offset="0.6" stopColor="#173D32" stopOpacity="0.1" />
          <stop offset="1" stopColor="#173D32" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      <ellipse cx="236" cy="448" rx="150" ry="15" fill={`url(#${id}-floor)`} />

      <g transform="translate(236 234) rotate(-6) translate(-240 -240)">
        {/* shackle: polished steel tube */}
        <path d="M 192 176 V 122 A 48 48 0 0 1 288 122 V 176" fill="none" stroke="#6E7773" strokeWidth="24" />
        <path d="M 192 176 V 122 A 48 48 0 0 1 288 122 V 176" fill="none" stroke="#C5CBC8" strokeWidth="16" transform="translate(-1.5 -1.5)" />
        <path d="M 192 176 V 122 A 48 48 0 0 1 288 122 V 176" fill="none" stroke="#EEF0EF" strokeWidth="7" transform="translate(-3.5 -3.5)" />
        <path d="M 186 170 V 124 A 52 52 0 0 1 224 74" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />

        {/* body: side, then front face */}
        <rect x="160" y="152" width="176" height="166" rx="24" fill={`url(#${id}-brassSide)`} />
        <rect x="150" y="160" width="176" height="166" rx="24" fill={`url(#${id}-brass)`} />
        <rect x="150.5" y="160.5" width="175" height="165" rx="23.5" fill="none" stroke="#7F6026" strokeOpacity="0.45" />
        <path d="M 172 162 H 300" stroke="#FFF4D2" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
        {/* engraved border + soft specular band */}
        <rect x="166" y="176" width="144" height="134" rx="14" fill="none" stroke="#7F6026" strokeOpacity="0.32" strokeWidth="1.5" />
        <rect x="167.5" y="177.5" width="144" height="134" rx="14" fill="none" stroke="#FFF2CC" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="178" y="170" width="24" height="148" rx="12" fill="#FFFFFF" opacity="0.18" />
        {/* emblem */}
        <circle cx="238" cy="232" r="22" fill="none" stroke="#7F6026" strokeOpacity="0.3" strokeWidth="1.5" />
        <circle cx="238" cy="232" r="14" fill="#B8924B" opacity="0.35" />
        <circle cx="236.5" cy="230.5" r="14" fill="none" stroke="#FFF2CC" strokeOpacity="0.45" />
        {[178, 298].map((x) =>
          [188, 298].map((y) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="3.4" fill="#8E6B2C" />
              <circle cx={x - 0.8} cy={y - 0.8} r="2" fill="#F3DFA9" />
            </g>
          )),
        )}
        {/* keyway on the underside */}
        <ellipse cx="238" cy="326" rx="12" ry="3.5" fill="#5A431B" />

        {/* key turner, hanging from the key in the lock */}
        <g transform="translate(238 342) scale(0.9)">
          <g filter={`url(#${id}-soft)`} opacity="0.28">
            <path d={TURNER} transform="translate(8 10)" fill="#16302A" />
          </g>
          <Key id={id} bladeTop={-18} />
          <TurnerOuter id={id} />
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Exploded technical view                                             */
/* ------------------------------------------------------------------ */

/** Inner face of the back half: key-shaped pocket and pin holes. */
function TurnerInner({ id }: { id: string }) {
  const raster = Array.from({ length: 30 }, (_, i) => -120 + i * 8);
  return (
    <g>
      <path d={TURNER} transform="translate(-6 -5)" fill={T.dark} />
      <path d={TURNER} fill={`url(#${id}-tInner)`} />
      <g clipPath={`url(#${id}-turner)`}>
        {/* the flat printed face shows its diagonal toolpath */}
        {raster.map((x) => (
          <path key={x} d={`M ${x} -10 l 130 130`} stroke={T.deep} strokeOpacity="0.09" strokeWidth="0.8" />
        ))}
      </g>
      <path d={TURNER} fill="none" stroke={T.deep} strokeOpacity="0.4" strokeWidth="1" />
      {/* pocket shaped to the key */}
      <g>
        <circle cy={BOW_Y} r="23" fill={T.dark} />
        <rect x="-12" y="-4" width="24" height="10" rx="2" fill={T.dark} />
        <circle cy={BOW_Y} r="23" fill="none" stroke={T.deep} strokeOpacity="0.5" strokeWidth="1.4" />
        <path d={`M -16 ${BOW_Y + 16} A 23 23 0 0 0 16 ${BOW_Y + 16}`} fill="none" stroke="#F0C3AE" strokeWidth="1.4" />
      </g>
      {[-15, 15].map((x) => (
        <circle key={x} cx={x} cy={BOW_Y + 6} r="3.6" fill={T.deep} opacity="0.75" />
      ))}
      <circle cy={HOLE_Y} r="6" fill={`url(#${id}-hole)`} />
    </g>
  );
}

export function PadlockKeyExploded({ className, title }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const s = 1.3;
  const top = 150;
  const axisY = top + BOW_Y * s;
  const left = 170;
  const right = 630;
  const hw = PADDLE_HALF * s;
  const bottom = top + PADDLE_BOTTOM * s;
  const dimY = bottom + 30;
  const line = { stroke: INK, strokeWidth: 1.3, fill: "none" } as const;

  return (
    <svg viewBox="0 0 800 490" width="100%" className={className} {...a11y(id, title)}>
      {title && <title id={`${id}-title`}>{title}</title>}
      <defs>
        <TurnerDefs id={id} />
        <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9" fill="none" stroke={INK} strokeWidth="1.4" />
        </marker>
      </defs>

      {/* centre lines */}
      <g stroke={INK} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="14 4 2 4">
        <line x1="30" y1={axisY} x2="770" y2={axisY} />
        {[left, 400, right].map((x) => (
          <line key={x} x1={x} y1="56" x2={x} y2={bottom + 12} />
        ))}
      </g>

      {/* parts */}
      <g transform={`translate(${left} ${top}) scale(${s})`}>
        <TurnerInner id={id} />
      </g>
      <g transform={`translate(400 ${top}) scale(${s})`}>
        <Key id={id} bladeTop={-58} />
      </g>
      <g transform={`translate(${right} ${top}) scale(${s})`}>
        <TurnerOuter id={id} />
      </g>

      {/* assembly direction */}
      <line x1="374" y1={axisY} x2="306" y2={axisY} {...line} markerEnd={`url(#${id}-arrow)`} />
      <line x1="494" y1={axisY} x2="428" y2={axisY} {...line} markerEnd={`url(#${id}-arrow)`} />

      {/* callout: key slot */}
      <circle cx={left} cy={axisY} r="3.5" fill={INK} />
      <path d={`M ${left} ${axisY} L ${left - 40} ${axisY - 64} H ${left - 140}`} {...line} />
      <text x="30" y={axisY - 96} fontSize="24" fontWeight="700" fill={INK} style={DISPLAY}>
        Key slot
      </text>
      <text x="30" y={axisY - 72} fontSize="21" fill={MUTED}>
        shaped to the key
      </text>

      {/* dimension: handle width */}
      <g {...line}>
        <line x1={right - hw} y1={bottom - 40} x2={right - hw} y2={dimY + 10} strokeOpacity="0.6" />
        <line x1={right + hw} y1={bottom - 40} x2={right + hw} y2={dimY + 10} strokeOpacity="0.6" />
        <line
          x1={right - hw + 2}
          y1={dimY}
          x2={right + hw - 2}
          y2={dimY}
          markerStart={`url(#${id}-arrow)`}
          markerEnd={`url(#${id}-arrow)`}
        />
      </g>
      <text x={right} y={dimY + 38} textAnchor="middle" fontSize="24" fontWeight="700" fill={INK} style={DISPLAY}>
        Handle width
      </text>
      <text x={right} y={dimY + 64} textAnchor="middle" fontSize="21" fill={MUTED}>
        matched to hand width
      </text>

      <text x={left} y={dimY + 38} textAnchor="middle" fontSize="21" fill={MUTED}>
        Inner half
      </text>
      <text x="400" y={dimY + 38} textAnchor="middle" fontSize="21" fill={MUTED}>
        Key
      </text>

      <g transform="translate(400 462)">
        <rect x="-138" y="-19" width="276" height="38" rx="19" fill="#FFFFFF" fillOpacity="0.55" stroke={INK} strokeOpacity="0.25" />
        <text y="8" textAnchor="middle" fontSize="21" fontWeight="600" fill={INK} letterSpacing="0.3">
          Conceptual illustration
        </text>
      </g>
    </svg>
  );
}
