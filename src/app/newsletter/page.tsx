import type { Metadata } from "next";
import Link from "next/link";

import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { NewsletterWaitlistForm } from "@/components/newsletter-waitlist-form";
import { PostCard } from "@/components/post-card";
import { TopicLinks } from "@/components/topic-links";
import { getAllPosts } from "@/lib/autoblogwriter";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import {
  buildBreadcrumbList,
  buildFaqPage,
  buildGraph,
  buildWebPage,
} from "@/lib/structured-data";
import { pickStarterGuides } from "@/lib/topics";

const TITLE = "Growth Engineering Newsletter for Developers";
const DESCRIPTION =
  "A planned email for developers and technical founders: growth engineering playbooks on programmatic SEO, AI automation and AEO. Join the waitlist.";
const PATH = "/newsletter";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const plannedTopics = [
  {
    name: "Programmatic SEO",
    detail: "How to model the data, build the template and stop weak pages before they go live.",
  },
  {
    name: "AI marketing automation",
    detail: "Workflows and agents for research, drafting and checks, with a person in control.",
  },
  {
    name: "Answer engine optimization",
    detail: "What helps a page get quoted by ChatGPT, Perplexity and Google AI Overviews.",
  },
];

const faq = [
  {
    question: "Has the GrowthHackerDev newsletter launched?",
    answer:
      "Not yet. The form on this page is a waitlist: it records that you want the newsletter. Until it launches, new guides are published on the blog and in the RSS feed.",
  },
  {
    question: "Is it free to join the waitlist?",
    answer: "Yes. Joining the waitlist is free and needs only an email address.",
  },
  {
    question: "What topics will the newsletter cover?",
    answer:
      "Growth engineering for developers: programmatic SEO, technical SEO for Next.js, AI marketing automation, answer engine optimization, and running growth experiments. The focus is on systems you can build, not quick growth hacking tactics.",
  },
  {
    question: "Who is the newsletter for?",
    answer:
      "Developers, growth engineers and technical founders who are responsible for getting and keeping users, and who prefer to solve that with code and data.",
  },
  {
    question: "Who writes it?",
    answer:
      "The GrowthHackerDev Team, which also publishes the guides on this site. The About page explains how the guides are made.",
  },
];

function Letter() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 104"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mx-auto mb-6 h-20 max-w-full text-accent sm:mb-8 sm:h-28"
    >
      <path d="M20 62h35M2 74h44M30 86h28M202 57h37M213 69h45M201 81h26" />
      <path d="m65 43 65-40 65 40v56H65z" className="fill-accent-soft" />
      <path d="M81 66V13h98v53" className="fill-surface" />
      <path d="M94 27h24M94 37h47M94 47h62" />
      <circle cx="158" cy="30" r="9" className="fill-signal stroke-none" />
      <path d="m65 43 65 34 65-34v56H65z" className="fill-accent-soft" />
      <path d="m65 99 56-27m18 0 56 27" />
    </svg>
  );
}

export default async function NewsletterPage() {
  const samples = pickStarterGuides(await getAllPosts()).slice(0, 2);

  return (
    <main className="ghd-shell pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16">
      <div className="mx-auto grid max-w-2xl gap-y-8 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center lg:gap-x-16">
        <header>
          <p className="ghd-eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="size-2 rounded-full bg-signal" />
            Coming soon
          </p>
          <h1 className="ghd-title mt-6 ghd-feature-title">
            The growth engineering newsletter for developers and technical founders
          </h1>
          <p className="mt-5 max-w-[56ch] leading-relaxed text-muted lg:text-lg">
            The GrowthHackerDev newsletter will bring growth engineering playbooks to your inbox:
            programmatic SEO builds, AI automation workflows and answer engine optimization. It has
            not launched yet. Join the waitlist to register your interest.
          </p>
        </header>

        <div className="ghd-signup sm:py-10">
          <Letter />
          <NewsletterWaitlistForm />
          <p className="mt-4 text-center text-sm text-balance text-muted">
            This is a waitlist. The newsletter has not launched yet.
          </p>
        </div>
      </div>

      <section className="ghd-section">
        <h2 className="ghd-section-title mb-5">What the newsletter will cover</h2>
        <ul className="divide-y divide-line border-y border-line">
          {plannedTopics.map((topic, index) => (
            <li key={topic.name} className="flex items-baseline gap-4 py-4 leading-relaxed">
              <span aria-hidden="true" className="ghd-eyebrow shrink-0">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p>
                <strong>{topic.name}.</strong> {topic.detail}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="ghd-section grid gap-10 lg:grid-cols-[1.8fr_1fr] lg:gap-16">
        <section>
          <h2 className="ghd-section-title mb-5">Read a guide while you wait</h2>
          {samples.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2">
              {samples.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <TopicLinks />
          )}
        </section>
        <aside className="ghd-trust self-start">
          <h2 className="text-3xl">Who writes it</h2>
          <p className="leading-relaxed text-muted">
            The newsletter comes from the {site.author.name}, publisher of the growth engineering
            guides on this site.
          </p>
          <Link href="/about" className="ghd-link">About GrowthHackerDev</Link>
        </aside>
      </div>

      <Faq items={faq} heading="Questions about the newsletter" />

      <JsonLd
        data={buildGraph(
          buildWebPage({ path: PATH, name: TITLE, description: DESCRIPTION }),
          buildBreadcrumbList([{ label: "Newsletter" }], PATH),
          buildFaqPage(faq, PATH),
        )}
      />
    </main>
  );
}
