"use client";

/** Renders the current year in the browser, so the static footer never goes stale. */
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
