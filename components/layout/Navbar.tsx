"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { primaryNav, pilotCta } from "@/lib/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock scroll, trap focus and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    const focusables = () =>
      Array.from(dialog?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    const first = focusables()[0];
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "Tab") {
        const items = focusables();
        if (!items.length) return;
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const button = menuButtonRef.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
        solid && !open
          ? "bg-ivory/90 shadow-[0_1px_0_rgb(23_61_50/0.08),0_12px_32px_-24px_rgb(23_61_50/0.35)] backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link
          href="/"
          aria-label={`${site.name} — home`}
          onClick={() => setOpen(false)}
          className="relative z-[60] rounded-lg"
        >
          <Logo tone={open ? "dark" : "light"} />
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              const highlighted = hovered ? hovered === item.href : active;
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={() => setHovered(item.href)}
                    onFocus={() => setHovered(item.href)}
                    onBlur={() => setHovered(null)}
                    className={cn(
                      "relative z-10 block rounded-full px-3.5 py-2 text-[0.9375rem] font-medium transition-colors duration-200",
                      active ? "text-forest" : "text-ink-muted hover:text-forest",
                    )}
                  >
                    {item.label}
                  </Link>
                  {highlighted && (
                    <motion.span
                      layoutId="nav-indicator"
                      aria-hidden="true"
                      className={cn("absolute inset-0 rounded-full", active && !hovered ? "bg-sage" : "bg-sage/70")}
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative z-[60] flex items-center gap-2">
          <Link
            href={pilotCta.href}
            className={cn(
              "group hidden h-11 items-center gap-2 rounded-full px-5 font-display text-[0.9375rem] font-semibold transition-colors duration-300 sm:inline-flex",
              open ? "bg-marigold text-forest-deep" : "bg-forest text-ivory hover:bg-forest-soft",
            )}
          >
            {pilotCta.label}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full transition-colors xl:hidden",
              open ? "bg-ivory/10 text-ivory hover:bg-ivory/20" : "bg-forest/[0.06] text-forest hover:bg-forest/[0.12]",
            )}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Scroll progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className={cn(
          "absolute inset-x-0 bottom-0 h-[2px] origin-left bg-terracotta transition-opacity duration-300",
          scrolled && !open ? "opacity-100" : "opacity-0",
        )}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            data-tone="dark"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-forest text-ivory xl:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 2.75rem) 2.25rem)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 2.75rem) 2.25rem)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 2.75rem) 2.25rem)" }}
            transition={{ duration: reduce ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div aria-hidden="true" className="blueprint-dark pointer-events-none absolute inset-0 opacity-60" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 bottom-[-6rem] size-[22rem] rounded-full bg-forest-soft/60"
            />
            <div className="container-page relative flex flex-1 flex-col pt-28 pb-10">
              <nav aria-label="Mobile">
                <ul className="flex flex-col">
                  {primaryNav.map((item, i) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={reduce ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: reduce ? 0 : 0.12 + i * 0.045, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="border-b border-ivory/10"
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className="group flex items-center justify-between py-4 font-display text-[1.75rem] font-semibold tracking-tight sm:text-4xl"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="font-sans text-xs font-medium text-ivory/60 tabular-nums">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className={active ? "text-marigold" : "text-ivory"}>{item.label}</span>
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className="size-5 text-ivory/50 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-marigold"
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.5, duration: 0.5 }}
                className="mt-auto flex flex-col gap-6 pt-10"
              >
                <Link
                  href={pilotCta.href}
                  onClick={() => setOpen(false)}
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-marigold px-7 font-display font-semibold text-forest-deep sm:hidden"
                >
                  {pilotCta.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <p className="max-w-sm text-sm text-ivory/70">{site.tagline}</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
