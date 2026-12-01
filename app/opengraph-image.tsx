import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/**
 * Default share image for every route (Open Graph + Twitter).
 * 1200×630, brand colours, Sahaj Kit mark, wordmark and tagline.
 */

export const alt = `${site.name} — ${site.tagline} Personalised, 3D-printed adaptive tools for everyday Indian household objects.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const C = {
  forest: "#173D32",
  forestDeep: "#0F2A22",
  ivory: "#F8F6EF",
  sage: "#DCE8DC",
  terracotta: "#C77B5B",
  marigold: "#E9BD63",
  cream: "#EFE9DB",
};

const HEADLINE = site.tagline; // "Everyday independence, thoughtfully redesigned."
const SUPPORT = "Personalised, 3D-printed adaptive tools for everyday Indian household objects.";
const EYEBROW = "Assistive technology · Design & prototype concepts";

type FontSpec = { name: string; data: ArrayBuffer; weight: 400 | 500 | 600 | 700 | 800; style: "normal" };

/**
 * Fetch a subset TTF from Google Fonts. Without a modern browser user agent,
 * the CSS API serves TrueType, which Satori can read. Any failure returns
 * null so the image still renders with the default font.
 */
async function loadGoogleFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url, { signal: AbortSignal.timeout(8000) })).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!src) return null;
    const res = await fetch(src[1], { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}

async function loadFonts(): Promise<FontSpec[]> {
  const displayText = `SAHAJKIT${HEADLINE}`;
  // The eyebrow is rendered uppercase, so subset both cases of its glyphs.
  const bodyText = `${SUPPORT}${EYEBROW}${EYEBROW.toUpperCase()}`;
  const [m800, m700, dm400, dm500] = await Promise.all([
    loadGoogleFont("Manrope", 800, displayText),
    loadGoogleFont("Manrope", 700, displayText),
    loadGoogleFont("DM Sans", 400, bodyText),
    loadGoogleFont("DM Sans", 500, bodyText),
  ]);
  const fonts: FontSpec[] = [];
  if (m800) fonts.push({ name: "Manrope", data: m800, weight: 800, style: "normal" });
  if (m700) fonts.push({ name: "Manrope", data: m700, weight: 700, style: "normal" });
  if (dm400) fonts.push({ name: "DM Sans", data: dm400, weight: 400, style: "normal" });
  if (dm500) fonts.push({ name: "DM Sans", data: dm500, weight: 500, style: "normal" });
  return fonts;
}

/** Same geometry as components/brand/Logo.tsx `LogoMark` (dark tone). */
function Mark({ size: s }: { size: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 40 40">
      <line x1="8.5" y1="33.5" x2="31.5" y2="6.5" stroke={C.ivory} strokeWidth="2.6" strokeLinecap="round" />
      <rect x="13.5" y="10.5" width="13" height="19" rx="6.5" transform="rotate(40 20 20)" fill={C.terracotta} />
      <g transform="rotate(40 20 20)" stroke={C.ivory} strokeWidth="1.4" strokeLinecap="round" opacity="0.9">
        <line x1="16.5" y1="16.5" x2="23.5" y2="16.5" />
        <line x1="16.5" y1="20" x2="23.5" y2="20" />
        <line x1="16.5" y1="23.5" x2="23.5" y2="23.5" />
      </g>
      <circle cx="32" cy="31" r="3" fill={C.marigold} />
    </svg>
  );
}

/** Decorative concentric arcs and a marigold sun, anchored bottom-right. */
function Sun() {
  const cx = 1085;
  const cy = 625;
  const rings = [128, 185, 245, 310, 380];
  return (
    <svg
      width="1200"
      height="630"
      viewBox="0 0 1200 630"
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <defs>
        <radialGradient id="glow" cx={cx} cy={cy} r="420" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={C.marigold} stopOpacity="0.22" />
          <stop offset="0.55" stopColor={C.marigold} stopOpacity="0.06" />
          <stop offset="1" stopColor={C.marigold} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r="420" fill="url(#glow)" />
      {rings.map((r, i) => (
        <circle
          key={r}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={i % 2 === 0 ? C.sage : C.marigold}
          strokeOpacity={0.24 - i * 0.035}
          strokeWidth={i === 0 ? 2 : 1.5}
          strokeDasharray={i === 2 ? "2 9" : undefined}
          strokeLinecap="round"
        />
      ))}
      {/* terracotta accent arc on one ring */}
      <path
        d={`M ${cx - 245 * Math.cos(0.05)} ${cy - 245 * Math.sin(0.05)} A 245 245 0 0 1 ${cx - 245 * Math.cos(0.55)} ${cy - 245 * Math.sin(0.55)}`}
        fill="none"
        stroke={C.terracotta}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx={cx} cy={cy} r="86" fill={C.marigold} />
      <circle cx={cx} cy={cy} r="86" fill="none" stroke={C.cream} strokeOpacity="0.5" strokeWidth="1.5" />
      {/* small orbiting dots */}
      <circle cx={cx - 310 * Math.cos(1.3)} cy={cy - 310 * Math.sin(1.3)} r="6" fill={C.marigold} />
      <circle cx={cx - 185 * Math.cos(0.75)} cy={cy - 185 * Math.sin(0.75)} r="4" fill={C.ivory} opacity="0.7" />
    </svg>
  );
}

export default async function Image() {
  const fonts = await loadFonts();
  const display = fonts.some((f) => f.name === "Manrope") ? "Manrope" : "sans-serif";
  const body = fonts.some((f) => f.name === "DM Sans") ? "DM Sans" : "sans-serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: C.forest,
          backgroundImage: `linear-gradient(135deg, ${C.forest} 0%, ${C.forest} 45%, ${C.forestDeep} 100%)`,
          fontFamily: body,
          color: C.ivory,
          overflow: "hidden",
        }}
      >
        {/* dotted grid */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage: `radial-gradient(circle at 1.5px 1.5px, rgba(248,246,239,0.16) 1.5px, transparent 0)`,
            backgroundSize: "28px 28px",
          }}
        />
        <Sun />

        {/* content */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "60px 80px 64px",
          }}
        >
          {/* brand row */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <Mark size={68} />
            <div
              style={{
                display: "flex",
                marginLeft: 18,
                fontFamily: display,
                fontSize: 34,
                letterSpacing: "0.15em",
                lineHeight: 1,
              }}
            >
              <span style={{ fontWeight: 800, color: C.ivory }}>SAHAJ</span>
              <span style={{ fontWeight: 700, color: C.marigold, marginLeft: 14 }}>KIT</span>
            </div>
          </div>

          {/* headline block */}
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 26 }}>
              <div style={{ width: 36, height: 3, borderRadius: 2, backgroundColor: C.terracotta, marginRight: 14 }} />
              <div
                style={{
                  fontSize: 19,
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: C.sage,
                  opacity: 0.85,
                }}
              >
                {EYEBROW}
              </div>
            </div>
            <div
              style={{
                fontFamily: display,
                fontWeight: 800,
                fontSize: 70,
                lineHeight: 1.08,
                display: "flex",
                flexDirection: "column",
                letterSpacing: "-0.025em",
                color: C.ivory,
              }}
            >
              <span>Everyday independence,</span>
              <span>thoughtfully redesigned.</span>
            </div>
            <div
              style={{
                marginTop: 26,
                fontSize: 26,
                lineHeight: 1.4,
                color: C.sage,
                opacity: 0.9,
                maxWidth: 640,
              }}
            >
              {SUPPORT}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
