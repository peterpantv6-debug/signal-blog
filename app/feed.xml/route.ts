import Markdoc, { Tag, type RenderableTreeNode } from "@markdoc/markdoc";
import { getAllPosts } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import { storyHref, topicLabel } from "@/lib/stories";

// Served at /feed.xml: an RSS 2.0 feed of every published post, newest first, with the
// whole article in each item so feed readers can show it in full. Drafts and scheduled
// posts are left out by getAllPosts. Like the sitemap, it is rebuilt on each deploy and
// at most once an hour after, so a scheduled post joins the feed on its day.
export const dynamic = "force-static";
export const revalidate = 3600;

/** How many of the newest posts the feed carries. */
const FEED_LIMIT = 20;

const escapeXml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/** "2026-12-19" as an RFC 822 date at midnight UTC, the form RSS asks for. */
const rssDate = (date: string) => new Date(`${date}T00:00:00Z`).toUTCString();

const absolute = (url: string) => (url.startsWith("/") ? `${SITE_URL}${url}` : url);

/**
 * A copy of the body ready for plain HTML: React's className becomes class, and links and
 * pictures that point inside the site get the full address, since a feed reader shows the
 * article away from the site. The cached tree itself is left as it is.
 */
function forFeed(node: RenderableTreeNode): RenderableTreeNode {
  if (!Tag.isTag(node)) return node;
  const { className, ...rest } = node.attributes as Record<string, unknown>;
  const attributes: Record<string, unknown> = { ...rest };
  if (className) attributes.class = className;
  for (const key of ["href", "src"]) {
    if (typeof attributes[key] === "string") attributes[key] = absolute(attributes[key] as string);
  }
  return new Tag(node.name, attributes, node.children.map(forFeed));
}

/** Keeps "]]>" in an article from ending the CDATA block early. */
const cdata = (html: string) => `<![CDATA[${html.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;

export async function GET() {
  const posts = (await getAllPosts()).slice(0, FEED_LIMIT);
  const feedUrl = `${SITE_URL}/feed.xml`;
  const newest = posts.map((p) => p.updatedDate || p.publishedDate).filter(Boolean).sort().at(-1);

  const items = posts
    .map((post) => {
      const url = `${SITE_URL}${storyHref(post.slug)}`;
      const html = Markdoc.renderers.html(post.body.map(forFeed));
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        post.publishedDate ? `      <pubDate>${rssDate(post.publishedDate)}</pubDate>` : "",
        `      <dc:creator>${escapeXml(post.author || SITE_NAME)}</dc:creator>`,
        `      <category>${escapeXml(topicLabel(post.topic))}</category>`,
        `      <description>${escapeXml(post.summary)}</description>`,
        `      <content:encoded>${cdata(html)}</content:encoded>`,
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(`${SITE_NAME} — ${SITE_TAGLINE}`)}</title>
    <link>${SITE_URL}/</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en-us</language>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${newest ? `    <lastBuildDate>${rssDate(newest)}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
