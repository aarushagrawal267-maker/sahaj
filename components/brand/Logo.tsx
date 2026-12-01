import { cn } from "@/lib/cn";

/**
 * Sahaj Kit symbol: a thin everyday handle (the line) wrapped by a thick,
 * soft adaptive grip (the capsule) — the core idea of the product in one mark.
 */
export function LogoMark({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const handle = tone === "dark" ? "#F8F6EF" : "#173D32";
  return (
    <svg viewBox="0 0 40 40" className={cn("shrink-0", className)} aria-hidden="true" focusable="false">
      <line x1="8.5" y1="33.5" x2="31.5" y2="6.5" stroke={handle} strokeWidth="2.6" strokeLinecap="round" />
      <rect x="13.5" y="10.5" width="13" height="19" rx="6.5" transform="rotate(40 20 20)" fill="#C77B5B" />
      <g transform="rotate(40 20 20)" stroke={tone === "dark" ? "#0F2A22" : "#F8F6EF"} strokeWidth="1.4" strokeLinecap="round" opacity="0.9">
        <line x1="16.5" y1="16.5" x2="23.5" y2="16.5" />
        <line x1="16.5" y1="20" x2="23.5" y2="20" />
        <line x1="16.5" y1="23.5" x2="23.5" y2="23.5" />
      </g>
      <circle cx="32" cy="31" r="3" fill="#E9BD63" />
    </svg>
  );
}

export function Logo({
  className,
  tone = "light",
  showWordmark = true,
}: {
  className?: string;
  tone?: "light" | "dark";
  showWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-9" tone={tone} />
      {showWordmark && (
        <span
          className={cn(
            "font-display text-[1.0625rem] leading-none tracking-[0.14em]",
            tone === "dark" ? "text-ivory" : "text-forest",
          )}
        >
          <span className="font-extrabold">SAHAJ</span>
          <span className={cn("ml-1.5 font-medium", tone === "dark" ? "text-marigold" : "text-terracotta-ink")}>KIT</span>
        </span>
      )}
    </span>
  );
}
