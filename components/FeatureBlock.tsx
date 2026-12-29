import Link from "next/link";
import FeatureArt from "@/components/FeatureArt";
import { formatDate, storyHref, topicLabel, type Story } from "@/lib/stories";

function FeatureCopy({ story, eyebrow }: { story: Story; eyebrow: string }) {
  return (
    <div className="feature-copy">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{story.title}</h2>
      <p>{story.featureText}</p>
      <div className="meta">
        <strong>{story.category}</strong><i>•</i>
        {formatDate(story.publishedDate) && (
          <>
            <span><time dateTime={story.publishedDate}>{formatDate(story.publishedDate)}</time></span><i>•</i>
          </>
        )}
        <span>{`${story.minutes} MIN READ`}</span>
      </div>
      <Link className="arrow-link" href={storyHref(story.slug)}>{"Read the story  ↗"}</Link>
    </div>
  );
}

type Props = {
  story: Story;
  /** Place on the home page, from 0. Even blocks are dark, odd ones light. */
  index: number;
  /** True when the first block is a post with the Featured box ticked. */
  hasFeatured: boolean;
};

// One large home page block. The server renders the first few and HomeFeed adds the rest,
// so it must stay safe in client components.
export default function FeatureBlock({ story, index, hasFeatured }: Props) {
  const dark = index % 2 === 0;
  const number = String(hasFeatured ? index : index + 1).padStart(2, "0");
  const eyebrow = hasFeatured && index === 0 ? "FEATURED ESSAY" : `${number}   /   ${topicLabel(story.topic).toUpperCase()}`;
  const art = (
    <div className="illo">
      <FeatureArt story={story} fallback={dark ? "ai" : "future"} width={dark ? 560 : 634} height={410} />
    </div>
  );
  return (
    <section className={`feature ${dark ? "dark" : "light"}${index === 0 ? " home-lead" : ""}`}>
      <div className="wrap">
        {dark && art}
        <FeatureCopy story={story} eyebrow={eyebrow} />
        {!dark && art}
      </div>
    </section>
  );
}
