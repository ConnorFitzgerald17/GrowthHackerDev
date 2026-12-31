import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { PostCard } from "@/components/post-card";
import { TopicLinks } from "@/components/topic-links";
import { getAllPosts, getPosts } from "@/lib/autoblogwriter";
import { buildMetadata } from "@/lib/seo";
import {
  buildBreadcrumbList,
  buildGraph,
  buildPostList,
  buildWebPage,
} from "@/lib/structured-data";
import { pickStarterGuides } from "@/lib/topics";

const PAGE_SIZE = 12;
const TITLE = "Growth Engineering Blog: Programmatic SEO, AEO, AI Automation";
const DESCRIPTION =
  "Implementation guides for developers on programmatic SEO, technical SEO for Next.js, AI and agentic marketing automation, and getting cited by AI search.";

type BlogPageProps = {
  searchParams?: Promise<{ cursor?: string | string[] }>;
};

/** Cursors are page numbers. Anything else shows page one, as the API client does. */
async function readPage(searchParams: BlogPageProps["searchParams"]): Promise<number> {
  const cursor = (await searchParams)?.cursor;
  return typeof cursor === "string" && /^[1-9]\d{0,5}$/.test(cursor) ? Number(cursor) : 1;
}

const pagePath = (page: number) => (page > 1 ? `/blog?cursor=${page}` : "/blog");
const getPage = (page: number) =>
  getPosts({ cursor: page > 1 ? String(page) : undefined, limit: PAGE_SIZE });

function describePage(page: number) {
  return page > 1
    ? {
        title: `Growth Engineering Blog, page ${page}`,
        description: `Page ${page} of the GrowthHackerDev guides on programmatic SEO, technical SEO for Next.js, AI marketing automation and growth engineering.`,
        path: pagePath(page),
      }
    : { title: TITLE, absoluteTitle: true, description: DESCRIPTION, path: "/blog" };
}

export async function generateMetadata({ searchParams }: BlogPageProps): Promise<Metadata> {
  const page = await readPage(searchParams);
  const metadata = buildMetadata(describePage(page));

  if (page > 1) {
    const { totalPages } = await getPage(page);
    if (totalPages !== undefined && page > totalPages) {
      return { ...metadata, robots: { index: false, follow: true } };
    }
  }
  return metadata;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const page = await readPage(searchParams);
  const { posts, nextCursor, total, totalPages = 1 } = await getPage(page);
  const starters = page === 1 ? pickStarterGuides(await getAllPosts(), posts).slice(0, 3) : [];
  const { title, description, path } = describePage(page);
  const breadcrumbs = page > 1
    ? [{ label: "Blog", href: "/blog" }, { label: `Page ${page}` }]
    : [{ label: "Blog" }];

  return (
    <main className="ghd-shell pt-4 pb-16 sm:pt-6 sm:pb-24">
      <Breadcrumbs items={breadcrumbs} />

      <header>
        <h1 className="ghd-title max-w-4xl">
          Growth engineering blog{page > 1 && <>{" "}<span className="text-muted">page {page}</span></>}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Practical guides for developers and technical founders who own growth. Each one covers a
          single job, such as building programmatic SEO pages in Next.js or automating a content
          pipeline with AI, with steps and checks you can follow.
        </p>
      </header>

      <nav id="topics" aria-labelledby="topics-heading" className="mt-8 scroll-mt-6 border-y border-line py-4">
        <h2 id="topics-heading" className="ghd-eyebrow mb-1">Topics</h2>
        <TopicLinks />
      </nav>

      {starters.length > 0 && (
        <section className="ghd-section border-t-2 border-foreground pt-5">
          <h2 className="ghd-section-title mb-6">Start here</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {starters.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="guides-heading" className="ghd-section">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-foreground pt-5">
          <h2 id="guides-heading" className="ghd-section-title">All guides</h2>
          {total !== undefined && total > 0 && (
            <p className="ghd-eyebrow">
              {total} {total === 1 ? "guide" : "guides"}
            </p>
          )}
        </div>
        {posts.length === 0 ? (
          <div className="border-y border-line bg-surface-alt px-5 py-12 text-center sm:py-16">
            <svg
              aria-hidden="true"
              viewBox="0 0 40 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
              className="mx-auto mb-5 size-10 text-accent"
            >
              <path d="M4 7h32v7H4zM7 14v19h26V14M15 21h10" />
            </svg>
            <h3 className="text-3xl">No guides to show here</h3>
            <p className="mx-auto mt-2 max-w-md leading-relaxed text-muted">
              {page > 1
                ? "This page of the blog is empty. The newest guides are on the first page."
                : "The guides cannot be shown right now. Try again in a moment, or start with a topic above."}
            </p>
            <form action="/blog" method="get" className="mt-6">
              <button type="submit" className="ghd-button">
                {page > 1 ? "See the newest guides" : "Try again"}
              </button>
            </form>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>

      {posts.length > 0 && (page > 1 || nextCursor) && (
        <nav
          aria-label="Blog pages"
          className="ghd-section flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 [reading-flow:flex-visual] sm:justify-center"
        >
          {page > 1 && (
            <Link href={pagePath(page - 1)} rel="prev" className="ghd-link">
              Newer guides
            </Link>
          )}
          {totalPages > 1 && (
            <div className="order-first flex w-full flex-wrap justify-center gap-0.5 lg:order-none lg:w-auto">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (number) =>
                  number === page ? (
                    <span key={number} aria-current="page" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md bg-accent-soft text-sm font-bold text-accent">
                      {number}
                    </span>
                  ) : (
                    <Link
                      key={number}
                      href={pagePath(number)}
                      aria-label={`Page ${number}`}
                      className="ghd-link min-w-11 justify-center rounded-md hover:bg-surface-alt"
                    >
                      {number}
                    </Link>
                  ),
              )}
            </div>
          )}
          {nextCursor && (
            <Link
              href={`/blog?cursor=${encodeURIComponent(nextCursor)}`}
              rel="next"
              className="ghd-button"
            >
              Older guides <span aria-hidden="true">→</span>
            </Link>
          )}
        </nav>
      )}

      <NewsletterSignup />

      <JsonLd
        data={buildGraph(
          buildWebPage({
            type: page > 1 ? "CollectionPage" : "Blog",
            path,
            name: title,
            description,
          }),
          buildPostList(posts, path),
          buildBreadcrumbList(breadcrumbs, path),
        )}
      />
    </main>
  );
}
