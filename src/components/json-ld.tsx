import type { JsonLdNode } from "@/lib/structured-data";

/** Escapes "<" so post text such as "</script>" cannot close the tag early. */
export function JsonLd({ data }: { data: JsonLdNode }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
