import type { Metadata } from "next";

import { getSiteUrl } from "@/lib/env";
import { site } from "@/lib/site";

export const OG_IMAGE = {
  path: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "GrowthHackerDev: growth engineering playbooks for developers and technical founders",
} as const;

export const RSS_ALTERNATE = { "application/rss+xml": "/rss.xml" } as const;

type MetadataImage = { url: string; width?: number; height?: number; alt?: string };

type BuildMetadataOptions = {
  title: string;
  /** Use the title as written instead of adding "| GrowthHackerDev". */
  absoluteTitle?: boolean;
  description: string;
  /** Path with a leading slash, or "/" for the home page. */
  path: string;
  image?: MetadataImage;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    section?: string;
    tags?: string[];
  };
  /** Extra alternate formats of the page, keyed by MIME type. */
  alternateTypes?: Record<string, string>;
};

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) {
    return path;
  }
  return path === "/" ? getSiteUrl() : `${getSiteUrl()}${path}`;
}

/**
 * Next.js merges metadata shallowly: a page that sets `openGraph`, `twitter` or
 * `alternates` replaces the layout's whole object. This returns complete objects.
 */
export function buildMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  image,
  article,
  alternateTypes,
}: BuildMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const { path: ogPath, ...ogImage } = OG_IMAGE;
  const images = [image ?? { url: absoluteUrl(ogPath), ...ogImage }];
  const shared = {
    siteName: site.name,
    locale: site.locale,
    url,
    title,
    description,
    images,
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, types: { ...RSS_ALTERNATE, ...alternateTypes } },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime,
          section: article.section,
          tags: article.tags,
          authors: [absoluteUrl(site.author.path)],
        }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}
