import { cn } from "@/lib/cn";

type Key = "independence" | "dignity" | "accessibility" | "family" | "inclusion";

/** Small abstract line motifs, one per impact theme. Decorative. */
export function ImpactMotif({ name, className }: { name: Key; className?: string }) {
  const common = {
    viewBox: "0 0 120 120",
    className: cn("h-auto w-full", className),
    "aria-hidden": true as const,
    fill: "none",
  };
  switch (name) {
    case "independence":
      // An open doorway with the sun beyond it
      return (
        <svg {...common}>
          <circle cx="60" cy="52" r="15" fill="#E9BD63" />
          <path d="M30 104V48a30 30 0 0 1 60 0v56" stroke="#173D32" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 104 L54 94 V40" stroke="#173D32" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M18 104h84" stroke="#173D32" strokeWidth="3" strokeLinecap="round" />
          <path d="M66 104 L84 104" stroke="#C77B5B" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case "dignity":
      // A field of equal dots; one is distinct, none is lesser
      return (
        <svg {...common}>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const special = r === 1 && c === 2;
              return (
                <circle
                  key={`${r}${c}`}
                  cx={24 + c * 24}
                  cy={24 + r * 24}
                  r={special ? 9 : 6}
                  fill={special ? "#C77B5B" : "#173D32"}
                  opacity={special ? 1 : 0.85}
                />
              );
            }),
          )}
          <circle cx="72" cy="48" r="16" stroke="#C77B5B" strokeWidth="2" strokeDasharray="3 4" />
        </svg>
      );
    case "accessibility":
      // A stove knob given a longer lever
      return (
        <svg {...common}>
          <circle cx="60" cy="60" r="34" stroke="#173D32" strokeWidth="3" />
          <circle cx="60" cy="60" r="22" fill="#173D32" />
          <rect x="26" y="53" width="68" height="14" rx="7" fill="#C77B5B" transform="rotate(-30 60 60)" />
          <circle cx="60" cy="60" r="4" fill="#F8F6EF" />
          <path d="M98 34a44 44 0 0 1 4 18" stroke="#E9BD63" strokeWidth="3" strokeLinecap="round" />
          <path d="M97 46l5 7 5-7" stroke="#E9BD63" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "family":
      // Three generations, overlapping
      return (
        <svg {...common}>
          <circle cx="44" cy="62" r="28" fill="#DCE8DC" stroke="#173D32" strokeWidth="3" />
          <circle cx="76" cy="56" r="22" stroke="#173D32" strokeWidth="3" />
          <circle cx="70" cy="86" r="13" fill="#E9BD63" />
        </svg>
      );
    case "inclusion":
      // Many different points held by one circle
      return (
        <svg {...common}>
          <circle cx="60" cy="60" r="38" stroke="#173D32" strokeWidth="3" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
            const sizes = [7, 4.5, 6, 3.5, 8, 5, 4, 6.5];
            return (
              <circle
                key={i}
                cx={Math.round((60 + 38 * Math.cos(a)) * 100) / 100}
                cy={Math.round((60 + 38 * Math.sin(a)) * 100) / 100}
                r={sizes[i]}
                fill={i === 4 ? "#C77B5B" : i === 0 ? "#E9BD63" : "#173D32"}
              />
            );
          })}
          <circle cx="60" cy="60" r="10" fill="#C77B5B" opacity="0.25" />
        </svg>
      );
  }
}

/** Hero composition: concentric rings radiating from a single point. */
export function ImpactRings({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 480" className={cn("h-auto w-full", className)} aria-hidden="true" fill="none">
      <circle cx="240" cy="240" r="228" fill="#DCE8DC" opacity="0.55" />
      <circle cx="240" cy="240" r="228" stroke="#173D32" strokeOpacity="0.12" />
      <circle cx="240" cy="240" r="172" fill="#EFE9DB" />
      <circle cx="240" cy="240" r="172" stroke="#173D32" strokeOpacity="0.14" strokeDasharray="2 7" />
      <circle cx="240" cy="240" r="116" fill="#B9CFBB" />
      <circle cx="240" cy="240" r="62" fill="#173D32" />
      <circle cx="240" cy="240" r="22" fill="#E9BD63" />
      <circle cx="240" cy="240" r="34" stroke="#E9BD63" strokeOpacity="0.5" />
      {/* markers on each ring */}
      <circle cx="356" cy="240" r="8" fill="#C77B5B" />
      <circle cx="118.38" cy="118.38" r="7" fill="#173D32" />
      <circle cx="240" cy="468" r="7" fill="#E9BD63" stroke="#173D32" strokeOpacity="0.4" />
      <circle cx="380.29" cy="341.71" r="5" fill="#24513F" />
      <path d="M302 240 H348" stroke="#F8F6EF" strokeOpacity="0.6" strokeDasharray="3 5" />
    </svg>
  );
}
