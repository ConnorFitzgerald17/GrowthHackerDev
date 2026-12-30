import type { ReactNode } from "react";

import { CodeTools } from "@/components/code-tools";
import { htmlToText } from "@/lib/html";

type ArticleBodyProps = {
  html: string;
  title: string;
  children?: ReactNode;
};

// AutoBlogWriter emits bare heading tags, escaped text and inline markup.
// Keep the original markup in the article and use plain text for navigation.
function prepareArticle(html: string, title: string) {
  const sections: { id: string; label: string }[] = [];
  let level = 1;
  const body = html.trim()
    .replace(/<h([1-6])>(.*?)<\/h\1>/g, (_, rank, content, offset) => {
      const label = htmlToText(content);
      if (offset === 0 && rank === "1" && label === title.trim()) return "";

      level = Math.min(level + 1, Math.max(2, Number(rank)));
      if (level !== 2 || !label) return `<h${level}>${content}</h${level}>`;

      const id = `section-${sections.length + 1}`;
      sections.push({ id, label });
      return `<h2 id="${id}">${content}</h2>`;
    })
    .replace(/<pre><code(?: class="language-([\w.+#-]+)")?>([\s\S]*?)<\/code><\/pre>/g,
      (block, language) =>
        '<div class="ghd-code"><div class="ghd-code-bar">' +
        '<span>' + (language ?? "Code") + '</span>' +
        '<button type="button" disabled data-copy-code aria-live="polite">Copy code</button></div>' +
        block + '</div>',
    )
    .replace(/<(pre|table)>/g, '<$1 tabindex="0">')
    .replace(/<img /g, '<img loading="lazy" decoding="async" ')
    .replace(
      /(<a href="https?:\/\/(?:www\.)?autoblogwriter\.app[^"]*" target="_blank" rel=")noreferrer"/g,
      '$1sponsored noopener"',
    );

  return { body, sections };
}

export function ArticleBody({ html, title, children }: ArticleBodyProps) {
  const { body, sections } = prepareArticle(html, title);
  const showContents = sections.length > 1;
  const prose = <div className="ghd-post-content" dangerouslySetInnerHTML={{ __html: body }} />;

  const links = (
    <ol>
      {sections.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`}>{label}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className={showContents ? "grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16" : ""}>
      {showContents && (
        <nav aria-label="On this page" className="ghd-toc">
          <details>
            <summary>On this page</summary>
            {links}
          </details>
          <div>
            <p className="ghd-eyebrow">On this page</p>
            {links}
          </div>
        </nav>
      )}

      <div className="mx-auto w-full min-w-0 max-w-[68ch] text-lg lg:col-start-1 lg:row-start-1">
        {body.includes("data-copy-code") ? <CodeTools>{prose}</CodeTools> : prose}
        {children}
      </div>
    </div>
  );
}
