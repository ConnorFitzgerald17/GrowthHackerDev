import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { PostCard } from "@/components/post-card";
import { TopicLinks } from "@/components/topic-links";
import { glossary } from "@/content/glossary";
import { topics } from "@/content/topics";
import { getAllPosts } from "@/lib/autoblogwriter";
import { buildMetadata } from "@/lib/seo";
import {
  buildBreadcrumbList,
  buildFaqPage,
  buildGraph,
  buildPostList,
  buildWebPage,
} from "@/lib/structured-data";
import { getPostsForTopic, getTopic } from "@/lib/topics";

const FEATURED_GUIDES = 6;

type TopicPageProps = { params: Promise<{ topic: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const topic = getTopic((await params).topic);
  if (!topic) {
    return { title: "Page not found" };
  }
  return buildMetadata({
    title: topic.title,
    description: topic.metaDescription,
    path: `/topics/${topic.slug}`,
  });
}

export default async function TopicPage({ params }: TopicPageProps) {
  const topic = getTopic((await params).topic);
  if (!topic) {
    notFound();
  }

  const path = `/topics/${topic.slug}`;
  const guides = getPostsForTopic(await getAllPosts(), topic);
  const featured = guides.slice(0, FEATURED_GUIDES);
  const more = guides.slice(FEATURED_GUIDES);
  const terms = glossary.filter((entry) => entry.topic === topic.slug);
  const breadcrumbs = [{ label: "Blog", href: "/blog" }, { label: topic.name }];

  return (
    <main className="ghd-shell pt-4 pb-16 sm:pt-6 sm:pb-24">
      <Breadcrumbs items={breadcrumbs} />

      <header>
        <h1 className="ghd-title max-w-4xl">{topic.h1}</h1>
        <p className="ghd-answer mt-6 max-w-3xl sm:text-lg">{topic.definition}</p>
      </header>

      <div className="ghd-section grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
        <div className="ghd-post-content w-full min-w-0">
          {topic.sections.map((section) => (
            <Fragment key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.list && (
                <ul className="ghd-checklist">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </Fragment>
          ))}

          <h2 id="comparison">{topic.table.heading}</h2>
          <p>{topic.table.intro}</p>
          <table tabIndex={0} aria-labelledby="comparison" className="ghd-comparison">
            <thead>
              <tr>
                {topic.table.columns.map((column) =>
                  column ? <th key={column} scope="col">{column}</th> : <td key="corner" />,
                )}
              </tr>
            </thead>
            <tbody>
              {topic.table.rows.map(([label, ...cells]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {cells.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="ghd-trust self-start lg:sticky lg:top-8">
          <h2 className="ghd-eyebrow">Key terms</h2>
          <ul>
            {terms.map((entry) => (
              <li key={entry.id}>
                <Link href={`/glossary#${entry.id}`} className="ghd-link">{entry.term}</Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <section className="ghd-section border-t-2 border-foreground pt-5">
        <h2 className="ghd-section-title mb-6">{topic.shortName} guides</h2>
        {featured.length > 0 ? (
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((post, index) => (
              <li key={post.slug}>
                <PostCard post={post} position={index + 1} />
              </li>
            ))}
          </ol>
        ) : (
          <p className="ghd-empty">
            There are no separate guides to show for this topic right now. This page covers the
            basics, and the{" "}
            <Link href="/blog" className="ghd-inline-link">blog</Link> has
            guides on related topics.
          </p>
        )}
        {more.length > 0 && (
          <>
            <h3 className="mt-10 text-2xl">More {topic.shortName} guides</h3>
            <ol start={featured.length + 1} className="mt-3 list-decimal space-y-2 pl-7 marker:font-mono marker:text-accent">
              {more.map((post) => (
                <li key={post.slug} className="border-b border-line pb-2 pl-2">
                  <Link href={`/blog/${post.slug}`} className="ghd-link">{post.title}</Link>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>

      <Faq items={topic.faq} heading={`${topic.shortName}: common questions`} />

      <nav aria-labelledby="other-topics" className="ghd-section ghd-trust">
        <h2 id="other-topics" className="text-3xl">Other topics</h2>
        <TopicLinks exclude={topic.slug} />
      </nav>

      <NewsletterSignup />

      <JsonLd
        data={buildGraph(
          buildWebPage({
            type: "CollectionPage",
            path,
            name: topic.title,
            description: topic.metaDescription,
            extra: {
              about: {
                "@type": "DefinedTerm",
                name: topic.name,
                description: topic.definition,
              },
            },
          }),
          buildPostList(guides, path),
          buildBreadcrumbList(breadcrumbs, path),
          buildFaqPage(topic.faq, path),
        )}
      />
    </main>
  );
}
