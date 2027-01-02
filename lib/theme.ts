// The site's look. "winter" turns on the winter colors (the [data-theme="winter"] block at the
// end of app/globals.css), the snowflake logo, the snow over the home hero and winter link
// previews and favicon. "original" is the Figma design as it was before winter.
//
// To switch back to the original theme, change "winter" to "original" below. Nothing else needs
// to change: the original styles are untouched and winter only layers on top of them.
export type SiteTheme = "original" | "winter";
export const SITE_THEME = "winter" as SiteTheme;

const isWinter = SITE_THEME === "winter";

// Christmas and New Year touches on top of winter: a greeting strip above the nav, a string of
// lights under it, gold sparkles in the home hero's snow and a greeting in the footer.
// Off since January 2027 (plain winter). Set to true to bring them back next December.
// They never show with "original".
const SHOW_HOLIDAYS = false as boolean;
export const HOLIDAYS = isWinter && SHOW_HOLIDAYS;

// The year the greeting looks ahead to: next year in December, this year in January.
export function greetingYear(now = new Date()) {
  return now.getUTCMonth() === 11 ? now.getUTCFullYear() + 1 : now.getUTCFullYear();
}

// The logo mark in the nav and footer. U+FE0E keeps the snowflake as text, not an emoji.
export const BRAND_MARK = isWinter ? "\u2744\uFE0E" : "\u2726";

// Colors for the pictures drawn outside the page's CSS (link previews and the favicon).
export const THEME_COLORS = isWinter
  ? { dark: "#1b2a38", paper: "#f4f7fa", accent: "#8fd3f4", soft: "#cfdcf2" }
  : { dark: "#20242b", paper: "#f9f8f3", accent: "#d8f26a", soft: "#c5bbed" };

// The logo mark as an SVG path on a 32×32 box: the four-point star, or a six-arm snowflake
// (drawn as strokes).
const STAR_PATH = "M16 3c1 7.4 5.6 12 13 13-7.4 1-12 5.6-13 13-1-7.4-5.6-12-13-13 7.4-1 12-5.6 13-13z";

function snowflakePath() {
  const p = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(16 + r * Math.cos(a)).toFixed(2)} ${(16 + r * Math.sin(a)).toFixed(2)}`;
  };
  let d = "";
  for (const deg of [-90, -30, 30, 90, 150, 210]) {
    d += `M16 16L${p(12, deg)}`;
    // A small V on each arm, two thirds of the way out.
    d += `M${p(5.5, deg - 32)}L${p(8, deg)}L${p(5.5, deg + 32)}`;
  }
  return d;
}

export const MARK = isWinter
  ? { path: snowflakePath(), stroke: true }
  : { path: STAR_PATH, stroke: false };
