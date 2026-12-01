import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** Heading level – defaults to h2. Use h1 only once per page. */
  as?: "h1" | "h2" | "h3";
  size?: "lg" | "xl" | "2xl";
  className?: string;
  /** Optional element shown to the right of the heading on large screens (left-aligned only). */
  aside?: ReactNode;
};

const sizeMap = {
  lg: "text-display-lg",
  xl: "text-display-xl",
  "2xl": "text-display-2xl",
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  size = "lg",
  className,
  aside,
}: Props) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "flex flex-col gap-8",
        aside && align === "left" && "lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <Reveal className={cn("flex max-w-3xl flex-col gap-5", align === "center" && "mx-auto items-center text-center")}>
        {eyebrow && (
          <p className={cn("eyebrow inline-flex items-center gap-2.5", dark ? "text-marigold" : "text-terracotta-ink")}>
            <span aria-hidden="true" className={cn("h-px w-6", dark ? "bg-marigold/60" : "bg-terracotta/70")} />
            {eyebrow}
          </p>
        )}
        <Tag className={cn("font-display font-bold", sizeMap[size], dark ? "text-ivory" : "text-forest")}>{title}</Tag>
        {intro && (
          <div
            className={cn(
              "max-w-2xl text-lead",
              dark ? "text-ivory/75" : "text-ink-muted",
              align === "center" && "mx-auto",
            )}
          >
            {intro}
          </div>
        )}
      </Reveal>
      {aside && <Reveal delay={0.1}>{aside}</Reveal>}
    </div>
  );
}
