import Image from "next/image";
import { AiIllustration, FutureIllustration } from "@/components/Illustrations";
import type { Story } from "@/lib/stories";

// Picture for a large featured block: the post's cover image if it has one,
// otherwise a drawing that suits its topic, otherwise the block's own drawing.
const TOPIC_ART = { ai: AiIllustration, digital: FutureIllustration } as const;

type Props = { story: Story; fallback: "ai" | "future"; width: number; height: number };

export default function FeatureArt({ story, fallback, width, height }: Props) {
  if (story.coverImage) {
    return <Image src={story.coverImage} alt="" width={width * 2} height={height * 2} sizes={`(max-width: 1200px) 100vw, ${width}px`} />;
  }
  const Art =
    TOPIC_ART[story.topic as keyof typeof TOPIC_ART] ?? (fallback === "ai" ? AiIllustration : FutureIllustration);
  return <Art />;
}
