import Link from "next/link";

import { formatPublishDate } from "@/lib/format";
import type { PostSummary } from "@/types/blog";

type PostCardProps = {
  post: PostSummary;
  isFeatured?: boolean;
  position?: number;
};

export function PostCard({ post, isFeatured = false, position }: PostCardProps) {
  return (
    <article className={isFeatured ? "ghd-post-card py-6 sm:py-8" : "ghd-post-card"}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs leading-5 text-muted">
          {position !== undefined && (
            <span aria-hidden="true" className="font-semibold text-accent">
              {String(position).padStart(2, "0")}
            </span>
          )}
          <time dateTime={post.publishDate}>{formatPublishDate(post.publishDate)}</time>
          {post.readingTime > 0 && <span>{post.readingTime} min read</span>}
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="size-5 shrink-0 text-accent"
        >
          <path d="M4 16 16 4M5 4h11v11" />
        </svg>
      </div>

      <h3 className={isFeatured ? "text-3xl sm:text-4xl" : "text-2xl"}>
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>

      {post.excerpt && (
        <p className="mt-3 line-clamp-3 text-base leading-relaxed text-muted">{post.excerpt}</p>
      )}

      {post.tags.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-2 pt-6">
          {post.tags.slice(0, 3).map((tag) => (
            <li key={tag} className="rounded-sm bg-surface-alt px-2 py-1 font-mono text-xs text-muted">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
