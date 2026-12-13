import { getCollection, type CollectionEntry } from "astro:content";
import { CATEGORIES } from "./categories";
import { postFilter } from "@/utils/postFilter";

export type Post = CollectionEntry<"posts">;

const TZ = "Asia/Jakarta";
const dayKeyFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

/** `YYYY-MM-DD` in the site timezone. */
export function dayKey(date: Date): string {
  return dayKeyFormat.format(date);
}

/** `7 Apr`, deterministic and timezone-safe. */
export function formatDayMonth(date: Date): string {
  const [, month, day] = dayKey(date).split("-");
  return `${Number(day)} ${MONTHS[Number(month) - 1]}`;
}

/** Newest first by publish date (not by modification date). */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("posts");
  return posts
    .filter(postFilter)
    .sort(
      (a, b) => b.data.pubDatetime.getTime() - a.data.pubDatetime.getTime()
    );
}

export function groupByYear(posts: Post[]): [string, Post[]][] {
  const groups = new Map<string, Post[]>();
  for (const post of posts) {
    const year = dayKey(post.data.pubDatetime).slice(0, 4);
    const list = groups.get(year) ?? [];
    list.push(post);
    groups.set(year, list);
  }
  return [...groups.entries()];
}

export function readingMinutes(post: Post): number {
  const words = (post.body ?? "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function categoryName(slug: string): string {
  return CATEGORIES.find(category => category.slug === slug)?.name ?? slug;
}

export function categoriesWithCounts(posts: Post[]) {
  return CATEGORIES.map(category => ({
    ...category,
    count: posts.filter(post => post.data.tags.includes(category.slug)).length,
  })).filter(category => category.count > 0);
}

// Tags shared by most posts say little about topic; they only break ties.
const GENERIC_TAGS = new Set(["laravel", "php", "dasar"]);

export function relatedPosts(post: Post, all: Post[], limit = 3): Post[] {
  return all
    .filter(candidate => candidate.id !== post.id)
    .map(candidate => ({
      candidate,
      score: candidate.data.tags
        .filter(tag => post.data.tags.includes(tag))
        .reduce((sum, tag) => sum + (GENERIC_TAGS.has(tag) ? 0.1 : 1), 0),
    }))
    .filter(({ score }) => score >= 1)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}
