import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { HOLIDAYS, SITE_THEME, greetingYear } from "@/lib/theme";
import { FEED_TYPES, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import "../globals.css";

// Rebuild every page in the background at most once an hour, so a post scheduled for today
// (a future publishedDate) appears without a new deploy. See getAllPosts in lib/posts.ts.
export const revalidate = 3600;

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} — ${SITE_TAGLINE}`, template: `%s — ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  // Lets browsers and feed readers find the RSS feed (app/feed.xml/route.ts) from any page.
  alternates: { types: FEED_TYPES },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // data-theme picks the look (winter or original). See lib/theme.ts to switch back.
  return (
    <html lang="en" className={inter.variable} data-theme={SITE_THEME} data-holidays={HOLIDAYS ? "on" : undefined}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {HOLIDAYS && (
          <div className="holiday-banner">
            <p className="wrap">{`Happy holidays from Signal, and here's to a bright ${greetingYear()}.`}</p>
          </div>
        )}
        <Nav />
        {/* The newsletter signup (components/Newsletter.tsx) is hidden until it is
            connected to a mailing-list service. See README, "Newsletter". */}
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        {/* Vercel Web Analytics: privacy-friendly page views, no cookies. Only sends data
            on Vercel deployments; does nothing in local dev. Admin pages (/keystatic) aren't tracked. */}
        <Analytics />
        {/* Vercel Speed Insights: real visitors' page-load scores (Core Web Vitals). Like Analytics,
            it only sends data on Vercel deployments and needs Speed Insights turned on for the project. */}
        <SpeedInsights />
      </body>
    </html>
  );
}
