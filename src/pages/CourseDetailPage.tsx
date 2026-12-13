import SafeImage from "@/components/SafeImage";
import { IconArrowLeft, IconCheck, IconClock, IconStar, IconUsers } from "@tabler/icons-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { DetailSkeleton, ErrorState } from "@/components/StateFeedback";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { STUDENT_REVIEWS } from "@/data/staticContent";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { registerUser } from "@/services/authService";
import { getCourseById } from "@/services/coursesService";

export default function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { data: course, loading, error, refetch } = useAsyncResource(
    signal => getCourseById(id || "", signal),
    [id],
  );

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    if (username.trim().length < 4 || !email.includes("@") || password.length < 6) {
      showToast("Enter valid username, email, and 6+ char password.", "error");
      return;
    }
    if (password !== confirmPassword) {
      showToast("Passwords do not match.", "error");
      return;
    }
    setSubmitting(true);
    try {
      await registerUser({ username: username.trim(), email: email.trim(), password });
      showToast("Account created! Sign in to enroll.", "success");
      navigate("/login");
    } catch {
      showToast("Registration failed.", "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="em-container" style={{ paddingTop: 28 }}>
      <Link
        to="/courses"
        style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--em-accent)", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>
        <IconArrowLeft size={16} /> Back to Courses
      </Link>

      {loading && <DetailSkeleton />}
      {!loading && (error || !course) && (
        <ErrorState message={error || "Course details could not be loaded."} onRetry={refetch} />
      )}

      {!loading && !error && course && (
        <>
          <div className="em-split-hero" style={{ marginBottom: 28 }}>
            <div className="em-accent-card">
              <span className="em-gold-tag" style={{ marginBottom: 10 }}>CERTIFIED ONLINE TRAINING</span>
              <h1 style={{ fontSize: "clamp(26px, 3.5vw, 36px)", margin: "4px 0 8px" }}>{course.title}</h1>
              <p style={{ color: "var(--em-text-secondary)", fontSize: 15, marginBottom: 18 }}>
                Build practical mastery in {course.title} with guided assignments, capstone projects, and placement preparation.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
                <span className="em-gold-tag"><IconStar size={14} /> {course.rate}</span>
                <span className="em-teal-tag"><IconUsers size={14} /> {course.student} Learners</span>
                <span className="em-teal-tag"><IconClock size={14} /> {course.time} Weeks</span>
              </div>

              <h3 style={{ fontSize: 17, marginBottom: 10 }}>Training Syllabus Highlights</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(210px, 100%), 1fr))", gap: 10 }}>
                {[
                  "Flexible on-demand lessons",
                  "5 assignments & 1 capstone",
                  "Placement preparation module",
                  "1:1 mentor doubt solving",
                ].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                    <IconCheck size={16} style={{ color: "var(--em-accent)", flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="em-card">
              {isAuthenticated ? (
                <div>
                  <span className="em-teal-tag" style={{ marginBottom: 10 }}>MEMBER ENROLLMENT</span>
                  <div style={{ fontSize: 30, fontWeight: 700, margin: "6px 0" }}>
                    $120 <del style={{ fontSize: 15, color: "var(--em-text-muted)" }}>$150</del>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--em-text-muted)", marginBottom: 18 }}>
                    Includes lifetime access, verified certificate, and placement assistance.
                  </p>
                  <button
                    type="button"
                    className="em-btn em-btn-accent"
                    style={{ width: "100%", padding: "12px 16px" }}
                    onClick={() => showToast(`Enrolled in ${course.title}!`, "success")}>
                    Enroll Now
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSignup}>
                  <div className="em-micro-label" style={{ marginBottom: 4 }}>Candidate Registration</div>
                  <h3 style={{ margin: "0 0 14px", fontSize: 18 }}>Create free account to enroll</h3>
                  <div className="em-field">
                    <label className="em-label" htmlFor="em-cd-user">Username</label>
                    <input id="em-cd-user" className="em-input" value={username} onChange={e => setUsername(e.target.value)} required />
                  </div>
                  <div className="em-field">
                    <label className="em-label" htmlFor="em-cd-email">Email</label>
                    <input id="em-cd-email" className="em-input" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                  </div>
                  <div className="em-field">
                    <label className="em-label" htmlFor="em-cd-pass">Password</label>
                    <input id="em-cd-pass" className="em-input" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                  </div>
                  <div className="em-field">
                    <label className="em-label" htmlFor="em-cd-conf">Confirm Password</label>
                    <input id="em-cd-conf" className="em-input" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
                  </div>
                  <button type="submit" className="em-btn em-btn-accent" disabled={submitting} style={{ width: "100%" }}>
                    {submitting ? "Submitting..." : "Register & Enroll"}
                  </button>
                </form>
              )}
            </div>
          </div>

          <section>
            <h2 style={{ fontSize: 22, marginBottom: 14 }}>Alumni Testimonials</h2>
            <div className="em-grid-4">
              {STUDENT_REVIEWS.map(r => (
                <div key={r.id} className="em-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <SafeImage src={r.avatar} alt={r.name} width={36} height={36} style={{ borderRadius: "50%" }} loading="lazy" />
                    <div>
                      <strong style={{ fontSize: 14, display: "block" }}>{r.name}</strong>
                      <span style={{ fontSize: 11, color: "var(--em-text-muted)" }}>{r.timeAgo}</span>
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: "var(--em-text-secondary)" }}>{r.quote}</p>
                  <div style={{ marginTop: "auto", fontWeight: 700, fontSize: 12, color: "#d97706" }}>★ {r.rating.toFixed(1)}</div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}