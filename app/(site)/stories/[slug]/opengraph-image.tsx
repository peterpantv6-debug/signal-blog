import { getAllPosts } from "@/lib/posts";
import { ogImage, ogSize } from "@/lib/og";

// One preview picture per published post, with its title, built at deploy time.
export const alt = "Signal story";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await getAllPosts()).find((p) => p.slug === slug);
  return ogImage({
    eyebrow: post ? `${post.category}  /  ${post.minutes} MIN READ` : "THE SIGNAL JOURNAL",
    title: post?.title ?? "Signal",
  });
}
