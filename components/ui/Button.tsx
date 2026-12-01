import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 rounded-full font-display font-semibold tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-soft)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 whitespace-normal text-center leading-tight sm:whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest text-ivory shadow-[0_1px_0_rgb(255_255_255/0.08)_inset,0_10px_24px_-12px_rgb(23_61_50/0.6)] hover:bg-forest-soft hover:shadow-[0_1px_0_rgb(255_255_255/0.08)_inset,0_16px_32px_-14px_rgb(23_61_50/0.7)]",
  secondary:
    "bg-transparent text-forest ring-1 ring-inset ring-forest/25 hover:ring-forest/60 hover:bg-forest/[0.04]",
  ghost: "bg-transparent text-forest px-0! hover:text-terracotta-ink",
  light: "bg-marigold text-forest-deep hover:bg-[#f0c977] shadow-[0_10px_24px_-12px_rgb(0_0_0/0.5)]",
  "outline-light": "bg-transparent text-ivory ring-1 ring-inset ring-ivory/30 hover:ring-ivory/70 hover:bg-ivory/[0.06]",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 py-2 text-[0.9375rem]",
  lg: "min-h-13 px-7 py-3 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  /** Show a trailing arrow that nudges on hover. */
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

function Arrow({ external }: { external?: boolean }) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <Icon
      aria-hidden="true"
      className={cn(
        "size-[1.05em] shrink-0 transition-transform duration-300 ease-[var(--ease-out-soft)]",
        external ? "group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" : "group-hover/btn:translate-x-1",
      )}
    />
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  external = false,
  children,
  className,
  ...rest
}: CommonProps & { href: string; external?: boolean } & Omit<ComponentProps<typeof Link>, "href" | "className">) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
        {arrow && <Arrow external />}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  arrow = false,
  children,
  className,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
