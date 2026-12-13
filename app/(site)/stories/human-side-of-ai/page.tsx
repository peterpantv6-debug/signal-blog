import type { Metadata } from "next";
import Link from "next/link";
import ArticleToc, { type TocItem } from "@/components/ArticleToc";
import CopyLinkButton from "@/components/CopyLinkButton";
import { ArticleHeroIllustration } from "@/components/Illustrations";
import StoryCard from "@/components/StoryCard";
import { storyById } from "@/lib/stories";

export const metadata: Metadata = {
  title: "The human side of artificial intelligence",
  description: "Beyond the hype and the headlines, what does it mean to build, create, and think alongside AI?",
};

const TOC: TocItem[] = [
  { id: "partnership", label: "A new partnership" },
  { id: "space", label: "Making space to think" },
  { id: "measure", label: "A human measure" },
];

export default function ArticlePage() {
  return (
    <>
      <article>
        <section className="article-head">
          <div className="wrap">
            <Link className="back" href="/stories">{"←  ALL STORIES"}</Link>
            <p className="eyebrow">{"PERSPECTIVES   /   ARTIFICIAL INTELLIGENCE"}</p>
            <h1>The human side of artificial intelligence.</h1>
            <p className="dek">Beyond the hype and the headlines, what does it mean to build, create, and think alongside AI?</p>
            <div className="meta">
              <strong>BY SIGNAL</strong><i>•</i><span>6 MIN READ</span><i>•</i><span>PERSPECTIVES</span>
            </div>
          </div>
        </section>

        <section className="article-art">
          <div className="wrap">
            <div className="illo"><ArticleHeroIllustration /></div>
          </div>
        </section>

        <section className="article-body">
          <div className="wrap">
            <ArticleToc items={TOC} />
            <div className="prose">
              <p className="lede">The most interesting question about AI may not be what it can do, but what it helps us do differently.</p>
              <p>Every new tool changes the shape of our work. The printing press made ideas easier to share; the personal computer put new creative power within reach. Artificial intelligence is another shift in that long story, and its impact is already finding its way into ordinary routines.</p>
              <h2 id="partnership">A new partnership</h2>
              <p>The promise is not simply faster output. Used thoughtfully, these tools can offer a fresh starting point, help us explore an unfamiliar subject, or reveal alternatives we might have missed. The human work of asking better questions and choosing what matters remains essential.</p>
              <p>That means treating AI less like an answer machine and more like a collaborator whose suggestions need context, care, and judgment. The quality of the conversation matters as much as the technology behind it.</p>
              <blockquote>“The best tools don’t replace curiosity. They give it somewhere new to go.”</blockquote>
              <h2 id="space">Making space to think</h2>
              <p>Speed can be useful, but it is not the only measure of progress. Some ideas need time to develop. Some decisions deserve friction. The challenge is to use automation to clear space for the slower, more meaningful parts of creative work.</p>
              <h2 id="measure">A human measure</h2>
              <p>A better digital future starts with a simple question: does this technology support the lives we want to lead? Keeping people at the center gives us a more useful way to judge what we build—and what we choose not to build.</p>
              <div className="share">
                <span className="label">SHARE THIS STORY</span>
                <CopyLinkButton />
                <a href="#">{"LinkedIn  ↗"}</a>
              </div>
            </div>
          </div>
        </section>
      </article>

      <section className="related">
        <div className="wrap">
          <div className="section-head">
            <h2>Keep exploring</h2>
            <Link className="eyebrow" href="/stories">{"ALL STORIES  ↗"}</Link>
          </div>
          <div className="cards">
            {[2, 3, 4].map((id) => (
              <StoryCard key={id} story={storyById(id)} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
