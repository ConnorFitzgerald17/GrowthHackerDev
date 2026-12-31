/** @vitest-environment jsdom */

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/autoblogwriter", () => ({
  getAllPosts: vi.fn(),
}));

const { getAllPosts } = await import("@/lib/autoblogwriter");
const { glossary } = await import("@/content/glossary");
const { topics } = await import("@/content/topics");
const { Footer } = await import("@/components/layout-shell");
const { default: AboutPage } = await import("@/app/about/page");
const { default: GlossaryPage } = await import("@/app/glossary/page");
const { default: TopicPage, generateMetadata } = await import("@/app/topics/[topic]/page");

describe("content pages", () => {
  afterEach(cleanup);

  it.each(topics.map((topic) => topic.slug))("renders the %s hub without posts", async (slug) => {
    vi.mocked(getAllPosts).mockResolvedValueOnce([]);
    const topic = topics.find((item) => item.slug === slug)!;
    const params = Promise.resolve({ topic: slug });

    render(await TopicPage({ params }));
    expect(screen.getByRole("heading", { level: 1, name: topic.h1 })).toBeInTheDocument();
    expect(screen.getByText(topic.definition)).toBeInTheDocument();
    expect(screen.getByRole("table", { name: topic.table.heading })).toHaveAttribute("tabindex", "0");
    for (const item of topic.faq) {
      const question = screen.getByText(item.question, { selector: "summary" });
      expect(question.closest("details")).toHaveAttribute("open");
      expect(screen.getByText(item.answer)).toBeVisible();
    }
    expect(screen.getByText(/no separate guides to show/)).toBeInTheDocument();
    expect((await generateMetadata({ params })).alternates?.canonical).toMatch(
      new RegExp(`/topics/${slug}$`),
    );
  });

  it("lists matching posts on a hub", async () => {
    const base = { excerpt: "", publishDate: "2026-03-02T00:00:00.000Z", readingTime: 5, tags: [] };
    vi.mocked(getAllPosts).mockResolvedValueOnce([
      { ...base, slug: "a", title: "Programmatic SEO with Next.js" },
      { ...base, slug: "b", title: "Automation Workflows for SaaS" },
    ]);

    render(await TopicPage({ params: Promise.resolve({ topic: "nextjs-seo" }) }));
    expect(screen.getByRole("link", { name: "Programmatic SEO with Next.js" }).closest("ol")).not.toBeNull();
    expect(screen.queryByRole("link", { name: "Automation Workflows for SaaS" })).toBeNull();
  });

  it("gives every glossary term an anchor and an existing hub", () => {
    const { container } = render(<GlossaryPage />);
    expect(new Set(glossary.map((entry) => entry.id)).size).toBe(glossary.length);
    for (const entry of glossary) {
      expect(container.querySelector(`#${entry.id} h2`)).toHaveTextContent(entry.term);
      expect(container.querySelector(`#${entry.id} h2 a`)).toHaveAttribute("href", `#${entry.id}`);
      expect(topics.some((topic) => topic.slug === entry.topic)).toBe(true);
    }
  });

  it("credits Bayline Digital in the footer with a followed link", () => {
    render(<Footer />);
    const credit = screen.getByRole("link", { name: "Bayline Digital" });
    expect(credit).toHaveAttribute("href", "https://baylinedigital.com");
    expect(credit).toHaveAttribute("rel", "noopener");
    expect(credit.parentElement).toHaveTextContent("Designed by Bayline Digital");
  });

  it("uses the team byline, names no person and discloses AutoBlogWriter", () => {
    const { container } = render(<AboutPage />);
    expect(screen.getByRole("link", { name: "AutoBlogWriter" })).toHaveAttribute(
      "rel", "sponsored noopener",
    );
    expect(container).toHaveTextContent("GrowthHackerDev Team");
    expect(container.innerHTML).not.toMatch(/"Person"|sameAs|\[full name\]|Bayline/);
  });
});
