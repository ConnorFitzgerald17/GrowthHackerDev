import type { Metadata } from "next";
import Link from "next/link";

import { Faq } from "@/components/faq";
import { GrowthFigure } from "@/components/growth-figure";
import { JsonLd } from "@/components/json-ld";
import { NewsletterCtaLink } from "@/components/newsletter-cta-link";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { PostCard } from "@/components/post-card";
import { TopicLinks } from "@/components/topic-links";
import { homeFaq } from "@/content/home";
import { getAllPosts } from "@/lib/autoblogwriter";
import { absoluteUrl, buildMetadata, OG_IMAGE } from "@/lib/seo";
import { site } from "@/lib/site";
import {
  buildFaqPage,
  buildGraph,
  buildPostList,
  buildWebPage,
  organizationId,
} from "@/lib/structured-data";
import { getTopic, pickStarterGuides } from "@/lib/topics";

const TITLE = "GrowthHackerDev: Growth Engineering Playbooks for Developers";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: site.metaDescription,
  path: "/",
});

const coverage = [
  { slug: "programmatic-seo", icon: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5" },
  { slug: "ai-marketing-automation", icon: "M3 4h6v6H3zM15 14h6v6h-6zM9 7h6a3 3 0 0 1 3 3v4M3 17h7m-3-3 3 3-3 3" },
  { slug: "answer-engine-optimization", icon: "M20 9a8.5 8.5 0 0 0-15-2L3 10m0-6v6h6m-5 5a8.5 8.5 0 0 0 15 2l2-3m0 6v-6h-6" },
  { slug: "nextjs-seo", icon: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6M7 11l2-2 2 2 3-4" },
];

export default async function Home() {
  const posts = await getAllPosts();
  const latest = posts.slice(0, 6);
  const starters = pickStarterGuides(posts, latest).slice(0, 4);

  return (
    <main className="ghd-shell pb-16 sm:pb-24">
      <header className="grid items-center gap-6 py-10 sm:py-14 md:grid-cols-[1.5fr_1fr] lg:grid-cols-[1.4fr_1fr] lg:gap-10 lg:py-16">
        <div>
          <p className="ghd-eyebrow flex items-center gap-3">
            <span className="size-2 shrink-0 rounded-full bg-signal" aria-hidden="true" />
            Growth engineering blog
          </p>
          <h1 className="ghd-title mt-6 ghd-feature-title">
            Growth engineering playbooks{" "}
            <span className="text-accent italic">for developers and technical founders</span>
          </h1>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-muted lg:text-lg">
            GrowthHackerDev is a blog about growth engineering: using code, data and automation to
            win and keep users. It covers programmatic SEO, AI marketing automation, technical SEO
            for Next.js and answer engine optimization, for developers and technical founders.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link href="/blog" className="ghd-button">
              Read the guides
              <Arrow />
            </Link>
            <NewsletterCtaLink className="ghd-link" />
          </div>
        </div>
        <div className="mx-auto w-full max-w-72 sm:max-w-sm md:max-w-none">
          <GrowthFigure />
        </div>
      </header>

      <section className="grid gap-6 border-t border-line pt-8 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
        <h2 className="ghd-section-title">What is growth engineering?</h2>
        <div>
          <p className="ghd-answer sm:text-lg">
            Growth engineering is software engineering applied to growth. Growth engineers build,
            ship and measure changes to the product and its marketing systems (experiments,
            onboarding, SEO pages, automations) that move acquisition, activation, retention and
            revenue.
          </p>
          <Link href="/topics/growth-engineering" className="ghd-link mt-3">
            Growth engineering: role, skills and guides
            <Arrow />
          </Link>
        </div>
      </section>

      <section className="ghd-section">
        <h2 className="ghd-section-title mb-6">What we cover</h2>
        <ul className="grid gap-y-6 border-y border-line py-7 sm:grid-cols-2 lg:grid-cols-4">
          {coverage.map(({ slug, icon }) => {
            const topic = getTopic(slug);
            return topic ? (
              <li
                key={slug}
                className="grid grid-cols-[auto_1fr] gap-x-4 border-line sm:block sm:pr-5 sm:even:border-l sm:even:pl-5 lg:not-first:border-l lg:not-first:pl-5 lg:last:pr-0"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="row-span-2 size-6 text-accent sm:mb-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  <path d={icon} />
                </svg>
                <h3 className="text-2xl">
                  <Link
                    href={`/topics/${slug}`}
                    className="underline decoration-accent/50 underline-offset-4 hover:text-accent"
                  >
                    {topic.name}
                  </Link>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{topic.summary}</p>
              </li>
            ) : null;
          })}
        </ul>
      </section>

      <div className="ghd-section grid gap-10 lg:grid-cols-[1.8fr_1fr] lg:gap-16">
        <section>
          <h2 className="ghd-section-title mb-5">Start here</h2>
          {starters.length > 0 ? (
            <>
              <p className="mb-5 text-muted">Pick the guide closest to the problem you have.</p>
              <div className="grid gap-6 sm:grid-cols-2">
                {starters.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            </>
          ) : (
            <div className="border-y border-line py-6">
              <p className="mb-2 leading-relaxed text-muted">
                Each topic page opens with a definition, a checklist and common questions.
              </p>
              <TopicLinks />
            </div>
          )}
        </section>

        <aside className="ghd-trust self-start">
          <h2 className="text-3xl">Who writes GrowthHackerDev</h2>
          <p className="leading-relaxed text-muted">
            Guides are published by the {site.author.name} and produced with AutoBlogWriter, an AI
            content tool. The editorial checklist covers factual claims, code, links and
            readability.
          </p>
          <Link href="/about" className="ghd-link">
            How guides are made
            <Arrow />
          </Link>
        </aside>
      </div>

      <section className="ghd-section border-t-2 border-foreground pt-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 className="ghd-section-title">Latest growth engineering guides</h2>
          <Link href="/blog" className="ghd-link">
            View all guides
            <Arrow />
          </Link>
        </div>
        {latest.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="ghd-empty">
            The latest guides cannot be shown right now. Please check back soon.
          </p>
        )}
      </section>

      <Faq items={homeFaq} />
      <Link href="/glossary" className="ghd-link mt-4">
        See more definitions in the glossary
        <Arrow />
      </Link>

      <NewsletterSignup />

      <JsonLd
        data={buildGraph(
          buildWebPage({
            path: "/",
            name: TITLE,
            description: site.metaDescription,
            extra: {
              about: { "@id": organizationId() },
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: absoluteUrl(OG_IMAGE.path),
                width: OG_IMAGE.width,
                height: OG_IMAGE.height,
              },
            },
          }),
          buildPostList([...starters, ...latest], "/"),
          buildFaqPage(homeFaq, "/"),
        )}
      />
    </main>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M1 8h13M9 3l5 5-5 5" />
    </svg>
  );
}
