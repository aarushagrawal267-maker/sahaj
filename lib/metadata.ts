import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Builds consistent per-page metadata (title, description, canonical URL,
 * Open Graph and Twitter cards). The OG image comes from app/opengraph-image.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  /** Page title without the brand suffix. Omit for the homepage. */
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} — ${site.name}` : `${site.name} — ${site.tagline}`;
  return {
    title: title ? title : { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
