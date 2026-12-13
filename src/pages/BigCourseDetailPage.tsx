import SafeImage from "@/components/SafeImage";
import { IconArrowLeft, IconCheck, IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import CompaniesMarquee from "@/components/CompaniesMarquee";
import { DetailSkeleton, ErrorState } from "@/components/StateFeedback";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { BIG_COURSE_FAQS } from "@/data/staticContent";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getBigCourseById } from "@/services/coursesService";

export default function BigCourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<string | null>(BIG_COURSE_FAQS[0].id);

  const { data: track, loading, error, refetch } = useAsyncResource(
    signal => getBigCourseById(id || "", signal),
    [id],
  );

  function handleApply() {
    if (isAuthenticated) {
      showToast(`Application submitted for ${track?.title}!`, "success");
    } else {
      showToast("Please create an account or sign in to apply.", "info");
      navigate("/register");
    }
  }

  return (
    <div>
      <div className="em-container" style={{ paddingTop: 28 }}>
        <Link
          to="/big-courses"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--em-accent)", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>
          <IconArrowLeft size={16} /> Back to Placement Programs
        </Link>

        {loading && <DetailSkeleton />}
        {!loading && (error || !track) && (
          <ErrorState message={error || "Program details could not be loaded."} onRetry={refetch} />
        )}

        {!loading && !error && track && (
          <>
            <div className="em-spotlight" style={{ padding: "clamp(20px, 3vw, 32px)", marginBottom: 22 }}>
              <div className="em-split-hero" style={{ alignItems: "center" }}>
                <div>
                  <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.85, fontWeight: 700 }}>
                    Placement Guarantee Track
                  </span>
                  <h1 style={{ fontSize: "clamp(26px, 3.6vw, 38px)", margin: "8px 0", color: "#fff" }}>
                    {track.title}
                  </h1>
                  <p style={{ fontSize: 15, opacity: 0.92, marginBottom: 20 }}>
                    {track.hint} · {track.price} · {track.offer}
                  </p>
                  <button
                    type="button"
                    onClick={handleApply}
                    className="em-btn"
                    style={{ background: "#fff", color: "#0f2942", padding: "11px 22px" }}>
                    <IconCheck size={17} /> Apply Now ($150)
                  </button>
                </div>
                <div style={{ textAlign: "center" }}>
                  <SafeImage
                    src={track.img2 || track.img}
                    alt={track.title}
                    style={{ maxWidth: "100%", maxHeight: 220, objectFit: "contain", borderRadius: 10 }}
                  />
                </div>
              </div>
            </div>

            <div className="em-grid-4" style={{ marginBottom: 28 }}>
              {[
                { label: "Duration", val: `${track.time} Months` },
                { label: "Learning Hours", val: "500+ Hours" },
                { label: "Capstone Projects", val: "5 Projects" },
                { label: "Guarantee", val: "100% Refund" },
              ].map(m => (
                <div key={m.label} className="em-accent-card" style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: "var(--em-accent)" }}>{m.val}</div>
                  <div className="em-micro-label" style={{ marginTop: 4 }}>{m.label}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <CompaniesMarquee />

      <section className="em-container" style={{ maxWidth: 880 }}>
        <h2 style={{ fontSize: 24, marginBottom: 16 }}>Admissions FAQs</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {BIG_COURSE_FAQS.map(faq => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id} className="em-card" style={{ padding: 0, overflow: "hidden" }}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px 20px",
                    border: 0,
                    background: "transparent",
                    color: "var(--em-text)",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                    textAlign: "left",
                  }}>
                  <span>{faq.question}</span>
                  <IconChevronDown size={18} style={{ transform: isOpen ? "rotate(180deg)" : "none" }} />
                </button>
                {isOpen && (
                  <div style={{ padding: "0 20px 16px", fontSize: 14, color: "var(--em-text-secondary)" }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}