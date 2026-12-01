/**
 * Site-wide configuration for Sahaj Kit.
 *
 * Values read from environment variables can be set in `.env.local`
 * (see `.env.example`) or in your hosting provider's dashboard.
 */

/**
 * Optional path prefix when the site is served from a sub-path
 * (e.g. GitHub Pages project sites: "/sahaj"). Empty for normal hosting.
 */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export const site = {
  name: "Sahaj Kit",
  legalName: "Sahaj Kit",
  tagline: "Everyday independence, thoughtfully redesigned.",
  supportingTagline: "Small innovations. Greater independence.",
  description:
    "Sahaj Kit is designing affordable, personalised, 3D-printed assistive tools — currently at concept and prototype stage — to help elderly people and people with limited hand strength use everyday Indian household objects more independently.",
  meaning: "Sahaj (सहज) means “easy” or “effortless” in Hindi.",
  mission:
    "To make everyday life easier, safer and more independent for people who struggle with ordinary household activities because of arthritis, stroke-related limitations, reduced grip strength or age-related changes.",
  vision:
    "A world where physical limitations do not unnecessarily prevent people from performing everyday activities independently.",
  philosophy:
    "Independence should not be a luxury. Everyday objects should work for everyone.",
  /** Canonical URL used for metadata, sitemap and structured data. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sahajkit.example").replace(/\/$/, ""),
  locale: "en_IN",
  /**
   * Optional public contact email. When set, it is shown as a fallback on the
   * contact page and in the footer. Leave unset until a real inbox exists.
   */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  /**
   * Optional real photograph for the homepage hero. Until a genuine pilot
   * photograph exists (with the participant's consent), the hero uses an
   * illustration so that no unbuilt product is shown "in use" in a photo.
   *
   * Example: { src: "/images/hero.jpg", alt: "…" }  (place the file in /public/images)
   */
  heroPhoto: null as null | { src: string; alt: string },
} as const;

export type Site = typeof site;
