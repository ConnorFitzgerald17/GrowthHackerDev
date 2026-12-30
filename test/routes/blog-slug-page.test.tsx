/** @vitest-environment jsdom */

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const notFoundMock = vi.fn(() => {
  throw new Error("NOT_FOUND");
});

vi.mock("next/navigation", () => ({
  notFound: notFoundMock,
}));

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...props} alt={props.alt ?? ""} />
  ),
}));

vi.mock("@/lib/autoblogwriter", () => ({
  getPostBySlug: vi.fn(),
  getPostMetadata: vi.fn(),
}));

const { getPostBySlug } = await import("@/lib/autoblogwriter");
const { default: BlogPostPage } = await import("@/app/blog/[slug]/page");

describe("/blog/[slug] page", () => {
  afterEach(cleanup);

  it("keeps FAQ answers and related links available on short posts", async () => {
    vi.mocked(getPostBySlug).mockResolvedValueOnce({
      slug: "valid-post",
      title: "Valid Post",
      excerpt: "Post excerpt",
      publishDate: "2026-03-01T00:00:00.000Z",
      readingTime: 7,
      tags: ["AI"],
      author: { name: "GrowthHackerDev" },
      html: "<p>Hello</p>",
      metadata: {},
      faq: [{ question: "Where do I start?", answer: "Run a baseline test." }],
      relatedPosts: [{
        slug: "baseline",
        title: "Measure your baseline",
        excerpt: "Compare results.",
        publishDate: "2026-02-20T00:00:00Z",
        readingTime: 3,
        tags: [],
      }],
    });

    render(await BlogPostPage({ params: Promise.resolve({ slug: "valid-post" }) }));
    expect(
      screen.getByRole("heading", { level: 1, name: "Valid Post" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "On this page" })).toBeNull();
    const question = screen.getByText("Where do I start?", { selector: "summary" });
    expect(question.closest("details")).toHaveTextContent("Run a baseline test.");
    expect(screen.getByRole("link", { name: "Measure your baseline" })).toHaveAttribute(
      "href", "/blog/baseline",
    );
    expect(screen.getByRole("link", { name: "Join the waitlist" })).toBeInTheDocument();
  });

  it("links to article sections and renders a single title and both dates", async () => {
    vi.mocked(getPostBySlug).mockResolvedValueOnce({
      slug: "guide",
      title: "Guide",
      excerpt: "Post excerpt",
      publishDate: "2026-03-01T12:00:00Z",
      readingTime: 7,
      tags: [],
      html: [
        "<h1>Guide</h1>",
        "<h2>Setup &amp; <code>tools</code></h2>",
        "<pre><code>&lt;h2&gt;Sample&lt;/h2&gt;</code></pre>",
        "<h4>Notes</h4>",
        "<h2>Setup &amp; tools</h2>",
        "<table><tbody><tr><td>One</td></tr></tbody></table>",
      ].join("\n"),
      updatedDate: "2026-03-04T12:00:00Z",
      metadata: {},
    });

    const { container } = render(await BlogPostPage({ params: Promise.resolve({ slug: "guide" }) }));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 3, name: "Notes" })).toBeInTheDocument();
    const toc = screen.getByRole("navigation", { name: "On this page" });
    const links = within(toc).getAllByRole("link", { name: "Setup & tools" });
    const targets = new Set(links.map((link) => link.getAttribute("href")));
    expect(targets.size).toBe(2);
    for (const target of targets) {
      expect(container.querySelector(`h2${target}`)).toHaveTextContent("Setup & tools");
    }
    expect(container.querySelector("pre")).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("table")).toHaveAttribute("tabindex", "0");
    expect(Array.from(container.querySelectorAll("time"), (time) => time.dateTime)).toEqual([
      "2026-03-01T12:00:00Z",
      "2026-03-04T12:00:00Z",
    ]);
  });

  it("links the topic hub and sources, and describes the post in its own schema", async () => {
    vi.mocked(getPostBySlug).mockResolvedValueOnce({
      slug: "pseo",
      title: "Programmatic SEO </script> guide",
      excerpt: "Post excerpt",
      publishDate: "2026-03-01T12:00:00Z",
      updatedDate: "2026-03-04T12:00:00Z",
      readingTime: 7,
      tags: ["Programmatic SEO", "Misc"],
      author: { name: "GrowthHackerDev" },
      html: [
        '<p><a href="https://example.com/a?x=1&amp;amp;y=2" target="_blank" rel="noreferrer">Study</a></p>',
        '<p><a href="https://autoblogwriter.app/x" target="_blank" rel="noreferrer">Tool</a></p>',
      ].join(""),
      metadata: {},
    });

    const { container } = render(await BlogPostPage({ params: Promise.resolve({ slug: "pseo" }) }));
    const trail = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(trail).getByRole("link", { name: "Programmatic SEO" })).toHaveAttribute(
      "href", "/topics/programmatic-seo",
    );
    expect(screen.getAllByRole("link", { name: "Study" })[1]).toHaveAttribute(
      "href", "https://example.com/a?x=1&y=2",
    );
    expect(screen.getByRole("link", { name: "Tool" })).toHaveAttribute("rel", "sponsored noopener");

    const script = container.querySelector('script[type="application/ld+json"]')!.textContent!;
    expect(script).not.toContain("</script>");
    const graph = JSON.parse(script)["@graph"];
    expect(graph.map((node: { "@type": string }) => node["@type"])).toEqual([
      "BlogPosting", "BreadcrumbList",
    ]);
    expect(graph[0]).toMatchObject({
      datePublished: "2026-03-01T12:00:00Z",
      dateModified: "2026-03-04T12:00:00Z",
      articleSection: "Programmatic SEO",
      citation: ["https://example.com/a?x=1&y=2"],
      author: { "@type": "Organization", name: "GrowthHackerDev Team", url: expect.stringMatching(/\/about$/) },
      publisher: { "@id": expect.stringContaining("#organization") },
    });
    expect(graph[1].itemListElement).toHaveLength(4);
  });

  it("copies only the code and leaves it readable if clipboard access fails", async () => {
    const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error("Denied"));
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    try {
      vi.mocked(getPostBySlug).mockResolvedValueOnce({
        slug: "snippet",
        title: "Snippet",
        excerpt: "",
        publishDate: "2026-03-01T12:00:00Z",
        readingTime: 2,
        tags: [],
        html: '<pre><code class="language-js">if (x &lt; 2) run()</code></pre>',
      });

      render(await BlogPostPage({ params: Promise.resolve({ slug: "snippet" }) }));
      expect(screen.getByText("js")).toBeInTheDocument();
      const button = screen.getByRole("button", { name: "Copy code" });
      fireEvent.click(button);
      expect(await screen.findByText("Copied")).toBeInTheDocument();
      expect(writeText).toHaveBeenCalledWith("if (x < 2) run()");
      fireEvent.click(button);
      expect(await screen.findByText("Copy failed")).toBeInTheDocument();
      expect(screen.getByText("if (x < 2) run()")).toBeInTheDocument();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("calls notFound for unknown slug", async () => {
    vi.mocked(getPostBySlug).mockResolvedValueOnce(null);

    await expect(
      BlogPostPage({ params: Promise.resolve({ slug: "missing" }) }),
    ).rejects.toThrow("NOT_FOUND");
  });
});
