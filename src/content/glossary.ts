export type GlossaryTerm = {
  id: string;
  term: string;
  definition: string;
  /** Slug of the topic hub that covers the term. */
  topic: string;
};

export const glossary: GlossaryTerm[] = [
  {
    id: "agentic-seo",
    term: "Agentic SEO",
    definition:
      "Agentic SEO is the use of AI agents that plan and carry out several SEO steps with tools, such as pulling search data, auditing pages and proposing changes, instead of answering one prompt at a time.",
    topic: "ai-marketing-automation",
  },
  {
    id: "ai-content-pipeline",
    term: "AI content pipeline",
    definition:
      "An AI content pipeline is an automated workflow that moves content through research, briefing, drafting, checking, review and publishing, with language models doing part of the work.",
    topic: "ai-marketing-automation",
  },
  {
    id: "ai-overview",
    term: "AI Overview",
    definition:
      "An AI Overview is a generated summary that Google shows at the top of some search results, with links to the web pages it draws on.",
    topic: "answer-engine-optimization",
  },
  {
    id: "answer-engine-optimization",
    term: "Answer engine optimization (AEO)",
    definition:
      "Answer engine optimization (AEO) is the practice of structuring content and brand signals so AI systems such as ChatGPT, Perplexity and Google AI Overviews can find, quote and cite it.",
    topic: "answer-engine-optimization",
  },
  {
    id: "canonical-url",
    term: "Canonical URL",
    definition:
      "A canonical URL is the address a site names as the main version of a page when the same or very similar content is available at several addresses. Search engines treat it as a strong hint, not a command.",
    topic: "nextjs-seo",
  },
  {
    id: "content-engineering",
    term: "Content engineering",
    definition:
      "Content engineering is the practice of designing content as a structured system, with data models, templates, automated workflows and quality checks, instead of producing each page by hand.",
    topic: "ai-marketing-automation",
  },
  {
    id: "distribution-loop",
    term: "Distribution loop",
    definition:
      "A distribution loop is a repeated process of publishing content, sharing it in chosen channels, measuring the response and using the result to improve the next round.",
    topic: "growth-engineering",
  },
  {
    id: "experiment-loop",
    term: "Experiment loop",
    definition:
      "An experiment loop is the repeated cycle of forming a hypothesis, shipping a small change, measuring its effect and deciding whether to keep it.",
    topic: "growth-engineering",
  },
  {
    id: "generative-engine-optimization",
    term: "Generative engine optimization (GEO)",
    definition:
      "Generative engine optimization (GEO) is the practice of improving how often and how accurately generative AI systems mention or cite a source. It is widely used as another name for answer engine optimization.",
    topic: "answer-engine-optimization",
  },
  {
    id: "growth-engineer",
    term: "Growth engineer",
    definition:
      "A growth engineer is a software engineer who builds and tests product and marketing changes to improve a growth metric such as signups, activation, retention or revenue.",
    topic: "growth-engineering",
  },
  {
    id: "growth-engineering",
    term: "Growth engineering",
    definition:
      "Growth engineering is software engineering applied to growth: building, shipping and measuring changes to a product and its marketing systems that move acquisition, activation, retention and revenue.",
    topic: "growth-engineering",
  },
  {
    id: "growth-loop",
    term: "Growth loop",
    definition:
      "A growth loop is a system in which the output of one cycle, such as a new user, an invitation or a published page, becomes the input that starts the next cycle.",
    topic: "growth-engineering",
  },
  {
    id: "json-ld",
    term: "JSON-LD",
    definition:
      "JSON-LD is a JSON format for linked data. Websites use it with the Schema.org vocabulary to tell search engines and other machines what a page describes, such as an article, its author and its dates.",
    topic: "nextjs-seo",
  },
  {
    id: "keyword-clustering",
    term: "Keyword clustering",
    definition:
      "Keyword clustering is the practice of grouping search queries that share the same intent, so that one page targets the whole group instead of several pages competing with each other.",
    topic: "programmatic-seo",
  },
  {
    id: "llms-txt",
    term: "llms.txt",
    definition:
      "llms.txt is a proposed Markdown file at a site's root that gives language models a short, curated map of the site's most important pages.",
    topic: "answer-engine-optimization",
  },
  {
    id: "product-led-seo",
    term: "Product-led SEO",
    definition:
      "Product-led SEO is an approach in which the product itself, or data from it, creates the pages people find in search, such as public templates, tools, profiles or integrations.",
    topic: "programmatic-seo",
  },
  {
    id: "programmatic-seo",
    term: "Programmatic SEO",
    definition:
      "Programmatic SEO is the practice of creating many search-targeted pages from a structured dataset and a reusable template, where each page answers one specific long-tail query.",
    topic: "programmatic-seo",
  },
  {
    id: "qa-gate",
    term: "QA gate",
    definition:
      "A QA gate is a check that a generated page must pass before it is published or added to the sitemap, such as a test for missing data, duplicate titles or broken links.",
    topic: "programmatic-seo",
  },
  {
    id: "thin-content",
    term: "Thin content",
    definition:
      "Thin content is a page that gives visitors little or no original value, such as a template with one word changed or a copy of information that is already available elsewhere.",
    topic: "programmatic-seo",
  },
  {
    id: "topical-authority",
    term: "Topical authority",
    definition:
      "Topical authority is an SEO term for how strongly a site is associated with a subject, usually built by covering that subject in depth with connected pages. It is a concept, not a published Google metric.",
    topic: "nextjs-seo",
  },
];
