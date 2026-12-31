import RSS from "rss";

import { getAllPosts, getPostBySlug } from "@/lib/autoblogwriter";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

/** Newest posts carry the full article. Each one costs an API read, so older ones do not. */
const FULL_CONTENT_ITEMS = 20;

export async function GET(): Promise<Response> {
  const posts = (await getAllPosts()).slice(0, 100);
  const details = await Promise.all(
    posts.slice(0, FULL_CONTENT_ITEMS).map((post) => getPostBySlug(post.slug)),
  );

  const feed = new RSS({
    title: site.name,
    description: site.description,
    site_url: absoluteUrl("/"),
    feed_url: absoluteUrl("/rss.xml"),
    language: site.language,
  });

  posts.forEach((post, index) => {
    const html = details[index]?.html;
    const url = absoluteUrl(`/blog/${post.slug}`);

    feed.item({
      title: post.title,
      description: post.excerpt,
      url,
      guid: url,
      author: site.author.name,
      date: post.publishDate,
      categories: post.tags,
      enclosure: post.heroImage ? { url: post.heroImage } : undefined,
      custom_elements: html ? [{ "content:encoded": { _cdata: html } }] : [],
    });
  });

  return new Response(feed.xml({ indent: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "s-maxage=300, stale-while-revalidate=300",
    },
  });
}
