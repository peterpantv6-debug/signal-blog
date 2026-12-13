"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  const onStories = pathname.startsWith("/stories");

  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Signal home">
          <span className="star">✦</span>
          <span className="word">signal</span>
        </Link>
        <nav className="nav-links" aria-label="Primary">
          <Link href="/stories" aria-current={onStories ? "page" : undefined}>Stories</Link>
          <Link href="/stories#latest">Topics</Link>
          <a href="#">About</a>
        </nav>
        <div className="nav-actions">
          <a href="#">Search</a>
          <a className="btn btn-dark" href="#newsletter">Subscribe ↗</a>
        </div>
      </div>
    </header>
  );
}
