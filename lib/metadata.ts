import type { Metadata } from "next";
import { site } from "@/lib/site";

/** The generated default share image (app/opengraph-image.tsx). */
export const shareImage = {
  url: `${site.url}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.tagline} Personalised, 3D-printed adaptive tools for everyday Indian household objects.`,
  type: "image/png",
};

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
  // A page-level `openGraph` object replaces the root one entirely (shallow merge),
  // so the shared share-image must be restated here or inner pages lose it.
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
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage],
    },
  };
}
