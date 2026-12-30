import { getSiteUrl } from "@/lib/env";

/** Plain text of the simple, escaped HTML that AutoBlogWriter emits. */
export function htmlToText(content: string): string {
  return content
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}

/** External links used in an article, once each. Skips this site and the sponsor. */
export function getExternalLinks(html: string): Array<{ url: string; label: string }> {
  const ownHost = new URL(getSiteUrl()).hostname;
  const links = new Map<string, string>();

  for (const [, href, content] of html.matchAll(/<a href="([^"]+)"[^>]*>(.*?)<\/a>/g)) {
    // The renderer escapes link targets twice.
    const url = htmlToText(htmlToText(href));
    if (!/^https?:\/\//.test(url) || !URL.canParse(url)) {
      continue;
    }
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host === ownHost || host === "growthhackerdev.com" || host === "autoblogwriter.app") {
      continue;
    }
    if (!links.has(url)) {
      links.set(url, htmlToText(content) || host);
    }
  }

  return Array.from(links, ([url, label]) => ({ url, label }));
}
