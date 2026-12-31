import { topics } from "@/content/topics";
import { getAllPosts } from "@/lib/autoblogwriter";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import { getPrimaryTopic, pickStarterGuides } from "@/lib/topics";
import type { PostSummary } from "@/types/blog";

const linkText = (text: string) => text.replace(/\s+/g, " ").replace(/([[\]])/g, "\\$1");

function guideLine(post: PostSummary): string {
  const url = absoluteUrl(`/blog/${post.slug}`);
  const summary = post.excerpt.replace(/\s+/g, " ").trim();
  return `- [${linkText(post.title)}](${url}): ${summary ? `${summary} ` : ""}([Markdown](${url}/md))`;
}

export async function GET(): Promise<Response> {
  const posts = await getAllPosts();
  const starters = pickStarterGuides(posts);

  const groups = [
    ...topics.map((topic) => ({
      name: topic.name,
      posts: posts.filter((post) => getPrimaryTopic(post)?.slug === topic.slug),
    })),
    { name: "Other guides", posts: posts.filter((post) => !getPrimaryTopic(post)) },
  ].filter((group) => group.posts.length > 0);

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Published by ${site.author.name}. Articles are produced with AutoBlogWriter, an AI content tool. Details: ${absoluteUrl("/about")}`,
    "",
    "## Topics",
    "",
    ...topics.map(
      (topic) => `- [${topic.name}](${absoluteUrl(`/topics/${topic.slug}`)}): ${topic.summary}`,
    ),
    "",
    ...(starters.length > 0 ? ["## Start here", "", ...starters.map(guideLine), ""] : []),
    ...(groups.length > 0
      ? [
          "## All guides",
          "",
          ...groups.flatMap((group) => [`### ${group.name}`, "", ...group.posts.map(guideLine), ""]),
        ]
      : []),
    "## About",
    "",
    `- [About ${site.name}](${absoluteUrl("/about")}): Who publishes the site and how guides are made.`,
    `- [Glossary](${absoluteUrl("/glossary")}): Short definitions of growth engineering, SEO and AEO terms.`,
    `- [Newsletter](${absoluteUrl("/newsletter")}): Waitlist for the newsletter, which has not launched yet.`,
    `- [RSS feed](${absoluteUrl("/rss.xml")}): New guides.`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "s-maxage=300, stale-while-revalidate=300",
    },
  });
}
