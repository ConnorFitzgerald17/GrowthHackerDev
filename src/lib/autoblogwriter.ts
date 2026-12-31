import "server-only";

import {
  NotFoundError,
  createAutoBlogWriterFromEnv,
  renderMarkdownToHtml,
  type BlogPost,
} from "@autoblogwriter/sdk";

import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { getModifiedDate } from "@/lib/structured-data";
import { getPrimaryTopic } from "@/lib/topics";
import type {
  BrandingPolicy,
  PostDetail,
  PostListingResult,
  PostMetadataResult,
  PostSummary,
} from "@/types/blog";

const DEFAULT_REVALIDATE_SECONDS = 300;
const ALL_POSTS_PAGE_SIZE = 50;
const MAX_POST_PAGES = 100;

function getClientConfigOrNull() {
  try {
    return createAutoBlogWriterFromEnv();
  } catch {
    return null;
  }
}

function toSummary(post: BlogPost): PostSummary {
  const hero = post.images?.hero;
  const heroImage = post.metadata?.heroImageUrl ?? hero?.url;

  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt ?? "",
    publishDate: post.publishedAt ?? post.updatedAt,
    updatedDate: post.updatedAt,
    readingTime: post.metadata?.readingTimeMinutes ?? 5,
    heroImage,
    heroImageSize:
      hero?.width && hero.height && hero.url === heroImage
        ? { width: hero.width, height: hero.height }
        : undefined,
    tags: post.categories ?? [],
  };
}

function toDetail(post: BlogPost): PostDetail {
  const summary = toSummary(post);

  return {
    ...summary,
    author: { name: site.author.name },
    markdown: post.content,
    wordCount: post.metadata?.wordCount,
    html: renderMarkdownToHtml(post.content),
    faq: post.faq?.items ?? [],
    relatedPosts:
      post.relatedPosts?.map((related) => ({
        slug: related.slug,
        title: related.title,
        excerpt: related.excerpt ?? "",
        publishDate: related.publishedAt ?? related.updatedAt,
        readingTime: 5,
        tags: related.categories ?? [],
      })) ?? [],
    metadata: {
      title: post.seo?.title ?? post.title,
      description: post.seo?.description ?? post.excerpt ?? "",
      ogImageUrl: post.metadata?.ogImageUrl,
    },
  };
}

export async function getPosts(options?: {
  cursor?: string;
  limit?: number;
}): Promise<PostListingResult> {
  const cfg = getClientConfigOrNull();
  if (!cfg) {
    return { posts: [], nextCursor: null };
  }

  try {
    const response = await cfg.client.getPosts({
      limit: options?.limit,
      cursor: options?.cursor,
      next: {
        revalidate: DEFAULT_REVALIDATE_SECONDS,
        tags: [cfg.tags.posts],
      },
    });

    return {
      posts: response.posts.map(toSummary),
      nextCursor: response.nextCursor ?? null,
      total: response.pagination?.total,
      totalPages: response.pagination?.totalPages,
    };
  } catch {
    return { posts: [], nextCursor: null };
  }
}

/** Every published post, newest first as the API returns them. */
export async function getAllPosts(): Promise<PostSummary[]> {
  const posts: PostSummary[] = [];
  let cursor: string | undefined;

  for (let page = 0; page < MAX_POST_PAGES; page += 1) {
    const result = await getPosts({ cursor, limit: ALL_POSTS_PAGE_SIZE });
    posts.push(...result.posts);
    if (!result.nextCursor) {
      break;
    }
    cursor = result.nextCursor;
  }

  return posts;
}

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  const cfg = getClientConfigOrNull();
  if (!cfg) {
    return null;
  }

  try {
    const post = await cfg.client.getPostBySlug(slug, {
      next: {
        revalidate: DEFAULT_REVALIDATE_SECONDS,
        tags: [cfg.tags.post(slug)],
      },
    });

    if (!post) {
      return null;
    }

    return toDetail(post);
  } catch (error) {
    if (error instanceof NotFoundError) {
      return null;
    }
    return null;
  }
}

export async function getBrandingPolicy(): Promise<BrandingPolicy> {
  const cfg = getClientConfigOrNull();
  if (!cfg) {
    return { brandingRequired: false };
  }

  try {
    const response = await cfg.client.getPosts({
      limit: 1,
      next: {
        revalidate: DEFAULT_REVALIDATE_SECONDS,
        tags: [cfg.tags.posts],
      },
    });

    return {
      brandingRequired: Boolean(response.branding?.brandingRequired),
    };
  } catch {
    return { brandingRequired: false };
  }
}

export async function getPostMetadata(slug: string): Promise<PostMetadataResult> {
  const post = await getPostBySlug(slug);
  if (!post) {
    return {
      title: "Page not found",
      description: "This guide is missing or no longer published.",
    };
  }

  const image = post.metadata?.ogImageUrl ?? post.heroImage;

  return buildMetadata({
    // The layout template adds the brand, so drop it if the post title has it too.
    title: (post.metadata?.title || post.title).replace(/\s*\|\s*GrowthHackerDev\s*$/i, ""),
    description: post.metadata?.description || post.excerpt,
    path: `/blog/${slug}`,
    image: image
      ? {
          url: image,
          alt: post.title,
          ...(image === post.heroImage ? post.heroImageSize : {}),
        }
      : undefined,
    article: {
      publishedTime: post.publishDate,
      modifiedTime: getModifiedDate(post),
      section: getPrimaryTopic(post)?.name,
      tags: post.tags,
    },
    alternateTypes: { "text/markdown": `/blog/${slug}/md` },
  });
}

export function getCacheTags(): {
  posts: string;
  post: (slug: string) => string;
  sitemap: string;
  workspaceSlug: string;
} {
  const cfg = createAutoBlogWriterFromEnv();
  return {
    posts: cfg.tags.posts,
    post: cfg.tags.post,
    sitemap: cfg.tags.sitemap,
    workspaceSlug: cfg.workspaceSlug,
  };
}

export const __testables = {
  toSummary,
  toDetail,
};
