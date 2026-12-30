import type { BreadcrumbItem } from "@/components/breadcrumbs";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import { getPrimaryTopic } from "@/lib/topics";
import type { PostDetail, PostSummary } from "@/types/blog";

export type JsonLdNode = Record<string, unknown>;
export type FaqItem = { question: string; answer: string };

const id = (path: string, fragment: string) =>
  `${path === "/" ? `${absoluteUrl("/")}/` : absoluteUrl(path)}#${fragment}`;
const ref = (value: string) => ({ "@id": value });

export const organizationId = () => id("/", "organization");
export const websiteId = () => id("/", "website");

export function buildGraph(...nodes: Array<JsonLdNode | null>): JsonLdNode {
  return { "@context": "https://schema.org", "@graph": nodes.filter(Boolean) };
}

/** Organization and WebSite. Every page carries these; page graphs refer to their ids. */
export function buildSiteGraph(): JsonLdNode {
  const organization: JsonLdNode = {
    "@type": "Organization",
    "@id": organizationId(),
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(site.logo.path),
      width: site.logo.width,
      height: site.logo.height,
    },
    ...(site.profiles.length > 0 ? { sameAs: site.profiles } : {}),
    ...(site.contactEmail ? { email: site.contactEmail } : {}),
  };

  const website: JsonLdNode = {
    "@type": "WebSite",
    "@id": websiteId(),
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    inLanguage: site.language,
    publisher: ref(organizationId()),
  };

  return buildGraph(organization, website);
}

export function buildWebPage(options: {
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "Blog";
  path: string;
  name: string;
  description: string;
  extra?: JsonLdNode;
}): JsonLdNode {
  const { type = "WebPage", path, name, description, extra } = options;
  return {
    "@type": type,
    "@id": id(path, type === "Blog" ? "blog" : "webpage"),
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: site.language,
    isPartOf: ref(websiteId()),
    publisher: ref(organizationId()),
    ...extra,
  };
}

/** Takes the same items as the visible breadcrumb. The last one is the current page. */
export function buildBreadcrumbList(items: BreadcrumbItem[], currentPath: string): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    "@id": id(currentPath, "breadcrumb"),
    itemListElement: [{ label: "Home", href: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href ?? currentPath),
    })),
  };
}

export function buildPostList(posts: PostSummary[], path: string): JsonLdNode | null {
  if (posts.length === 0) {
    return null;
  }
  return {
    "@type": "ItemList",
    "@id": id(path, "guides"),
    itemListElement: posts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/blog/${post.slug}`),
      name: post.title,
    })),
  };
}

/** Only pass questions that are visible on the page. */
export function buildFaqPage(items: FaqItem[], path: string): JsonLdNode | null {
  if (items.length === 0) {
    return null;
  }
  return {
    "@type": "FAQPage",
    "@id": id(path, "faq"),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function buildBlogPosting(post: PostDetail, sources: string[] = []): JsonLdNode {
  const path = `/blog/${post.slug}`;
  const topic = getPrimaryTopic(post);
  return {
    "@type": "BlogPosting",
    "@id": id(path, "article"),
    headline: post.title.slice(0, 110),
    description: post.metadata?.description || post.excerpt,
    url: absoluteUrl(path),
    mainEntityOfPage: ref(absoluteUrl(path)),
    datePublished: post.publishDate,
    dateModified: getModifiedDate(post),
    author: {
      "@type": "Organization",
      "@id": id(site.author.path, "team"),
      name: site.author.name,
      url: absoluteUrl(site.author.path),
    },
    publisher: ref(organizationId()),
    isPartOf: ref(websiteId()),
    inLanguage: site.language,
    ...(post.heroImage
      ? {
          image: {
            "@type": "ImageObject",
            url: post.heroImage,
            ...(post.heroImageSize ?? {}),
          },
        }
      : {}),
    ...(topic ? { articleSection: topic.name } : {}),
    ...(post.tags.length > 0 ? { keywords: post.tags } : {}),
    ...(post.wordCount ? { wordCount: post.wordCount } : {}),
    ...(sources.length > 0 ? { citation: sources } : {}),
  };
}

/** The update date when it is valid and later than publication, else the publish date. */
export function getModifiedDate(post: PostSummary): string {
  const updated = Date.parse(post.updatedDate ?? "");
  return updated > Date.parse(post.publishDate) ? post.updatedDate! : post.publishDate;
}
