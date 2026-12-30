import { getPostBySlug } from "@/lib/autoblogwriter";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import { getModifiedDate } from "@/lib/structured-data";

type RouteContext = { params: Promise<{ slug: string }> };

/** Markdown version of a post for agents and readers. The HTML page stays canonical. */
export async function GET(_request: Request, { params }: RouteContext): Promise<Response> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post?.markdown) {
    return new Response("Not found\n", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const url = absoluteUrl(`/blog/${post.slug}`);
  // The title is printed once, above the byline.
  const body = post.markdown.trim().replace(/^#\s[^\n]*\n*/, "");
  const faq = (post.faq ?? []).flatMap((item) => [`### ${item.question}`, "", item.answer, ""]);

  const markdown = [
    `# ${post.title}`,
    "",
    `By ${site.author.name}. Published ${post.publishDate.slice(0, 10)}, updated ${getModifiedDate(post).slice(0, 10)}.`,
    `Source: ${url}`,
    "",
    body,
    "",
    ...(faq.length > 0 ? ["## Frequently asked questions", "", ...faq] : []),
  ].join("\n");

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "s-maxage=300, stale-while-revalidate=300",
      Link: `<${url}>; rel="canonical"`,
    },
  });
}
