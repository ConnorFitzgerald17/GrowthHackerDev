import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { glossary } from "@/content/glossary";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { buildBreadcrumbList, buildGraph, buildWebPage } from "@/lib/structured-data";
import { getTopic } from "@/lib/topics";

const TITLE = "Growth Engineering Glossary";
const DESCRIPTION =
  "Plain definitions of growth engineering, programmatic SEO, AEO, GEO, llms.txt, growth loops, QA gates and more, each with a link to a topic guide.";
const PATH = "/glossary";
const breadcrumbs = [{ label: "Glossary" }];
const termSetId = () => `${absoluteUrl(PATH)}#terms`;

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function GlossaryPage() {
  return (
    <main className="ghd-shell pt-4 pb-16 sm:pt-6 sm:pb-24">
      <Breadcrumbs items={breadcrumbs} />

      <header>
        <h1 className="ghd-title max-w-4xl">Growth engineering glossary</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Short, plain definitions of the growth engineering, SEO and answer engine optimization
          terms used on GrowthHackerDev. Each entry links to the topic guide that covers it.
        </p>
      </header>

      <div className="ghd-section grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
        <nav
          aria-label="Glossary terms"
          className="border-y border-line py-3 lg:sticky lg:top-8 lg:col-start-2 lg:row-start-1 lg:max-h-[calc(100svh-4rem)] lg:self-start lg:overflow-y-auto lg:border-t-2 lg:border-t-foreground lg:px-2"
        >
          <ul className="columns-2 gap-x-4 sm:columns-3 lg:columns-1">
            {glossary.map((entry) => (
              <li key={entry.id} className="break-inside-avoid">
                <a href={`#${entry.id}`} className="ghd-link min-h-9 py-1.5">
                  {entry.term}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-3xl divide-y divide-line border-t-2 border-foreground lg:col-start-1 lg:row-start-1">
          {glossary.map((entry) => {
            const topic = getTopic(entry.topic);
            return (
              <section
                key={entry.id}
                id={entry.id}
                tabIndex={-1}
                className="scroll-mt-6 p-4 target:bg-accent-soft target:shadow-[inset_3px_0_0_var(--accent)] sm:p-6"
              >
                <h2 className="text-3xl">
                  <a href={`#${entry.id}`} className="group inline-flex items-baseline gap-3 hover:text-accent">
                    {entry.term}
                    <span aria-hidden="true" className="font-mono text-base text-accent group-hover:underline">#</span>
                  </a>
                </h2>
                <p className="mt-3 leading-relaxed sm:text-lg">{entry.definition}</p>
                {topic && (
                  <Link href={`/topics/${topic.slug}`} className="ghd-link mt-1">
                    Topic guide: {topic.name}
                  </Link>
                )}
              </section>
            );
          })}
        </div>
      </div>

      <NewsletterSignup />

      <JsonLd
        data={buildGraph(
          buildWebPage({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            extra: { mainEntity: { "@id": termSetId() } },
          }),
          {
            "@type": "DefinedTermSet",
            "@id": termSetId(),
            name: TITLE,
            url: absoluteUrl(PATH),
            hasDefinedTerm: glossary.map((entry) => ({
              "@type": "DefinedTerm",
              "@id": `${absoluteUrl(PATH)}#${entry.id}`,
              name: entry.term,
              description: entry.definition,
              url: `${absoluteUrl(PATH)}#${entry.id}`,
              inDefinedTermSet: { "@id": termSetId() },
            })),
          },
          buildBreadcrumbList(breadcrumbs, PATH),
        )}
      />
    </main>
  );
}
