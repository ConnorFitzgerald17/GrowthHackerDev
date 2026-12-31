import type { Metadata } from "next";
import Link from "next/link";

import { AutoBlogWriterAttributionLink } from "@/components/autoblogwriter-attribution-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { topics } from "@/content/topics";
import { AUTOBLOGWRITER_REFERRAL_URL } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import {
  buildBreadcrumbList,
  buildGraph,
  buildWebPage,
  organizationId,
} from "@/lib/structured-data";

const TITLE = "About GrowthHackerDev: Who Publishes It and How Guides Are Made";
const DESCRIPTION =
  "GrowthHackerDev is a blog about growth engineering for developers. See what it covers, how guides are made and checked, and how AI is used.";
const PATH = "/about";
const breadcrumbs = [{ label: "About" }];

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

// From docs/editorial-qa-checklist.md. Keep the two in step.
const checklist = [
  "The title is clear and specific, and the summary matches the article.",
  "Factual claims have a source or internal proof.",
  "Code snippets run or compile in the environment the guide names.",
  "Links work, and the publish date and address are correct.",
  "The writing is readable and relevant to developers.",
];

export default function AboutPage() {
  return (
    <main className="ghd-shell pt-4 pb-16 sm:pt-6 sm:pb-24">
      <Breadcrumbs items={breadcrumbs} />

      <header>
        <h1 className="ghd-title max-w-4xl">About GrowthHackerDev</h1>
        <p className="ghd-answer mt-6 max-w-3xl sm:text-lg">
          GrowthHackerDev is a blog about growth engineering for developers and technical founders:
          using code, data and automation to win and keep users.{" "}
          Guides are published by the {site.author.name}.{" "}
          Articles are produced with AutoBlogWriter, an AI content tool.
        </p>
      </header>

      <div className="ghd-section grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <section className="max-w-3xl space-y-4 leading-relaxed">
          <h2 className="ghd-section-title">Who writes GrowthHackerDev, and how guides are made</h2>
          <p>
            The byline on every article is the {site.author.name}, not one named person.{" "}
            Articles are produced with AutoBlogWriter, a tool that automates research, SEO structure,
            article generation, images and publishing. That means language models write much of the
            text. The topic pages and the glossary on this site were also drafted with AI tools.
          </p>
          <p>The editorial checklist for articles covers these points:</p>
          <ul className="ghd-checklist">
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Each article shows its publish date, and an updated date when it has changed since. If a
            guide and the official documentation of a tool disagree, trust the documentation.
          </p>
        </section>

        <aside className="ghd-trust self-start">
          <h2 className="text-3xl">What GrowthHackerDev covers</h2>
          <ul className="divide-y divide-line border-b border-line">
            {topics.map((topic) => (
              <li key={topic.slug} className="pb-4 not-first:pt-2">
                <Link href={`/topics/${topic.slug}`} className="ghd-link">{topic.name}</Link>
                <p className="text-sm leading-relaxed text-muted">{topic.summary}</p>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed text-muted">
            New to the vocabulary? The{" "}
            <Link href="/glossary" className="ghd-inline-link">glossary</Link>{" "}
            defines the terms used across the guides.
          </p>
        </aside>
      </div>

      <section className="ghd-section ghd-trust max-w-3xl">
        <h2 className="ghd-section-title">Our relationship with AutoBlogWriter</h2>
        <p className="leading-relaxed text-muted">
          GrowthHackerDev runs on{" "}
          <AutoBlogWriterAttributionLink
            href={AUTOBLOGWRITER_REFERRAL_URL}
            className="ghd-inline-link"
            label="AutoBlogWriter"
          />{" "}
          and links to it from the site footer and from articles. The footer link and the link on
          this page are referral links, and all links to AutoBlogWriter are marked as sponsored for
          search engines.
        </p>
      </section>

      {site.contactEmail && (
        <section className="ghd-section max-w-3xl space-y-4 leading-relaxed">
          <h2 className="ghd-section-title">Contact and corrections</h2>
          <p>
            Found a mistake? Write to{" "}
            <a href={`mailto:${site.contactEmail}`} className="ghd-inline-link">
              {site.contactEmail}
            </a>
            .
          </p>
        </section>
      )}

      <NewsletterSignup />

      <JsonLd
        data={buildGraph(
          buildWebPage({
            type: "AboutPage",
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            extra: { mainEntity: { "@id": organizationId() } },
          }),
          buildBreadcrumbList(breadcrumbs, PATH),
        )}
      />
    </main>
  );
}
