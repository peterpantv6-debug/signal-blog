import Link from "next/link";
import { storyHref, type Story } from "@/lib/stories";
import { CardIllustration } from "./Illustrations";

export default function StoryCard({ story }: { story: Story }) {
  const href = storyHref(story.slug);
  return (
    <article className="card">
      <Link className="illo" href={href} aria-hidden tabIndex={-1}>
        <CardIllustration slug={story.slug} />
      </Link>
      <div className="card-body">
        <p className="eyebrow">{`${story.category}   /   ${story.minutes} MIN READ`}</p>
        <h3>
          <Link href={href}>{story.title}</Link>
        </h3>
        <p>{story.summary}</p>
        <Link className="arrow-link" href={href}>{"Read story  ↗"}</Link>
      </div>
    </article>
  );
}
