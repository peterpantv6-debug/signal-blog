"use client";

import { useState } from "react";

export default function CopyLinkButton() {
  const [label, setLabel] = useState("Copy link  ↗");

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLabel("Copied ✓");
    } catch {
      setLabel("Copy failed");
    }
    setTimeout(() => setLabel("Copy link  ↗"), 1800);
  }

  return (
    <button type="button" onClick={copy}>
      {label}
    </button>
  );
}
