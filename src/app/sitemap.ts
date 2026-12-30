import type { MetadataRoute } from "next";

import { topics } from "@/content/topics";
import { getAllPosts } from "@/lib/autoblogwriter";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import { getModifiedDate } from "@/lib/structured-data";

const STATIC_PATHS = [
  "/",
  "/blog",
  ...topics.map((topic) => `/topics/${topic.slug}`),
  "/glossary",
  "/about",
  "/newsletter",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();

  return [
    ...STATIC_PATHS.map((path) => ({
      url: absoluteUrl(path),
      lastModified: site.contentUpdated,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: getModifiedDate(post),
    })),
  ];
}
