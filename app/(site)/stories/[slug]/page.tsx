import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleToc from "@/components/ArticleToc";
import CopyLinkButton from "@/components/CopyLinkButton";
import { ArticleHeroIllustration } from "@/components/Illustrations";
import StoryCard from "@/components/StoryCard";
import { getAllPosts, renderBody } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { storyHref, topicLabel } from "@/lib/stories";

type Props = { params: Promise<{ slug: string }> };

// Every post is built ahead of time from content/posts; unknown slugs are a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getAllPosts()).find((p) => p.slug === slug);
  if (!post) return {};
  const title = post.title.replace(/[.]$/, "");
  return {
    title,
    description: post.summary,
    alternates: { canonical: storyHref(post.slug) },
    // A page's openGraph replaces the layout's, so siteName and locale are repeated here.
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "en_US",
      title,
      description: post.summary,
      url: storyHref(post.slug),
      publishedTime: post.publishedDate || undefined,
      section: post.category,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const posts = await getAllPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const post = posts[index];
  const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(new URL(storyHref(post.slug), SITE_URL).href)}`;

  // "Keep exploring" shows the next three posts, wrapping around.
  const related = Array.from({ length: Math.min(3, posts.length - 1) }, (_, i) => posts[(index + 1 + i) % posts.length]);

  return (
    <>
      <article>
        <section className="article-head">
          <div className="wrap">
            <Link className="back" href="/stories">{"←  ALL STORIES"}</Link>
            <p className="eyebrow">{`${post.category}   /   ${topicLabel(post.topic).toUpperCase()}`}</p>
            <h1>{post.title}</h1>
            {post.summary && <p className="dek">{post.summary}</p>}
            <div className="meta">
              <strong>BY SIGNAL</strong><i>•</i><span>{`${post.minutes} MIN READ`}</span><i>•</i><span>{post.category}</span>
            </div>
          </div>
        </section>

        <section className="article-art">
          <div className="wrap">
            <div className="illo">
              {post.coverImage ? (
                <Image src={post.coverImage} alt="" width={2592} height={880} sizes="(max-width: 1360px) 100vw, 1296px" priority />
              ) : (
                <ArticleHeroIllustration />
              )}
            </div>
          </div>
        </section>

        <section className="article-body">
          <div className="wrap">
            {post.headings.length > 0 && <ArticleToc items={post.headings} />}
            <div className="prose">
              {renderBody(post)}
              <div className="share">
                <span className="label">SHARE THIS STORY</span>
                <CopyLinkButton />
                <a href={shareUrl} target="_blank" rel="noopener noreferrer">{"LinkedIn  ↗"}</a>
              </div>
            </div>
          </div>
        </section>
      </article>

      {related.length > 0 && (
        <section className="related">
          <div className="wrap">
            <div className="section-head">
              <h2>Keep exploring</h2>
              <Link className="eyebrow" href="/stories">{"ALL STORIES  ↗"}</Link>
            </div>
            <div className="cards">
              {related.map((s) => (
                <StoryCard key={s.slug} story={s} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
