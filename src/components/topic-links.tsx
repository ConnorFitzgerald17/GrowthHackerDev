import Link from "next/link";

import { topics } from "@/content/topics";

/** A compact reading list on phones and a horizontal set of links when space allows. */
export function TopicLinks({ exclude }: { exclude?: string }) {
  return (
    <ul className="divide-y divide-line sm:flex sm:flex-wrap sm:gap-x-6 sm:divide-y-0">
      {topics
        .filter((topic) => topic.slug !== exclude)
        .map((topic) => (
          <li key={topic.slug}>
            <Link href={`/topics/${topic.slug}`} className="ghd-link w-full justify-between sm:w-auto">
              {topic.name}
              <span aria-hidden="true" className="sm:hidden">→</span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
