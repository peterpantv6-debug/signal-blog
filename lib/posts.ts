// Reads blog posts from content/posts at build time. Server only: it uses the file system.
//
// Each post is a Markdown (.md) or Markdoc (.mdoc) file whose name is the URL slug,
// with frontmatter on top and the body below. Any editor that writes these files
// (Keystatic, Decap, TinaCMS, or plain GitHub edits) shows up on the site after a deploy.
import fs from "node:fs";
import path from "node:path";
import React from "react";
import Markdoc, { Tag, type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import type { Story, Topic } from "./stories";

const POSTS_DIR = path.join(process.cwd(), "content/posts");
const EXTENSIONS = [".mdoc", ".md"];
const TOPIC_KEYS: Topic[] = ["ai", "digital", "creativity"];

export type Post = Story & {
  /** Markdoc render tree of the body, without the outer <article>. */
  body: RenderableTreeNode[];
  /** The post's level-2 headings, for the "On this page" list. */
  headings: { id: string; label: string }[];
};

// Frontmatter here is flat `key: value` lines, which is what Keystatic and the other
// editors write for this schema. Quoted values are unwrapped.
function parseFrontmatter(raw: string): Record<string, string> {
  const data: Record<string, string> = {};
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!match) continue;
    let value = match[2].trim();
    if (value.length >= 2 && ((value[0] === '"' && value.endsWith('"')) || (value[0] === "'" && value.endsWith("'")))) {
      const quote = value[0];
      value = value.slice(1, -1);
      value = quote === '"' ? value.replace(/\\"/g, '"').replace(/\\\\/g, "\\") : value.replace(/''/g, "'");
    }
    data[match[1]] = value;
  }
  return data;
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const textOf = (node: RenderableTreeNode): string =>
  typeof node === "string" ? node : Tag.isTag(node) ? node.children.map(textOf).join("") : "";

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

function readPost(file: string): Post {
  const ext = path.extname(file);
  const slug = path.basename(file, ext);
  const source = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const ast = Markdoc.parse(source);
  const fm = parseFrontmatter((ast.attributes.frontmatter as string | undefined) ?? "");

  const tree = Markdoc.transform(ast, markdocConfig);
  const body = Tag.isTag(tree) ? tree.children : [tree];

  // The first paragraph is the large lede, as in the design.
  const first = body.find((n) => Tag.isTag(n) && n.name === "p");
  if (Tag.isTag(first)) first.attributes.className = "lede";

  const headings = body
    .filter((n): n is Tag => Tag.isTag(n) && n.name === "h2")
    .map((n) => ({ id: String(n.attributes.id), label: textOf(n) }));

  const topic = TOPIC_KEYS.includes(fm.topic as Topic) ? (fm.topic as Topic) : "ai";
  const minutes = Number.parseInt(fm.minutes ?? "", 10);

  return {
    slug,
    title: fm.title || slug,
    summary: fm.summary ?? "",
    category: (fm.category || "PERSPECTIVES").toUpperCase(),
    topic,
    minutes: Number.isFinite(minutes) && minutes > 0 ? minutes : 1,
    publishedDate: fm.publishedDate || fm.date || "",
    body,
    headings,
  };
}

/** All posts, oldest first. */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => EXTENSIONS.includes(path.extname(f)))
    .map(readPost)
    .sort((a, b) => a.publishedDate.localeCompare(b.publishedDate) || a.slug.localeCompare(b.slug));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

/** Card data only, without the body, so it can be passed to client components. */
export function getAllStories(): Story[] {
  return getAllPosts().map(({ body: _body, headings: _headings, ...story }) => story);
}

export function renderBody(post: Post) {
  return Markdoc.renderers.react(post.body, React);
}
