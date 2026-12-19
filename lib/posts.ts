// Reads blog posts from content/posts at build time, through Keystatic's reader.
// Server only: it uses the file system.
//
// Each post is a Markdoc (.mdoc) file whose name is the URL slug, with frontmatter
// on top and the body below. Saving a post in Keystatic (or editing the file on
// github.com) changes the site on the next deploy.
import React, { cache } from "react";
import Markdoc, { Tag, type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../keystatic.config";
import type { SearchEntry } from "./search";
import type { Story, Topic } from "./stories";

const reader = createReader(process.cwd(), keystaticConfig);

export type Post = Story & {
  /** The author's name from Keystatic, or "" for the default byline ("Signal"). */
  author: string;
  /** Markdoc render tree of the body, without the outer <article>. */
  body: RenderableTreeNode[];
  /** The post's level-2 headings, for the "On this page" list. */
  headings: { id: string; label: string }[];
};

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const textOf = (node: RenderableTreeNode): string =>
  typeof node === "string" ? node : Tag.isTag(node) ? node.children.map(textOf).join("") : "";

/** Words a minute used for the automatic reading time. */
const WORDS_PER_MINUTE = 230;

/** Reading time from the body's word count, rounded up, at least 1 minute. */
export function readingMinutes(body: RenderableTreeNode[]): number {
  const words = body.map((n) => textOf(n)).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

const markdocConfig: Config = {
  nodes: {
    heading: {
      children: ["inline"],
      attributes: { level: { type: Number, required: true } },
      transform(node: Node, config: Config) {
        const children = node.transformChildren(config);
        const level = node.attributes.level as number;
        return new Tag(`h${level}`, { id: slugify(children.map(textOf).join("")) }, children);
      },
    },
  },
};

/** Today's date as YYYY-MM-DD in UTC, the day a scheduled post goes live. */
const todayUtc = () => new Date().toISOString().slice(0, 10);

/** A post is live once its published date has come (a post with no date is live straight away). */
export const isLive = (publishedDate: string | null | undefined, today = todayUtc()) =>
  !publishedDate || publishedDate <= today;

/**
 * All published posts, newest first by published date. Posts with "Draft" ticked in Keystatic
 * (draft: true in the file) are left out everywhere: cards, pages and the sitemap, and so are
 * posts dated in the future (scheduled) until their day comes, in UTC. The site's pages rebuild
 * themselves every hour (`revalidate` in app/(site)/layout.tsx), so a scheduled post appears
 * within an hour of midnight UTC on its date, with no new deploy.
 * Cached per request and per build worker.
 */
export const getAllPosts = cache(async (): Promise<Post[]> => {
  // Drafts are left out, and so are scheduled posts whose published date is still ahead.
  const today = todayUtc();
  const entries = (await reader.collections.posts.all()).filter(
    ({ entry }) => !entry.draft && isLive(entry.publishedDate, today),
  );
  const posts = await Promise.all(
    entries.map(async ({ slug, entry }): Promise<Post> => {
      const { node } = await entry.content();
      const tree = Markdoc.transform(node as unknown as Node, markdocConfig);
      const body = Tag.isTag(tree) ? tree.children : [tree];

      // The first paragraph is the large lede, as in the design.
      const first = body.find((n) => Tag.isTag(n) && n.name === "p");
      if (Tag.isTag(first)) first.attributes.className = "lede";

      const headings = body
        .filter((n): n is Tag => Tag.isTag(n) && n.name === "h2")
        .map((n) => ({ id: String(n.attributes.id), label: textOf(n) }));

      return {
        slug,
        title: entry.title || slug,
        summary: entry.summary,
        category: (entry.category || "PERSPECTIVES").toUpperCase(),
        topic: entry.topic as Topic,
        // The Keystatic box wins when it is filled in; otherwise count the words.
        minutes: entry.minutes && entry.minutes > 0 ? entry.minutes : readingMinutes(body),
        publishedDate: entry.publishedDate ?? "",
        updatedDate: entry.updatedDate ?? "",
        coverImage: entry.coverImage ?? null,
        author: entry.author.trim(),
        featured: entry.featured,
        featureText: entry.featureText || entry.summary,
        body,
        headings,
      };
    }),
  );
  return posts.sort((a, b) => b.publishedDate.localeCompare(a.publishedDate) || a.slug.localeCompare(b.slug));
});

/** Card data only, without the body, so it can be passed to client components. */
export async function getAllStories(): Promise<Story[]> {
  return (await getAllPosts()).map(({ body: _body, headings: _headings, author: _author, ...story }) => story);
}

/** Every published post for site search: card data plus the body as plain text. */
export async function getSearchIndex(): Promise<SearchEntry[]> {
  return (await getAllPosts()).map(({ body, headings: _headings, author: _author, ...story }) => ({
    ...story,
    text: body.map((n) => textOf(n)).join(" ").replace(/\s+/g, " ").trim(),
  }));
}

export function renderBody(post: Post) {
  return Markdoc.renderers.react(post.body, React);
}
