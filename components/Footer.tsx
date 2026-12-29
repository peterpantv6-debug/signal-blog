import Link from "next/link";
import { BRAND_MARK, HOLIDAYS, greetingYear } from "@/lib/theme";
import StoriesLink from "./StoriesLink";

// The year is set when the site is built, and every save in Keystatic rebuilds it.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <Link className="brand" href="/">
            <span className="star" aria-hidden="true">{BRAND_MARK}</span>
            <span className="word">signal</span>
          </Link>
          <nav className="footer-links" aria-label="Footer">
            <StoriesLink to="top">Stories</StoriesLink>
            <StoriesLink to="topics">Topics</StoriesLink>
          </nav>
        </div>
        <div className="footer-details">
          <p>{`© ${new Date().getFullYear()} Signal Journal. Made for curious minds.`}</p>
          {HOLIDAYS && <p className="holiday-wish">{`Merry Christmas and happy ${greetingYear()}.`}</p>}
        </div>
      </div>
    </footer>
  );
}
