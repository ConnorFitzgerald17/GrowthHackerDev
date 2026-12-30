import type { Metadata } from "next";
import Link from "next/link";

import { TopicLinks } from "@/components/topic-links";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist or has moved.",
};

export default function NotFound() {
  return (
    <main className="ghd-shell flex min-h-[60svh] flex-col items-start justify-center py-16">
      <p className="ghd-eyebrow">404</p>
      <h1 className="ghd-title mt-5">Page not found</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-muted sm:text-lg">
        This page does not exist, or it has moved or been removed. Try the blog, or start with a
        topic.
      </p>
      <Link href="/blog" className="ghd-button mt-8">
        Browse all guides
      </Link>
      <nav aria-label="Topics" className="mt-8 w-full border-t border-line sm:pt-3">
        <TopicLinks />
      </nav>
    </main>
  );
}
