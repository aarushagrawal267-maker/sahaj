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

/** Secondary destinations that are not in the primary bar but deserve a place in the menu. */
const menuSecondary = [
  { label: "Partnerships", href: "/partnerships" },
  { label: "Safety & Transparency", href: "/safety" },
];

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const EASE = [0.22, 1, 0.36, 1] as const;

type Origin = { x: number; y: number; r: number };

export function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [origin, setOrigin] = useState<Origin>({ x: 0, y: 0, r: 2000 });
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  function toggle() {
    if (!open) {
      // Grow the menu out of the button itself, wherever it sits at this width.
      const rect = menuButtonRef.current?.getBoundingClientRect();
      if (rect) {
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        setOrigin({ x, y, r: Math.hypot(Math.max(x, window.innerWidth - x), window.innerHeight - y) + 40 });
      }
    }
    setOpen((v) => !v);
  }

  // While open: lock scroll, make the page behind inert, trap focus, support Escape,
  // and close automatically if the window grows to the desktop layout.
  useEffect(() => {
    if (!open) return;
    const modal = panelRef.current;
    const button = menuButtonRef.current;

    // Lock scroll, compensating for a classic scrollbar so nothing shifts sideways.
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) {
      document.body.style.paddingRight = `${scrollbar}px`;
      root.style.setProperty("--scrollbar-compensation", `${scrollbar}px`);
    }

    const background = Array.from(document.body.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== modal && el.tagName !== "SCRIPT" && !el.inert,
    );
    background.forEach((el) => (el.inert = true));

    const focusables = () =>
      Array.from(modal?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
        (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden",
      );
    modal?.querySelector<HTMLElement>("nav a[href]")?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement as HTMLElement | null;
      if (!current || !modal?.contains(current)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && current === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    const desktop = window.matchMedia("(min-width: 80rem)");
    const onDesktop = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", onDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      root.style.removeProperty("--scrollbar-compensation");
      background.forEach((el) => (el.inert = false));
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  const clipFrom = `circle(0px at ${origin.x}px ${origin.y}px)`;
  const clipTo = `circle(${origin.r}px at ${origin.x}px ${origin.y}px)`;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 pr-[var(--scrollbar-compensation,0px)] transition-[background-color,box-shadow] duration-500",
          scrolled
            ? "bg-ivory/90 shadow-[0_1px_0_rgb(23_61_50/0.08),0_12px_32px_-24px_rgb(23_61_50/0.35)] backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <Link href="/" aria-label={`${site.name} — home`} className="flex items-center rounded-lg">
            <Logo />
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
                        "relative z-10 flex h-10 items-center rounded-full px-3.5 text-[0.9375rem] font-medium transition-colors duration-200",
                        active ? "text-forest" : "text-ink-muted hover:text-forest",
                      )}
                    >
                      {item.label}
                    </Link>
                    {highlighted && (
                      <motion.span
                        layoutId="nav-indicator"
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-0 rounded-full",
                          active && !hovered ? "bg-sage ring-1 ring-inset ring-sage-deep/60" : "bg-forest/[0.06]",
                        )}
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={pilotCta.href}
              className="group hidden h-11 items-center gap-2 rounded-full bg-forest px-5 font-display text-[0.9375rem] font-semibold text-ivory shadow-[0_10px_24px_-14px_rgb(23_61_50/0.7)] transition-colors duration-300 hover:bg-forest-soft active:scale-[0.98] sm:inline-flex"
            >
              {pilotCta.label}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={toggle}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="inline-flex size-11 items-center justify-center rounded-full bg-forest/[0.06] text-forest ring-1 ring-forest/10 transition-colors duration-300 ring-inset hover:bg-forest/[0.12] xl:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Reading progress */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className={cn(
            "absolute inset-x-0 bottom-0 h-[2px] origin-left bg-terracotta transition-opacity duration-300",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            data-tone="dark"
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-forest pr-[var(--scrollbar-compensation,0px)] text-ivory xl:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: clipFrom }}
            animate={reduce ? { opacity: 1 } : { clipPath: clipTo }}
            exit={reduce ? { opacity: 0 } : { clipPath: clipFrom }}
            transition={{ duration: reduce ? 0.15 : 0.6, ease: EASE }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="blueprint-dark absolute inset-0 opacity-60" />
              <div className="absolute -right-28 -bottom-28 size-[24rem] rounded-full bg-forest-soft/60 md:size-[34rem]" />
              <div className="absolute -right-10 -bottom-10 size-[14rem] rounded-full border border-ivory/10 md:size-[22rem]" />
            </div>

            {/* The menu's own bar mirrors the site header exactly, so the logo and button never move. */}
            <div className="container-page relative flex h-[4.5rem] shrink-0 items-center justify-between gap-6 lg:h-20">
              <Link href="/" aria-label={`${site.name} — home`} onClick={() => setOpen(false)} className="flex items-center rounded-lg">
                <Logo tone="dark" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex size-11 items-center justify-center rounded-full bg-ivory/10 text-ivory ring-1 ring-ivory/15 transition-colors ring-inset hover:bg-ivory/20"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="container-page relative flex flex-1 flex-col gap-10 pt-6 pb-8 sm:pt-10 md:pb-12 lg:grid lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-14">
              <nav aria-label="Site" className="lg:col-span-7 lg:self-start">
                <ul className="flex flex-col border-t border-ivory/10">
                  {primaryNav.map((item, i) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={reduce ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: reduce ? 0 : 0.14 + i * 0.04, duration: 0.5, ease: EASE }}
                        className="border-b border-ivory/10"
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className="group flex items-center justify-between gap-4 py-3 font-display text-[1.625rem] leading-tight font-semibold tracking-tight sm:py-4 sm:text-[2.25rem]"
                        >
                          <span className="flex items-baseline gap-4">
                            <span
                              aria-hidden="true"
                              className={cn(
                                "w-5 font-sans text-xs font-medium tabular-nums",
                                active ? "text-marigold" : "text-ivory/60",
                              )}
                            >
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span
                              className={cn(
                                "transition-colors duration-200",
                                active ? "text-marigold" : "text-ivory group-hover:text-marigold",
                              )}
                            >
                              {item.label}
                            </span>
                          </span>
                          {active ? (
                            <span aria-hidden="true" className="shrink-0 rounded-full bg-marigold/15 px-2.5 py-1 font-sans text-[0.6875rem] font-semibold tracking-[0.08em] text-marigold uppercase">
                              You are here
                            </span>
                          ) : (
                            <ArrowRight
                              aria-hidden="true"
                              className="size-5 shrink-0 text-ivory/50 transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-marigold"
                            />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.42, duration: 0.5, ease: EASE }}
                className="mt-auto flex flex-col gap-6 lg:col-span-5 lg:mt-0"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8 md:rounded-[var(--radius-card)] md:bg-ivory/[0.06] md:p-8 md:ring-1 md:ring-ivory/10 lg:flex-col lg:items-stretch lg:justify-start lg:gap-5">
                  <div className="hidden max-w-md flex-col gap-3 md:flex">
                    <p className="eyebrow inline-flex items-center gap-2.5 text-marigold">
                      <span aria-hidden="true" className="h-px w-6 bg-marigold/60" />
                      Pilot programme
                    </p>
                    <p className="text-[0.9375rem] leading-relaxed text-ivory/75">
                      Register interest in our first small pilot. We explain exactly what is involved and ask for
                      consent before anything begins.
                    </p>
                  </div>
                  <Link
                    href={pilotCta.href}
                    onClick={() => setOpen(false)}
                    className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-marigold px-7 shrink-0 font-display font-semibold text-forest-deep transition-colors hover:bg-[#f0c977] active:scale-[0.98] md:w-fit"
                  >
                    {pilotCta.label}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 lg:flex-col lg:items-start">
                  <ul className="flex flex-wrap gap-x-5">
                    {menuSecondary.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={isActive(pathname, item.href) ? "page" : undefined}
                          className="inline-flex h-11 items-center text-[0.9375rem] font-medium text-ivory/85 transition-colors hover:text-marigold aria-[current=page]:text-marigold"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-ivory/70">
                    <span lang="hi">सहज</span> (Sahaj) means “easy” or “effortless”.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
