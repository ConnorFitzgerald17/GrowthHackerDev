import type { Metadata } from "next";

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  publishDate: string;
  updatedDate?: string;
  readingTime: number;
  heroImage?: string;
  heroImageSize?: { width: number; height: number };
  tags: string[];
};

export type PostDetail = PostSummary & {
  author?: { name: string };
  html?: string;
  markdown?: string;
  wordCount?: number;
  faq?: Array<{ question: string; answer: string }>;
  relatedPosts?: PostSummary[];
  metadata?: {
    title?: string;
    description?: string;
    ogImageUrl?: string;
  };
};

export type BrandingPolicy = {
  brandingRequired: boolean;
};

export type PostListingResult = {
  posts: PostSummary[];
  nextCursor?: string | null;
  /** Published posts across all pages, when the API reports it. */
  total?: number;
  totalPages?: number;
};

export type PostMetadataResult = Metadata;

export type AutoBlogWriterWebhookPayload = {
  workspaceSlug: string;
  postSlug: string | null;
  event: string;
  ts: string;
};
