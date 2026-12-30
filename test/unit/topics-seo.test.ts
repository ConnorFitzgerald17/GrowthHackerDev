import { describe, expect, it } from "vitest";

import { getExternalLinks } from "@/lib/html";
import { buildMetadata } from "@/lib/seo";
import { buildSiteGraph } from "@/lib/structured-data";
import { getPrimaryTopic, pickStarterGuides } from "@/lib/topics";

const post = (slug: string, title: string, tags: string[] = []) => ({
  slug, title, tags, excerpt: "", publishDate: "2026-03-02T00:00:00.000Z", readingTime: 5,
});

describe("topic matching", () => {
  it.each([
    ["How to Do Programmatic SEO with Next.js Step by Step", "programmatic-seo"],
    ["How to Add Meta Tags in Next.js App Router", "nextjs-seo"],
    ["Automation Workflows for an End to End AI Content Pipeline", "ai-marketing-automation"],
    ["Execution Playbooks for First 100 Users", "growth-engineering"],
    ["How to Get Cited by ChatGPT", "answer-engine-optimization"],
  ])("files %s under %s", (title, slug) => {
    expect(getPrimaryTopic({ title, tags: [] })?.slug).toBe(slug);
  });

  it("falls back to tags, then to no topic", () => {
    expect(getPrimaryTopic({ title: "Notes", tags: ["Technical SEO"] })?.slug).toBe("nextjs-seo");
    expect(getPrimaryTopic({ title: "Notes", tags: ["Misc"] })).toBeUndefined();
  });

  it("picks one starter guide per topic and skips posts already shown", () => {
    const posts = [
      post("a", "Programmatic SEO A"), post("b", "Programmatic SEO B"),
      post("c", "Programmatic SEO C"), post("d", "Growth playbook"),
    ];
    expect(pickStarterGuides(posts, [posts[0]]).map((item) => item.slug)).toEqual(["b", "d"]);
  });
});

describe("metadata and schema helpers", () => {
  it("returns complete Open Graph, Twitter and canonical data", () => {
    const metadata = buildMetadata({ title: "T", description: "D", path: "/about" });
    expect(metadata.alternates).toMatchObject({
      canonical: expect.stringMatching(/\/about$/),
      types: { "application/rss+xml": "/rss.xml" },
    });
    expect(metadata.openGraph).toMatchObject({
      siteName: "GrowthHackerDev",
      locale: "en_US",
      url: expect.stringMatching(/\/about$/),
      images: [expect.objectContaining({ width: 1200, height: 630 })],
    });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image", title: "T" });
    expect(metadata.twitter).not.toHaveProperty("site");
  });

  it("describes the organization without a person, social profile or parent company", () => {
    const graph = JSON.stringify(buildSiteGraph());
    expect(graph).toContain('"Organization"');
    expect(graph).toContain('"WebSite"');
    expect(graph).not.toMatch(/Person|sameAs|parentOrganization|"founder"|Bayline/);
  });

  it("collects each external source once and leaves out images and own links", () => {
    const html = [
      '<a href="https://example.com/a">One</a>',
      '<a href="https://example.com/a">Again</a>',
      '<a href="https://growthhackerdev.com/blog">Own</a>',
      '<a href="/blog">Relative</a>',
      '<img src="https://cdn.example.com/x.png" alt="x" />',
    ].join("");
    expect(getExternalLinks(html)).toEqual([{ url: "https://example.com/a", label: "One" }]);
  });
});
