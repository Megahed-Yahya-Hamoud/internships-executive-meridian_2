import SafeImage from "@/components/SafeImage";
import { IconArrowLeft, IconCheck } from "@tabler/icons-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { DetailSkeleton, ErrorState } from "@/components/StateFeedback";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getInternshipById } from "@/services/internshipsService";

export default function InternshipDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const { data: intern, loading, error, refetch } = useAsyncResource(
    signal => getInternshipById(id || "", signal),
    [id],
  );

  function handleApply() {
    if (isAuthenticated) {
      showToast(`Application submitted for ${intern?.hint}!`, "success");
    } else {
      showToast("Please register or sign in to apply.", "info");
      navigate("/register");
    }
  }

  return (
    <div className="em-container" style={{ paddingTop: 28 }}>
      <Link
        to="/internships"
        style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--em-accent)", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>
        <IconArrowLeft size={16} /> Back to Internships Directory
      </Link>

      {loading && <DetailSkeleton />}
      {!loading && (error || !intern) && (
        <ErrorState
          message={error || "Internship details could not be loaded."}
          onRetry={refetch}
        />
      )}

      {!loading && !error && intern && (
        <>
          <div className="em-accent-card" style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <SafeImage
                  src={intern.img}
                  alt={intern.title}
                  width={60}
                  height={60}
                  style={{ borderRadius: 8, objectFit: "contain", background: "#fff", padding: 6, border: "1px solid var(--em-border)" }}
                />
                <div>
                  <span className="em-gold-tag" style={{ marginBottom: 6 }}>ACTIVELY HIRING · {intern.category}</span>
                  <h1 style={{ fontSize: 28, margin: "2px 0" }}>{intern.hint}</h1>
                  <div style={{ fontSize: 15, color: "var(--em-text-muted)" }}>
                    {intern.title} · {intern.country} · Posted {intern.publication}
                  </div>
                </div>
              </div>

              <button type="button" className="em-btn em-btn-accent" onClick={handleApply} style={{ padding: "11px 22px" }}>
                <IconCheck size={17} /> Apply Now
              </button>
            </div>

            <div className="em-grid-4" style={{ marginTop: 22, paddingTop: 16, borderTop: "1px solid var(--em-border)" }}>
              <div><div className="em-micro-label">Start Date</div><strong>Immediately</strong></div>
              <div><div className="em-micro-label">Duration</div><strong>{intern.time}</strong></div>
              <div><div className="em-micro-label">Stipend</div><strong style={{ color: "var(--em-accent)" }}>${intern.salary} /month</strong></div>
              <div><div className="em-micro-label">Applicants</div><strong>120+ candidates</strong></div>
            </div>
          </div>

          <div className="em-split-hero">
            <div className="em-card">
              <h2 style={{ fontSize: 20, marginBottom: 10 }}>About the Role</h2>
              <p style={{ color: "var(--em-text-secondary)", fontSize: 14, marginTop: 0 }}>
                Selected intern&apos;s day-to-day responsibilities include:
              </p>
              <ul style={{ color: "var(--em-text-secondary)", fontSize: 14, paddingLeft: 20 }}>
                <li>Mentor engineering student projects and assist with technical debugging.</li>
                <li>Develop modular industrial features and document implementation decisions.</li>
                <li>Collaborate with cross-functional engineers on delivery milestones.</li>
              </ul>

              <h3 style={{ fontSize: 17, marginTop: 20, marginBottom: 10 }}>Skills Required</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(intern.skills ?? []).map(skill => (
                  <span key={skill} className="em-gold-tag">{skill}</span>
                ))}
              </div>
            </div>

            <div className="em-card">
              <h2 style={{ fontSize: 20, marginBottom: 10 }}>Company Overview</h2>
              <p style={{ color: "var(--em-text-secondary)", fontSize: 14, marginTop: 0 }}>
                <strong>{intern.title}</strong> partners with emerging engineering talent to deliver modern digital products and structured mentorship across {intern.country}.
              </p>
              <div style={{ borderTop: "1px solid var(--em-border)", paddingTop: 14, marginTop: 14, display: "flex", flexDirection: "column", gap: 8, fontSize: 13 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span className="em-micro-label">Openings</span><strong>3 Positions</strong></div>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span className="em-micro-label">Hiring Since</span><strong>December 2023</strong></div>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span className="em-micro-label">Hired Candidates</span><strong>45+ Placed</strong></div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}