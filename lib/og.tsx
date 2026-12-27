// The link preview picture (1200×630) shown when a page is shared on social apps
// and in chats. Drawn with next/og, which only takes inline styles.
import { ImageResponse } from "next/og";
import { SITE_NAME } from "./site";
import { MARK, THEME_COLORS as COLORS } from "./theme";

export const ogSize = { width: 1200, height: 630 };

export function ogImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: COLORS.dark,
          color: COLORS.paper,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 700 }}>
          <svg width="36" height="36" viewBox="0 0 32 32">
            {MARK.stroke ? (
              <path d={MARK.path} fill="none" stroke={COLORS.accent} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d={MARK.path} fill={COLORS.accent} />
            )}
          </svg>
          <span>{SITE_NAME.toLowerCase()}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 24, letterSpacing: 2, color: COLORS.accent }}>{eyebrow}</div>
          <div style={{ fontSize: 68, lineHeight: 1.1, fontWeight: 700, maxWidth: 980 }}>{title}</div>
        </div>
        <div style={{ display: "flex", height: 12, width: 160, borderRadius: 6, background: COLORS.soft }} />
      </div>
    ),
    ogSize,
  );
}
