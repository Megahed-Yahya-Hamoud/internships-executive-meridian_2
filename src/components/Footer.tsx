import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--em-surface)",
        borderTop: "2px solid var(--em-border)",
        marginTop: 64,
        padding: "44px 0 28px",
      }}>
      <div className="em-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: 28,
            marginBottom: 32,
          }}>
          <div>
            <Link to="/" className="em-wordmark">
              <span className="em-wordmark-badge" aria-hidden="true">IN</span>
              <span>INTERNSHIPS<span style={{ color: "var(--em-accent)" }}>.</span></span>
            </Link>
            <p style={{ fontSize: 13, color: "var(--em-text-muted)", marginTop: 10 }}>
              Structured career authority connecting university talent with verified employers, fresher roles, and accredited tracks.
            </p>
          </div>

          <div>
            <div className="em-micro-label" style={{ marginBottom: 12 }}>Career Directories</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
              <li><Link to="/internships">Internships Directory</Link></li>
              <li><Link to="/jobs">Fresher Jobs Directory</Link></li>
              <li><Link to="/internships?country=Egypt">Opportunities in Egypt</Link></li>
              <li><Link to="/internships?country=Germany">Opportunities in Germany</Link></li>
            </ul>
          </div>

          <div>
            <div className="em-micro-label" style={{ marginBottom: 12 }}>Training &amp; Tracks</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
              <li><Link to="/courses">Certification Courses</Link></li>
              <li><Link to="/big-courses">Placement Guarantee Programs</Link></li>
              <li><Link to="/courses/1">Web Development</Link></li>
              <li><Link to="/courses/9">Data Science</Link></li>
            </ul>
          </div>

          <div>
            <div className="em-micro-label" style={{ marginBottom: 12 }}>Member Access</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/register">Candidate Registration</Link></li>
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid var(--em-border)",
            paddingTop: 18,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            fontSize: 13,
            color: "var(--em-text-muted)",
          }}>
          <span>&copy; {new Date().getFullYear()} Internships — Executive Meridian</span>
          <span>API Source: internships-api.vercel.app</span>
        </div>
      </div>
    </footer>
  );
}
