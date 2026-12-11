import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="em-container" style={{ paddingTop: 80, paddingBottom: 80, textAlign: "center" }}>
      <span className="em-gold-tag" style={{ marginBottom: 14 }}>404 NOT FOUND</span>
      <h1 style={{ fontSize: 34, marginBottom: 10 }}>This route could not be located</h1>
      <p style={{ color: "var(--em-text-muted)", maxWidth: 440, margin: "0 auto 24px" }}>
        The page you requested has moved or does not exist. Return to the main portal to continue browsing.
      </p>
      <Link to="/" className="em-btn em-btn-accent">Return Home</Link>
    </div>
  );
}
