import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/brand/Logo";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pt-40 pb-28">
      <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div className="container-page flex flex-col items-center gap-6 text-center">
        <LogoMark className="size-16" />
        <p className="eyebrow text-terracotta-ink">Page not found</p>
        <h1 className="max-w-3xl font-display text-display-xl font-extrabold text-forest">
          This page isn’t here — but everything else is within easy reach.
        </h1>
        <p className="max-w-xl text-lead text-ink-muted">
          The link may be out of date, or the page may have moved. Here are a few good places to continue.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/products" variant="secondary">
            Explore our products
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
