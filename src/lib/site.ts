/**
 * Every brand, author and credit value the site prints or puts in structured data.
 *
 * Owner decisions, 2026-12-30: team byline (no named person), no X account, and a
 * design credit in the footer only. GrowthHackerDev is the publisher.
 */
export type SiteConfig = {
  name: string;
  description: string;
  metaDescription: string;
  language: string;
  locale: string;
  logo: { path: string; width: number; height: number };
  /** Date the hand-written pages last changed. Used as their sitemap lastmod. */
  contentUpdated: string;
  /** Byline on every article. An organization in schema, not a person. */
  author: { name: string; path: string };
  /** Footer credit. Not a publisher, parent organization or author. */
  designCredit: { name: string; url: string };
  /** Real organization profile URLs, for sameAs. Left out of the schema while empty. */
  profiles: string[];
  /** Shown on the About page and in schema once set. */
  contactEmail: string | null;
};

export const site: SiteConfig = {
  name: "GrowthHackerDev",
  description:
    "GrowthHackerDev is a blog about growth engineering for developers and technical founders, covering programmatic SEO, AI marketing automation, technical SEO for Next.js and answer engine optimization.",
  metaDescription:
    "Growth engineering playbooks for developers and technical founders: programmatic SEO in Next.js, AI marketing automation, and answer engine optimization.",
  language: "en",
  locale: "en_US",
  logo: { path: "/logo2.png", width: 128, height: 128 },
  contentUpdated: "2026-12-30",
  author: { name: "GrowthHackerDev Team", path: "/about" },
  designCredit: { name: "Bayline Digital", url: "https://baylinedigital.com" },
  profiles: [],
  contactEmail: null,
};
