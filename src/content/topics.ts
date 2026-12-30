import type { FaqItem } from "@/lib/structured-data";

export type Topic = {
  slug: string;
  /** Full name, used in headings, cards and schema. */
  name: string;
  /** Short name for breadcrumbs and navigation. */
  shortName: string;
  /** One line for cards and llms.txt. */
  summary: string;
  title: string;
  metaDescription: string;
  h1: string;
  /** Standalone 40 to 60 word answer to "what is this?". */
  definition: string;
  sections: Array<{ heading: string; paragraphs: string[]; list?: string[] }>;
  table: { heading: string; intro: string; columns: string[]; rows: string[][] };
  faq: FaqItem[];
  /** Decides which posts belong to the hub. Tested against titles, then tags. */
  match: RegExp;
};

// Ordered from most to least specific. Post classification takes the first match.
export const topics: Topic[] = [
  {
    slug: "answer-engine-optimization",
    name: "Answer engine optimization (AEO)",
    shortName: "AEO",
    summary: "Get cited by ChatGPT, Perplexity and Google AI Overviews.",
    title: "Answer Engine Optimization (AEO) for Developers",
    metaDescription:
      "How to get cited by ChatGPT, Perplexity and Google AI Overviews: answer-first content, structured data, llms.txt, crawler access and entity signals.",
    h1: "Answer engine optimization (AEO) for developers",
    definition:
      "Answer engine optimization (AEO) is the practice of structuring content and brand signals so AI systems such as ChatGPT, Perplexity and Google AI Overviews can find, quote and cite it. It is also called generative engine optimization (GEO). It builds on SEO: a page must be crawlable and useful before an AI system can cite it.",
    sections: [
      {
        heading: "Why AEO matters to developers",
        paragraphs: [
          "Developers ask AI assistants how to solve a problem before they open a list of search results. An assistant that searches the web answers from a small set of pages, so being one of its sources matters more than holding a position further down a results page.",
          "Much of the work is engineering: serve the answer in HTML, let the right crawlers in, mark up who published what and when, and keep one clear page per question.",
        ],
      },
      {
        heading: "How do you get cited by ChatGPT, Perplexity and AI Overviews?",
        paragraphs: [
          "No setting guarantees a citation. These steps remove the common reasons a page cannot be quoted:",
        ],
        list: [
          "Put a direct answer of 40 to 60 words at the top of the page, and make it readable without its surroundings.",
          "Use the question people ask as the heading, then answer it in the first sentence below.",
          "Return the full text in server-rendered HTML. Not every AI crawler runs JavaScript.",
          "Allow the search crawlers you want to be found by, such as OAI-SearchBot and PerplexityBot, in robots.txt.",
          "State who published the page, when it was published and when it last changed, in the text and in JSON-LD.",
          "Link to primary sources, and publish first-hand data where you have it.",
        ],
      },
    ],
    table: {
      heading: "AEO vs SEO: what is the difference?",
      intro:
        "SEO aims to rank a page in search results. AEO aims to have a passage from that page quoted or cited in a generated answer. They share the same technical base.",
      columns: ["", "SEO", "AEO"],
      rows: [
        ["Goal", "Rank a page and earn the click", "Be quoted or cited inside an answer"],
        ["Unit of work", "The page", "The passage that stands alone"],
        ["Typical query", "Short keywords", "Full questions with context"],
        ["Technical base", "Crawlable HTML, canonicals, sitemap", "The same, plus access for AI crawlers"],
        ["How to measure", "Impressions, clicks, position", "Citations and mentions across a fixed set of prompts"],
      ],
    },
    faq: [
      {
        question: "Is AEO the same as GEO?",
        answer:
          "In practice, yes. Answer engine optimization (AEO) and generative engine optimization (GEO) both describe making content easy for AI systems to find, quote and cite. Some writers use GEO only for generative tools such as ChatGPT and AEO for every system that gives a direct answer.",
      },
      {
        question: "Will AEO or GEO replace SEO?",
        answer:
          "No. Answer engines that search the web rely on crawled and indexed pages, so the work that makes a page rank also makes it available to cite. AEO adds to SEO: clearer answers, clearer authorship and access for AI crawlers.",
      },
      {
        question: "What is an llms.txt file?",
        answer:
          "llms.txt is a proposed Markdown file at the root of a website that gives language models a short, curated map of the site's most important pages. It is a community proposal, not a formal web standard.",
      },
      {
        question: "Does llms.txt actually work?",
        answer:
          "Publishing llms.txt does not guarantee that an AI system will read or cite a site. It is cheap to add and useful to agents that look for it, but clear answers, crawlable HTML and a trusted source matter more.",
      },
      {
        question: "Which crawlers should I allow for AI search?",
        answer:
          "For search and citations, allow OAI-SearchBot (ChatGPT search), PerplexityBot and Claude-SearchBot. GPTBot and ClaudeBot collect content that may be used for training, so they are a separate choice. Google AI Overviews use Google's normal search index, which Googlebot builds.",
      },
    ],
    match:
      /answer engine|generative engine|\bAEO\b|\bGEO\b|\bLLMO?s?\b|llms\.txt|chatgpt|perplexity|ai overviews?|ai search/i,
  },
  {
    slug: "programmatic-seo",
    name: "Programmatic SEO",
    shortName: "Programmatic SEO",
    summary: "Build many useful search pages from data and templates, without thin content.",
    title: "Programmatic SEO for Developers: Guides and Examples",
    metaDescription:
      "What programmatic SEO is, when it works, and how to build it in Next.js without thin pages: data models, templates, QA gates, internal links and indexing.",
    h1: "Programmatic SEO for developers",
    definition:
      "Programmatic SEO is the practice of creating many search-targeted pages from a structured dataset and a reusable template, where each page answers one specific long-tail query. It works when the data makes every page useful on its own, and fails when pages differ only by a swapped keyword.",
    sections: [
      {
        heading: "Why programmatic SEO matters to developers",
        paragraphs: [
          "Programmatic SEO is a software problem before it is a writing problem. The parts that decide the result are a clean data model, a template that adapts to the data, checks that stop weak pages, and internal links that let crawlers reach every page.",
          "A framework such as Next.js covers the rendering: one dynamic route, a function that lists the valid parameters, and per-page metadata. The dataset and the quality rules are what you have to bring.",
        ],
      },
      {
        heading: "How does programmatic SEO work?",
        paragraphs: ["Most programmatic SEO projects follow the same six steps:"],
        list: [
          "Find a repeated query pattern, such as “connect [app A] to [app B]” or “[currency] to [currency]”.",
          "Collect a structured dataset that answers each variation with something specific.",
          "Design one template with a unique title, a direct answer and sections that depend on the data.",
          "Add a QA gate: a page with missing or duplicate data is not published and not added to the sitemap.",
          "Link the pages from hubs and from each other, so that none is an orphan.",
          "Release in batches, watch which pages get indexed, and improve or remove those that do not.",
        ],
      },
      {
        heading: "What is an example of programmatic SEO?",
        paragraphs: [
          "Zapier's app integration pages are a well-known example. Each page covers one pair of apps, using the same template and a different set of triggers and actions. Currency converters that have one page per currency pair work the same way: the query pattern repeats, and the data on each page is different.",
        ],
      },
    ],
    table: {
      heading: "When does programmatic SEO work?",
      intro: "Check these conditions before you generate a page set.",
      columns: ["Question", "Good sign", "Warning sign"],
      rows: [
        ["Is the data unique?", "Data you own, or combine in a useful way", "The same facts every competitor lists"],
        ["Does each page answer a real query?", "People search for the variations", "Variations exist only because the template allows them"],
        ["Would one page do the job?", "Each variation needs a different answer", "Pages differ only by a place or product name"],
        ["Can weak pages be stopped?", "Automated checks run before publishing", "Every row becomes a page"],
        ["Can crawlers reach each page?", "Hubs and related links", "Sitemap only"],
      ],
    },
    faq: [
      {
        question: "What is programmatic SEO?",
        answer:
          "Programmatic SEO is the practice of creating many search-targeted pages from a structured dataset and a reusable template, where each page answers one specific long-tail query.",
      },
      {
        question: "Is programmatic SEO against Google's guidelines?",
        answer:
          "Creating pages from templates is allowed. Google's spam policies target scaled content abuse: generating many pages mainly to manipulate rankings, with little value for users. The test is whether each page helps the person who lands on it, not how it was made.",
      },
      {
        question: "How do you build programmatic SEO pages in Next.js?",
        answer:
          "Use a dynamic route such as app/[category]/[slug]/page.tsx. List the valid pages with generateStaticParams, build titles and canonicals with generateMetadata, return notFound() for rows that fail your checks, and generate the sitemap from the same filtered dataset.",
      },
      {
        question: "What is a QA gate in programmatic SEO?",
        answer:
          "A QA gate is a check that a generated page must pass before it is published or added to the sitemap. Typical gates test for missing data, duplicate titles, too little unique content, broken links and a wrong canonical URL.",
      },
      {
        question: "How many pages should a programmatic SEO project start with?",
        answer:
          "Start with a small batch that covers the range of your data, then check indexing and search queries before you add more. A small batch shows template problems while they are still cheap to fix.",
      },
    ],
    match: /programmatic|\bpSEO\b/i,
  },
  {
    slug: "nextjs-seo",
    name: "Technical SEO for Next.js",
    shortName: "Next.js SEO",
    summary: "Metadata, sitemaps, JSON-LD and release checks for React apps.",
    title: "Next.js SEO: Technical SEO Guides for React Apps",
    metaDescription:
      "Technical SEO for Next.js and React: metadata, canonicals, sitemaps, JSON-LD, rendering and release QA checks, written for developers shipping product.",
    h1: "Next.js SEO: technical SEO for React apps",
    definition:
      "Next.js SEO is the set of settings and checks that let search engines and AI crawlers fetch, render and understand a Next.js site: server-rendered HTML, metadata, canonical URLs, a sitemap, robots rules and structured data. The App Router has built-in support for most of them, but each page still has to use them correctly.",
    sections: [
      {
        heading: "Why technical SEO matters to developers",
        paragraphs: [
          "Technical SEO breaks in deploys. A refactor drops a canonical, a layout change removes the Open Graph image, or a preview setting ships noindex to production. These are regressions, and developers already know how to prevent regressions: put the check in the release process.",
        ],
      },
      {
        heading: "What does a Next.js site need for SEO?",
        paragraphs: ["In the App Router, these pieces cover the technical base:"],
        list: [
          "Content in the server response. Server Components do this by default.",
          "A unique title and description per page, from the metadata export or generateMetadata.",
          "A self-referencing canonical URL in alternates.canonical.",
          "app/sitemap.ts that lists only canonical, indexable pages with real modification dates.",
          "app/robots.ts that allows the crawlers you want and points to the sitemap.",
          "JSON-LD in a script tag that describes what is visible on the page.",
          "Real links with an href, so crawlers can move between pages.",
        ],
      },
    ],
    table: {
      heading: "Next.js SEO release checklist",
      intro: "Run these checks against the deployed HTML, not only the source code.",
      columns: ["Check", "Where it lives", "What usually breaks"],
      rows: [
        ["Title and description", "metadata, generateMetadata", "The brand is added twice by the title template"],
        ["Canonical URL", "alternates.canonical", "Every paginated page points to page one"],
        ["Open Graph data", "openGraph, opengraph-image", "A page's openGraph object replaces the layout's"],
        ["Sitemap", "app/sitemap.ts", "Static pages are missing, or dates are always “now”"],
        ["Robots rules", "app/robots.ts, robots metadata", "A staging noindex reaches production"],
        ["Structured data", "JSON-LD in the page", "Markup describes content that is not visible"],
        ["Status codes", "notFound(), redirects", "Missing content returns 200 instead of 404"],
      ],
    },
    faq: [
      {
        question: "Is Next.js good for SEO?",
        answer:
          "Yes. Next.js can return complete HTML from the server and has built-in support for metadata, sitemaps, robots rules and Open Graph images. The framework does not write good titles, choose canonical URLs or create useful content for you.",
      },
      {
        question: "Which JavaScript framework is best for SEO?",
        answer:
          "Any framework that returns complete HTML from the server can work well for SEO, including Next.js, Nuxt, SvelteKit, Remix and Astro. Rendering method, page speed, metadata and content matter more than the framework's name.",
      },
      {
        question: "Can Google index a client-rendered React app?",
        answer:
          "Google can render JavaScript, but rendering is an extra step that can be delayed or fail, and many other crawlers do not run JavaScript at all. Server rendering or static generation is the safer choice for pages that should be found.",
      },
      {
        question: "Why does my Next.js page lose its Open Graph image?",
        answer:
          "Next.js merges metadata shallowly. When a page exports its own openGraph object, that object replaces the one from the layout, including its images. Set the full object on each page, or build it with one shared helper.",
      },
      {
        question: "What does an SEO developer do?",
        answer:
          "An SEO developer is a software engineer who works on the technical side of search: rendering, site speed, metadata, structured data, internal linking, sitemaps, redirects and the automated checks that keep them working.",
      },
    ],
    match:
      /next\.?js|\breact\b|javascript seo|technical seo|seo architecture|seo for developers|meta tags/i,
  },
  {
    slug: "ai-marketing-automation",
    name: "AI marketing automation",
    shortName: "AI automation",
    summary: "Agents and workflows that research, draft, check and publish, with human review.",
    title: "AI Marketing Automation for Developers",
    metaDescription:
      "How developers automate marketing with AI agents and workflows: content pipelines, SEO automation, QA gates, branching logic and human review.",
    h1: "AI marketing automation for developers",
    definition:
      "AI marketing automation uses language models and agents to carry out marketing work such as research, drafting, checking and publishing, inside workflows that a person designs and reviews. For developers, it is a pipeline problem: defined inputs, small steps, automated checks, logs, and a clear point where a human decides.",
    sections: [
      {
        heading: "Why AI marketing automation matters to developers",
        paragraphs: [
          "A single prompt gives a different result each time. A workflow gives you something you can test: each step has an input, an output and a check, so a bad result stops at the step that caused it.",
          "That makes the skills developers already have, such as schemas, queues, retries, logging and code review, the useful ones.",
        ],
      },
      {
        heading: "What are the stages of an AI content pipeline?",
        paragraphs: [
          "An AI content pipeline is an automated workflow that moves a piece of content from idea to publication. A typical one has six stages:",
        ],
        list: [
          "Research: collect the query, the sources and what already exists on your site.",
          "Brief: fix the question, the audience, the outline and the facts to use.",
          "Draft: a model writes from the brief and the sources, not from memory.",
          "Check: automated tests for structure, links, duplicates and unsupported claims.",
          "Review: a person approves, edits or rejects the draft.",
          "Publish and measure: release the page, then feed the results into the next brief.",
        ],
      },
      {
        heading: "What is agentic SEO?",
        paragraphs: [
          "Agentic SEO is the use of AI agents that plan and carry out several SEO steps with tools, such as pulling search data, auditing pages and proposing changes, instead of answering one prompt at a time. It needs tighter limits than a fixed workflow, because the agent chooses its own steps: read-only access by default, a log of each action, and approval before anything is published.",
        ],
      },
    ],
    table: {
      heading: "What should you automate, and what should stay human?",
      intro:
        "Automate the work that can be checked. Keep a person where a mistake is public or hard to detect.",
      columns: ["Task", "Automate?", "Why"],
      rows: [
        ["Collecting search and analytics data", "Yes", "Structured, repeatable and easy to verify"],
        ["First drafts and variations", "Yes, with review", "Fast to produce, but facts can be wrong"],
        ["Link, metadata and duplicate checks", "Yes", "Clear pass or fail rules"],
        ["Choosing what to publish", "Assist only", "Needs strategy and knowledge of the audience"],
        ["Claims, numbers and quotes", "Human", "Errors damage trust and are hard to detect automatically"],
        ["Final approval", "Human", "Someone has to be accountable for the page"],
      ],
    },
    faq: [
      {
        question: "What is AI marketing automation?",
        answer:
          "AI marketing automation uses language models and agents to carry out marketing work such as research, drafting, checking and publishing, inside workflows that a person designs and reviews.",
      },
      {
        question: "How is it different from traditional marketing automation?",
        answer:
          "Traditional marketing automation follows fixed rules, such as sending an email two days after signup. AI marketing automation adds steps that work with unstructured input, such as summarizing research or drafting copy, so it also needs quality checks on the output.",
      },
      {
        question: "What is the difference between an AI workflow and an AI agent?",
        answer:
          "In an AI workflow, your code sets the order of the steps and a model does the work inside them. An AI agent chooses its own next step and which tools to use. Workflows are easier to test; agents suit tasks whose steps cannot be known in advance.",
      },
      {
        question: "How do AI workflows handle branching and conditionals?",
        answer:
          "Have the model return structured output, such as a score or a category from a fixed list, validate it, and let ordinary code choose the branch. Add a default path for invalid or uncertain results, usually a retry with a limit and then human review.",
      },
      {
        question: "How do you check AI-generated content before publishing?",
        answer:
          "Combine automated gates with a human decision. Code can test structure, length, links, metadata and duplication. A person should confirm the facts, the sources and whether the page says something useful.",
      },
    ],
    match: /automat|agentic|\bAI\b|content pipeline/i,
  },
  {
    slug: "growth-engineering",
    name: "Growth engineering",
    shortName: "Growth engineering",
    summary: "Use code, data and experiments to improve acquisition, activation and retention.",
    title: "Growth Engineering: Definition, Role and Playbooks",
    metaDescription:
      "Growth engineering is software engineering aimed at acquisition, activation and retention. Learn what growth engineers do, the skills, and playbooks to copy.",
    h1: "Growth engineering: definition, role and playbooks",
    definition:
      "Growth engineering is software engineering applied to growth. Growth engineers build, ship and measure changes to the product and its marketing systems, such as experiments, onboarding, SEO pages and automations, that move acquisition, activation, retention and revenue. The work is judged by its effect on a growth metric, not by features shipped.",
    sections: [
      {
        heading: "Why growth engineering matters to developers",
        paragraphs: [
          "Many growth problems are engineering problems: a slow signup, an event nobody tracks, a page type that could be generated from data the product already has. A developer who can find the constraint, ship a change and measure it does not have to wait for a handoff between teams.",
          "For a technical founder, growth engineering is a way to use the skill you already have to reach the first users.",
        ],
      },
      {
        heading: "What does a growth engineer do?",
        paragraphs: ["The work changes with the bottleneck. Common responsibilities are:"],
        list: [
          "Set up event tracking and make sure the numbers can be trusted.",
          "Design, ship and read the results of experiments.",
          "Improve signup, onboarding, referral and upgrade flows.",
          "Build acquisition systems such as programmatic SEO pages and free tools.",
          "Automate marketing and sales operations across internal and external tools.",
          "Remove failed experiments and turn the winners into maintained code.",
        ],
      },
      {
        heading: "What skills does a growth engineer need?",
        paragraphs: [
          "A growth engineer needs full-stack development, SQL and product analytics, a working knowledge of experiment design, and enough understanding of marketing channels to choose the right problem. Judgement about scope matters as much: the first version of an experiment should be the smallest change that can answer the question.",
        ],
      },
      {
        heading: "What are growth loops, experiment loops and distribution loops?",
        paragraphs: [
          "A growth loop is a system in which the output of one cycle, such as a new user or a published page, feeds the start of the next. Guides on this site also use two narrower terms. An experiment loop is the repeated cycle of hypothesis, change, measurement and decision. A distribution loop is the repeated process of publishing, sharing, measuring and improving content.",
        ],
      },
    ],
    table: {
      heading: "Growth engineering vs growth marketing vs product engineering",
      intro: "The roles overlap. The difference is the main tool and the measure of success.",
      columns: ["", "Growth engineering", "Growth marketing", "Product engineering"],
      rows: [
        ["Main tool", "Code and experiments", "Channels, campaigns and messaging", "Code and product design"],
        ["Typical work", "Onboarding tests, SEO systems, automations", "Ads, email, content, positioning", "Core features and reliability"],
        ["Measured by", "A growth metric", "Pipeline, signups, cost per customer", "Usage, quality and delivery"],
        ["Life of the work", "Often temporary until a test wins", "The length of the campaign", "Built to last"],
      ],
    },
    faq: [
      {
        question: "What does a growth engineer do?",
        answer:
          "A growth engineer runs experiments, builds onboarding and referral features, automates marketing workflows, sets up analytics, and ships SEO systems such as programmatic pages. The work is measured by a growth metric, not by features shipped.",
      },
      {
        question: "How is growth engineering different from growth hacking?",
        answer:
          "Growth hacking usually means quick marketing tactics. Growth engineering is the durable version: repeatable systems built in code, tested with data, and maintained like any other software.",
      },
      {
        question: "How much do growth engineers make?",
        answer:
          "There is no single figure. Pay depends on level, location and company stage. Because growth engineering is a software engineering role, the most useful comparison is current listings for software engineers at the same level and in the same market.",
      },
      {
        question: "How do growth engineers build repeatable workflows for AEO and SEO?",
        answer:
          "They treat content like software: a data source, templates, automated checks for metadata, links and duplicates, a review step, and measurement after release. Each cycle's results decide which pages to improve, merge or remove.",
      },
      {
        question: "Does a startup need a growth engineer?",
        answer:
          "Not before it has a product that some users keep using. At an early stage, a technical founder can do the work. A dedicated growth engineer makes sense when there is enough usage to measure changes and more promising tests than time to run them.",
      },
    ],
    match: /growth|experiment|distribution loop|execution playbook|onboarding|retention/i,
  },
];
