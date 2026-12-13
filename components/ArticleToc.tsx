"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; label: string };

export default function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "0px 0px -70% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="toc" aria-label="On this page">
      <p className="label">ON THIS PAGE</p>
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} className={i.id === active ? "active" : undefined}>
          {i.label}
        </a>
      ))}
    </nav>
  );
}
