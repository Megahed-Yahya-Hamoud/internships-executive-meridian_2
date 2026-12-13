import SafeImage from "@/components/SafeImage";
import { IconArrowLeft, IconCheck } from "@tabler/icons-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { DetailSkeleton, ErrorState } from "@/components/StateFeedback";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getJobById } from "@/services/jobsService";

export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const { data: job, loading, error, refetch } = useAsyncResource(
    signal => getJobById(id || "", signal),
    [id],
  );

  function handleApply() {
    if (isAuthenticated) {
      showToast(`Application submitted for ${job?.hint}!`, "success");
    } else {
      showToast("Please register or sign in to apply.", "info");
      navigate("/register");
    }
  }

  return (
    <div className="em-container" style={{ paddingTop: 28 }}>
      <Link
        to="/jobs"
        style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--em-accent)", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>
        <IconArrowLeft size={16} /> Back to Fresher Jobs Directory
      </Link>

      {loading && <DetailSkeleton />}
      {!loading && (error || !job) && (
        <ErrorState
          message={error || "Job details could not be loaded."}
          onRetry={refetch}
        />
      )}

      {!loading && !error && job && (
        <>
          <div className="em-accent-card" style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <SafeImage
                  src={job.img}
                  alt={job.title}
                  width={60}
                  height={60}
                  style={{ borderRadius: 8, objectFit: "contain", background: "#fff", padding: 6, border: "1px solid var(--em-border)" }}
                />
                <div>
                  <span className="em-teal-tag" style={{ marginBottom: 6 }}>FRESHER JOB · {job.category}</span>
                  <h1 style={{ fontSize: 28, margin: "2px 0" }}>{job.hint}</h1>
                  <div style={{ fontSize: 15, color: "var(--em-text-muted)" }}>
                    {job.title} · {job.country} · Posted {job.publication}
                  </div>
                </div>
              </div>

              <button type="button" className="em-btn em-btn-accent" onClick={handleApply} style={{ padding: "11px 22px" }}>
                <IconCheck size={17} /> Apply Now
              </button>
            </div>

            <div className="em-grid-4" style={{ marginTop: 22, paddingTop: 16, borderTop: "1px solid var(--em-border)" }}>
              <div><div className="em-micro-label">Start Date</div><strong>Immediately</strong></div>
              <div><div className="em-micro-label">Experience</div><strong>{job.experience}</strong></div>
              <div><div className="em-micro-label">Salary Range</div><strong style={{ color: "var(--em-accent)" }}>${job.minSalary} - ${job.maxSalary} /mo</strong></div>
              <div><div className="em-micro-label">Openings</div><strong>20 positions</strong></div>
            </div>
          </div>

          <div className="em-split-hero">
            <div className="em-card">
              <h2 style={{ fontSize: 20, marginBottom: 10 }}>Key Responsibilities</h2>
              <ul style={{ color: "var(--em-text-secondary)", fontSize: 14, paddingLeft: 20 }}>
                <li>Integrate frontend interfaces with backend services and REST APIs.</li>
                <li>Collaborate with designers and product managers on responsive UI delivery.</li>
                <li>Write clean, maintainable code and participate in peer code reviews.</li>
              </ul>

              <h3 style={{ fontSize: 17, marginTop: 20, marginBottom: 10 }}>Skills Required</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(job.skills ?? []).map(skill => (
                  <span key={skill} className="em-gold-tag">{skill}</span>
                ))}
              </div>
            </div>

            <div className="em-card">
              <h2 style={{ fontSize: 20, marginBottom: 12 }}>Compensation Structure</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ padding: 14, borderRadius: 8, background: "var(--em-surface-alt)", border: "1px solid var(--em-border)" }}>
                  <div className="em-micro-label">Probation (3 Months)</div>
                  <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>${job.minSalary} /month</div>
                </div>
                <div style={{ padding: 14, borderRadius: 8, background: "var(--em-surface-alt)", border: "1px solid var(--em-border)" }}>
                  <div className="em-micro-label">Post-Probation</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "var(--em-accent)", marginTop: 4 }}>${job.maxSalary} /month</div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}