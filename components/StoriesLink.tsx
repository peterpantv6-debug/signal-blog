"use client";

import type { MouseEvent } from "react";
import Link from "next/link";

type Props = { to: "top" | "topics"; current?: boolean; children: React.ReactNode };

// The menu's Stories and Topics links: the top of /stories, and its list of stories by topic.
// When the reader is already on /stories, Next.js can change the address without scrolling
// (a repeated click, or a topic filter that was on), so the scroll is done here every time.
export default function StoriesLink({ to, current, children }: Props) {
  const href = to === "topics" ? "/stories#latest" : "/stories";

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const { pathname, search, hash } = window.location;
    if (pathname !== "/stories") return;
    event.preventDefault();
    // Before the scroll, so Back returns to where the reader was. This also clears ?topic=.
    if (`${pathname}${search}${hash}` !== href) window.history.pushState(null, "", href);
    if (to === "topics") document.getElementById("latest")?.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  return (
    <Link href={href} onClick={onClick} aria-current={current ? "page" : undefined}>
      {children}
    </Link>
  );
}
