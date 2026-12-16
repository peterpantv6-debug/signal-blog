// The site's public address, used for absolute links in the sitemap, robots.txt
// and link previews. On Vercel it is the production domain (signal-blog.vercel.app
// today, or a custom domain once one is added). Set NEXT_PUBLIC_SITE_URL to override.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "Signal";
export const SITE_TAGLINE = "Making sense of a world in beta";
export const SITE_DESCRIPTION =
  "Thoughtful stories on technology, creativity, and the ideas shaping how we live next.";
