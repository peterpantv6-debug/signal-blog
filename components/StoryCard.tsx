import Image from "next/image";
import Link from "next/link";
import { formatDate, storyHref, type Story } from "@/lib/stories";
import { CardIllustration } from "./Illustrations";

export default function StoryCard({ story }: { story: Story }) {
  const href = storyHref(story.slug);
  return (
    <article className="card">
      <Link className="illo" href={href} aria-hidden tabIndex={-1}>
        {story.coverImage ? (
          <Image src={story.coverImage} alt="" width={816} height={420} sizes="(max-width: 640px) 100vw, 408px" />
        ) : (
          <CardIllustration slug={story.slug} topic={story.topic} />
        )}
      </Link>
      <div className="card-body">
        <p className="eyebrow">
          {`${story.category}   /   `}
          {formatDate(story.publishedDate) && (
            <>
              <time dateTime={story.publishedDate}>{formatDate(story.publishedDate)}</time>
              {"   /   "}
            </>
          )}
          {`${story.minutes} MIN READ`}
        </p>
        <h3>
          <Link href={href}>{story.title}</Link>
        </h3>
        <p>{story.summary}</p>
        <Link className="arrow-link" href={href}>{"Read story  ↗"}</Link>
      </div>
    </article>
  );
}
