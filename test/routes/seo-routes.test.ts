import { beforeEach, describe, expect, it, vi } from "vitest";

import type { PostDetail } from "@/types/blog";

vi.mock("@/lib/autoblogwriter", () => ({
  getAllPosts: vi.fn(),
  getPostBySlug: vi.fn(),
}));

const { getAllPosts, getPostBySlug } = await import("@/lib/autoblogwriter");
const { topics } = await import("@/content/topics");
const { default: sitemap } = await import("@/app/sitemap");
const { default: robots } = await import("@/app/robots");
const { GET: getLlms } = await import("@/app/llms.txt/route");
const { GET: getRss } = await import("@/app/rss.xml/route");
const { GET: getMarkdown } = await import("@/app/blog/[slug]/md/route");

const post: PostDetail = {
  slug: "hello-world",
  title: "Programmatic SEO [guide]",
  excerpt: "What to build.",
  publishDate: "2026-03-01T00:00:00.000Z",
  updatedDate: "2026-04-01T00:00:00.000Z",
  readingTime: 3,
  tags: [],
  html: "<p>Full article</p>",
  markdown: "# Programmatic SEO [guide]\n\nFull article",
  faq: [{ question: "Why?", answer: "Because." }],
};

describe("SEO routes", () => {
  beforeEach(() => {
    vi.mocked(getAllPosts).mockReset().mockResolvedValue([post]);
    vi.mocked(getPostBySlug).mockReset().mockResolvedValue(post);
  });

  it("sitemap lists static pages, hubs and posts with their update date", async () => {
    const entries = await sitemap();
    const paths = entries.map((entry) => new URL(entry.url).pathname);

    expect(paths).toEqual(
      expect.arrayContaining([
        "/", "/blog", "/about", "/glossary", "/newsletter",
        ...topics.map((topic) => `/topics/${topic.slug}`),
      ]),
    );
    expect(entries.at(-1)).toMatchObject({
      url: expect.stringContaining("/blog/hello-world"),
      lastModified: "2026-04-01T00:00:00.000Z",
    });
  });

  it("sitemap keeps the static pages when no posts load", async () => {
    vi.mocked(getAllPosts).mockResolvedValue([]);
    expect((await sitemap()).length).toBe(5 + topics.length);
  });

  it("robots allows AI crawlers, blocks the API and names the sitemap", () => {
    const { rules, sitemap: sitemapUrl } = robots();
    expect(sitemapUrl).toMatch(/\/sitemap\.xml$/);
    expect(rules).toEqual([
      { userAgent: "*", allow: "/", disallow: "/api/" },
      {
        userAgent: expect.arrayContaining(["OAI-SearchBot", "PerplexityBot", "ClaudeBot"]),
        allow: "/",
        disallow: "/api/",
      },
    ]);
  });

  it("llms.txt links hubs and guides, with and without posts", async () => {
    const text = await (await getLlms()).text();
    expect(text).toMatch(/^# GrowthHackerDev\n\n> /);
    expect(text).toContain("/topics/programmatic-seo)");
    expect(text).toContain("[Programmatic SEO \\[guide\\]](");
    expect(text).toContain("/blog/hello-world/md)");

    vi.mocked(getAllPosts).mockResolvedValue([]);
    const empty = await (await getLlms()).text();
    expect(empty).not.toContain("## All guides");
    expect(empty).toContain("## About");
  });

  it("rss carries the full article and an author", async () => {
    const xml = await (await getRss()).text();
    expect(xml).toContain("<content:encoded><![CDATA[<p>Full article</p>]]></content:encoded>");
    expect(xml).toContain("<dc:creator><![CDATA[GrowthHackerDev Team]]></dc:creator>");
  });

  it("serves posts as Markdown with one title and a canonical header", async () => {
    const context = { params: Promise.resolve({ slug: "hello-world" }) };
    const response = await getMarkdown(new Request("http://localhost/"), context);
    const text = await response.text();
    expect(response.headers.get("Content-Type")).toContain("text/markdown");
    expect(response.headers.get("Link")).toMatch(/\/blog\/hello-world>; rel="canonical"$/);
    expect(text.match(/^# /gm)).toHaveLength(1);
    expect(text).toContain("### Why?");

    vi.mocked(getPostBySlug).mockResolvedValue(null);
    expect((await getMarkdown(new Request("http://localhost/"), context)).status).toBe(404);
  });
});
