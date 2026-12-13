import Link from "next/link";
import { ARTICLE_HREF, type Story } from "@/lib/stories";
import { CardIllustration } from "./Illustrations";

export default function StoryCard({ story }: { story: Story }) {
  return (
    <article className="card">
      <Link className="illo" href={ARTICLE_HREF} aria-hidden tabIndex={-1}>
        <CardIllustration id={story.id} />
      </Link>
      <div className="card-body">
        <p className="eyebrow">{`${story.category}   /   ${story.minutes} MIN READ`}</p>
        <h3>
          <Link href={ARTICLE_HREF}>{story.title}</Link>
        </h3>
        <p>{story.summary}</p>
        <Link className="arrow-link" href={ARTICLE_HREF}>{"Read story  ↗"}</Link>
      </div>
    </article>
  );
}
