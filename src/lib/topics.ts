import { topics, type Topic } from "@/content/topics";
import type { PostSummary } from "@/types/blog";

type Classifiable = Pick<PostSummary, "title" | "tags">;

export function getTopic(slug: string): Topic | undefined {
  return topics.find((topic) => topic.slug === slug);
}

/** `topics` is ordered from most to least specific, so the first match wins. */
export function getTopicForText(text: string): Topic | undefined {
  return topics.find((topic) => topic.match.test(text));
}

/** The one hub a post belongs to. Titles are more precise than tags, so they go first. */
export function getPrimaryTopic(post: Classifiable): Topic | undefined {
  return getTopicForText(post.title) ?? getTopicForText(post.tags.join(", "));
}

/** Every guide a hub should list, in the order given (newest first from the API). */
export function getPostsForTopic<T extends Classifiable>(posts: T[], topic: Topic): T[] {
  return posts.filter(
    (post) => topic.match.test(post.title) || getPrimaryTopic(post)?.slug === topic.slug,
  );
}

/** One guide per topic, skipping posts the page already shows. */
export function pickStarterGuides<T extends PostSummary>(
  posts: T[],
  alreadyShown: PostSummary[] = [],
): T[] {
  const shown = new Set(alreadyShown.map((post) => post.slug));
  return topics.flatMap((topic) => {
    const guide = posts.find(
      (post) => !shown.has(post.slug) && getPrimaryTopic(post)?.slug === topic.slug,
    );
    return guide ? [guide] : [];
  });
}
