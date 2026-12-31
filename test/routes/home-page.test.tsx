/** @vitest-environment jsdom */

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/autoblogwriter", () => ({
  getAllPosts: vi.fn(),
}));

const { getAllPosts } = await import("@/lib/autoblogwriter");
const { topics } = await import("@/content/topics");
const { default: HomePage } = await import("@/app/page");

describe("/ page", () => {
  afterEach(cleanup);

  it("keeps the blog and topics accessible without any post data", async () => {
    vi.mocked(getAllPosts).mockResolvedValueOnce([]);

    render(await HomePage());

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "Growth engineering playbooks for developers and technical founders",
    );
    for (const topic of topics) {
      expect(
        screen.getAllByRole("link").some((link) => link.getAttribute("href") === `/topics/${topic.slug}`),
      ).toBe(true);
    }
    expect(screen.getByRole("link", { name: "View all guides" })).toHaveAttribute("href", "/blog");
    expect(screen.queryByRole("article")).toBeNull();
  });

  it("links to the latest post and newsletter when there is one post", async () => {
    vi.mocked(getAllPosts).mockResolvedValueOnce([
        {
          slug: "test-post",
          title: "Test Post",
          excerpt: "Excerpt",
          publishDate: "2026-03-02T00:00:00.000Z",
          readingTime: 6,
          tags: ["SEO"],
        },
    ]);

    render(await HomePage());

    expect(screen.getByRole("heading", { level: 3, name: "Test Post" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Test Post" })).toHaveAttribute("href", "/blog/test-post");
    expect(screen.queryByText(/cannot be shown right now/)).toBeNull();
    expect(
      screen.getByRole("link", { name: "Join the newsletter waitlist" }),
    ).toHaveAttribute("href", "/newsletter");
  });

  it("marks up only the questions that are visible", async () => {
    vi.mocked(getAllPosts).mockResolvedValueOnce([]);

    const { container } = render(await HomePage());
    const graph = JSON.parse(
      container.querySelector('script[type="application/ld+json"]')!.textContent!,
    )["@graph"] as Array<Record<string, unknown>>;
    const faq = graph.find((node) => node["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };

    expect(faq.mainEntity.length).toBeGreaterThan(0);
    for (const item of faq.mainEntity) {
      const summary = screen.getByText(item.name, { selector: "summary" });
      expect(summary.closest("details")).toHaveTextContent(item.acceptedAnswer.text);
    }
    expect(JSON.stringify(graph)).not.toContain("SearchAction");
  });
});
