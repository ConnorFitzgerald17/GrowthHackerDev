import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleBody } from "@/components/article-body";
import { AutoBlogWriterAttributionLink } from "@/components/autoblogwriter-attribution-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { getPostBySlug, getPostMetadata } from "@/lib/autoblogwriter";
import { formatPublishDate } from "@/lib/format";
import { getExternalLinks } from "@/lib/html";
import { site } from "@/lib/site";
import {
  buildBlogPosting,
  buildBreadcrumbList,
  buildFaqPage,
  buildGraph,
  getModifiedDate,
} from "@/lib/structured-data";
import { getPrimaryTopic, getTopicForText } from "@/lib/topics";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  return getPostMetadata(slug);
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const path = `/blog/${post.slug}`;
  const topic = getPrimaryTopic(post);
  const faq = post.faq ?? [];
  const sources = getExternalLinks(post.html ?? "");
  const breadcrumbs = [
    { label: "Blog", href: "/blog" },
    ...(topic ? [{ label: topic.shortName, href: `/topics/${topic.slug}` }] : []),
    { label: post.title },
  ];

  const modified = getModifiedDate(post);
  const showUpdated = formatPublishDate(modified) !== formatPublishDate(post.publishDate);

  return (
    <main className="ghd-shell pt-4 pb-16 sm:pt-6 sm:pb-24">
      <Breadcrumbs items={breadcrumbs} />

      <article>
        <header className="border-b border-line pb-6">
          {post.tags.length > 0 && (
            <ul className="ghd-eyebrow mb-4 flex flex-wrap gap-x-5 gap-y-2">
              {post.tags.map((tag) => {
                const tagTopic = getTopicForText(tag);
                return (
                  <li key={tag}>
                    {tagTopic ? (
                      <Link
                        href={`/topics/${tagTopic.slug}`}
                        className="ghd-inline-link"
                      >
                        {tag}
                      </Link>
                    ) : (
                      tag
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          <h1 className="ghd-title max-w-5xl">{post.title}</h1>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2 font-semibold text-foreground">
              <Image src={site.logo.path} alt="" width={32} height={32} />
              <Link href="/about" className="ghd-inline-link">
                {post.author?.name ?? site.author.name}
              </Link>
            </span>
            <span>
              Published <time dateTime={post.publishDate}>{formatPublishDate(post.publishDate)}</time>
            </span>
            {showUpdated && (
              <span>
                Updated <time dateTime={modified}>{formatPublishDate(modified)}</time>
              </span>
            )}
            {post.readingTime > 0 && <span>{post.readingTime} min read</span>}
          </div>
        </header>

        {post.excerpt && (
          <div className="ghd-answer mt-8 sm:text-lg">
            <p className="ghd-eyebrow">Summary</p>
            <p>{post.excerpt}</p>
          </div>
        )}

        {post.heroImage && (
          <Image
            src={post.heroImage}
            alt={post.title}
            width={1400}
            height={700}
            sizes="(min-width: 1152px) 1088px, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2rem)"
            className="mt-8 aspect-2/1 w-full rounded-md border border-line bg-surface-alt object-contain"
            priority
          />
        )}

        <div className="mt-8 sm:mt-12">
          <ArticleBody html={post.html ?? ""} title={post.title}>
            <Faq items={faq} />

            {sources.length > 0 && (
              <section className="ghd-section border-t-2 border-foreground pt-5">
                <h2 className="ghd-section-title mb-4">Sources</h2>
                <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed">
                  {sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        className="ghd-inline-link"
                      >
                        {source.label}
                      </a>{" "}
                      <span className="text-muted">({new URL(source.url).hostname})</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </ArticleBody>
        </div>

        <footer className="ghd-section ghd-trust">
          <h2 className="text-3xl">About this guide</h2>
          <p className="max-w-2xl leading-relaxed text-muted">
            Published by the {site.author.name}
            {topic && (
              <>
                {" "}as part of our guides on{" "}
                <Link href={`/topics/${topic.slug}`} className="ghd-inline-link">
                  {topic.name}
                </Link>
              </>
            )}
            . It was produced with{" "}
            <AutoBlogWriterAttributionLink
              href={`https://autoblogwriter.app/?utm_source=growthhackerdev&utm_medium=blog&utm_campaign=title_badge_${slug}`}
              className="ghd-inline-link"
              label="AutoBlogWriter"
            />
            , a tool that automates research, SEO structure, article generation, images and
            publishing.
          </p>
          <Link href="/about" className="ghd-link">How guides are made</Link>
        </footer>
      </article>

      <NewsletterSignup />

      {post.relatedPosts && post.relatedPosts.length > 0 && (
        <section className="ghd-section">
          <h2 className="ghd-section-title mb-6">Related guides</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {post.relatedPosts.slice(0, 4).map((related) => (
              <article key={related.slug} className="ghd-post-card">
                <h3 className="text-2xl">
                  <Link href={`/blog/${related.slug}`}>{related.title}</Link>
                </h3>
                {related.excerpt && (
                  <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{related.excerpt}</p>
                )}
                <span aria-hidden="true" className="mt-auto pt-4 text-sm font-semibold text-accent">
                  Read guide →
                </span>
              </article>
            ))}
          </div>
        </section>
      )}

      <JsonLd
        data={buildGraph(
          buildBlogPosting(post, sources.map((source) => source.url)),
          buildBreadcrumbList(breadcrumbs, path),
          buildFaqPage(faq, path),
        )}
      />
    </main>
  );
}
