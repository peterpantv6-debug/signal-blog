import { notFound } from "next/navigation";

// Catches every address no other route matches, so it gets the site's own 404 page
// (app/(site)/not-found.tsx) with the nav and footer. The site has two root layouts
// (the site and Keystatic), so a plain app/not-found.tsx can't do this.
export default function Missing() {
  notFound();
}
