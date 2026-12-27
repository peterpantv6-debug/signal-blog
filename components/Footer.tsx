import Link from "next/link";
import { BRAND_MARK, HOLIDAYS, greetingYear } from "@/lib/theme";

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
            <Link href="/stories">Stories</Link>
            <Link href="/stories#latest">Topics</Link>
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
