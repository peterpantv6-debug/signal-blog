import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <Link className="brand" href="/">
            <span className="star">✦</span>
            <span className="word">signal</span>
          </Link>
          <nav className="footer-links" aria-label="Footer">
            <Link href="/stories">Stories</Link>
            <Link href="/stories#latest">Topics</Link>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
        </div>
        <div className="footer-details">
          <p>© 2025 Signal Journal. Made for curious minds.</p>
          <div className="social">
            <a href="#">{"Instagram   ↗"}</a>
            <a href="#">{"LinkedIn   ↗"}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
