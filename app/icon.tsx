// The favicon: the logo mark on a dark rounded square, in the current theme's colors
// (lib/theme.ts). Drawn as SVG so it stays sharp at any size.
import { MARK, THEME_COLORS as COLORS } from "@/lib/theme";

export const contentType = "image/svg+xml";

export default function Icon() {
  const mark = MARK.stroke
    ? `<path d="${MARK.path}" fill="none" stroke="${COLORS.accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<path d="${MARK.path}" fill="${COLORS.accent}" transform="translate(16 16) scale(0.846) translate(-16 -16)"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${COLORS.dark}"/>${mark}</svg>`;
  return new Response(svg, { headers: { "Content-Type": contentType } });
}
