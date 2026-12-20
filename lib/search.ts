// Site search: the shape of the search index and the matching. Safe in client components.
// The index is built from content/posts by app/search-index.json/route.ts.
import type { Story } from "./stories";

/** One post in the search index: its card data plus the plain text of its body. */
export type SearchEntry = Story & { text: string };

/** Lower case, accents removed, so "Café" matches "cafe". */
export const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");

/** The words of a query, normalized, without duplicates. */
export const queryWords = (query: string) => [...new Set(normalize(query).split(/[^a-z0-9]+/).filter(Boolean))];

/**
 * Posts that contain every word of the query (as the start of a word, so "learn" finds
 * "learning"), best first: a hit in the title counts most, then the summary, topic and
 * category, then the body. Ties keep the index order, which is newest first.
 */
export function searchPosts(entries: SearchEntry[], query: string): SearchEntry[] {
  const words = queryWords(query);
  if (words.length === 0) return [];
  const starts = (field: string, word: string) => new RegExp(`(^|[^a-z0-9])${word}`).test(field);

  return entries
    .map((entry) => {
      const title = normalize(entry.title);
      const summary = normalize(`${entry.summary} ${entry.category} ${entry.topic}`);
      const body = normalize(entry.text);
      let score = 0;
      for (const word of words) {
        if (starts(title, word)) score += 10;
        else if (starts(summary, word)) score += 4;
        else if (starts(body, word)) score += 1;
        else return null;
      }
      return { entry, score };
    })
    .filter((hit): hit is { entry: SearchEntry; score: number } => hit !== null)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.entry);
}
