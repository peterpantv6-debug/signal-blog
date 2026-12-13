export type Topic = "ai" | "digital" | "creativity";

export type Story = {
  id: number;
  slug: string;
  topic: Topic;
  category: string;
  minutes: number;
  title: string;
  summary: string;
};

// Only one full article exists in the design, so every card links to it for now.
export const ARTICLE_HREF = "/stories/human-side-of-ai";

export const TOPICS: { key: Topic | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ai", label: "Artificial intelligence" },
  { key: "digital", label: "Digital life" },
  { key: "creativity", label: "Creativity" },
];

// Topic tags are not in the Figma file; they were assigned so the filters do something.
export const STORIES: Story[] = [
  { id: 1, slug: "human-side-of-ai", topic: "ai", category: "PERSPECTIVES", minutes: 6, title: "The human side of artificial intelligence.", summary: "Finding a more thoughtful way to create with AI." },
  { id: 2, slug: "thoughtful-digital-future", topic: "digital", category: "DIGITAL LIFE", minutes: 5, title: "A more thoughtful digital future.", summary: "Designing technology that makes room for living." },
  { id: 3, slug: "ideas-meet-machines", topic: "creativity", category: "CREATIVITY", minutes: 7, title: "What happens when ideas meet machines?", summary: "A look at the new tools changing creative work." },
  { id: 4, slug: "going-offline", topic: "digital", category: "CULTURE", minutes: 4, title: "The quiet power of going offline.", summary: "Why a little distance can sharpen our perspective." },
  { id: 5, slug: "small-interfaces", topic: "creativity", category: "DESIGN", minutes: 6, title: "Small interfaces, big decisions.", summary: "The everyday details that shape our digital lives." },
  { id: 6, slug: "staying-curious", topic: "ai", category: "FIELD NOTES", minutes: 5, title: "A beginner’s guide to staying curious.", summary: "A few ways to navigate a world in constant beta." },
];

export const storyById = (id: number) => STORIES.find((s) => s.id === id)!;
