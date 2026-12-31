/** @vitest-environment jsdom */

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/autoblogwriter", () => ({
  getPosts: vi.fn(),
  getAllPosts: vi.fn(async () => []),
}));

const { getPosts } = await import("@/lib/autoblogwriter");
const { default: BlogPage, generateMetadata } = await import("@/app/blog/page");

describe("/blog page", () => {
  afterEach(cleanup);

  it("renders published posts", async () => {
    vi.mocked(getPosts).mockResolvedValueOnce({
      posts: [
        {
          slug: "test-post",
          title: "Test Post",
          excerpt: "Excerpt",
          publishDate: "2026-03-02T00:00:00.000Z",
          readingTime: 6,
          tags: ["SEO"],
        },
      ],
      nextCursor: "next/page+",
    });

    render(await BlogPage({ searchParams: Promise.resolve({}) }));
    expect(screen.getByRole("link", { name: "Test Post" })).toHaveAttribute("href", "/blog/test-post");
    expect(screen.getByRole("article").querySelector("time")).toHaveAttribute(
      "datetime", "2026-03-02T00:00:00.000Z",
    );
    expect(screen.getByRole("link", { name: "Older guides" })).toHaveAttribute(
      "href", "/blog?cursor=next%2Fpage%2B",
    );
  });

  it("renders empty state", async () => {
    vi.mocked(getPosts).mockResolvedValueOnce({
      posts: [],
      nextCursor: null,
    });

    render(await BlogPage({ searchParams: Promise.resolve({}) }));
    expect(screen.getByText(/No guides to show here/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "Blog pages" })).toBeNull();
  });

  it("gives each page its own title, canonical and numbered links", async () => {
    const first = await generateMetadata({ searchParams: Promise.resolve({}) });
    expect(first.title).toEqual({ absolute: expect.stringContaining("Growth Engineering Blog") });
    expect(first.alternates?.canonical).toMatch(/\/blog$/);

    const result = {
      posts: [
        {
          slug: "older-post",
          title: "Older Post",
          excerpt: "",
          publishDate: "2026-03-02T00:00:00.000Z",
          readingTime: 6,
          tags: [],
        },
      ],
      nextCursor: "3",
      total: 30,
      totalPages: 3,
    };
    vi.mocked(getPosts).mockResolvedValueOnce(result).mockResolvedValueOnce(result);
    const searchParams = Promise.resolve({ cursor: "2" });

    const second = await generateMetadata({ searchParams });
    expect(second.title).toBe("Growth Engineering Blog, page 2");
    expect(second.alternates?.canonical).toMatch(/\/blog\?cursor=2$/);
    expect(second.robots).toBeUndefined();

    render(await BlogPage({ searchParams }));
    expect(screen.getByText("30 guides")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Page 1" })).toHaveAttribute("href", "/blog");
    expect(screen.getByRole("link", { name: "Page 3" })).toHaveAttribute("href", "/blog?cursor=3");
  });

  it("treats unknown cursors as page one and keeps pages past the end out of the index", async () => {
    const invalid = await generateMetadata({ searchParams: Promise.resolve({ cursor: "abc" }) });
    expect(invalid.alternates?.canonical).toMatch(/\/blog$/);

    vi.mocked(getPosts).mockResolvedValueOnce({ posts: [], nextCursor: null, totalPages: 3 });
    const past = await generateMetadata({ searchParams: Promise.resolve({ cursor: "99" }) });
    expect(past.robots).toEqual({ index: false, follow: true });
  });
});
