import { IconClock } from "@tabler/icons-react";
import { useEffect, useMemo, useState } from "react";
import CompaniesMarquee from "@/components/CompaniesMarquee";
import { BigCourseCard, CourseCard } from "@/components/ExecutiveCards";
import { EmptyState, ErrorState, RowsSkeleton } from "@/components/StateFeedback";
import { AUTHORITY_METRICS } from "@/data/staticContent";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getBigCourses, getCourses } from "@/services/coursesService";
import { Course } from "@/types/models";

const COURSE_CATEGORIES: Array<{ id: string; label: string; match: (c: Course) => boolean }> = [
  { id: "all", label: "All Certifications", match: () => true },
  { id: "prog", label: "Software & Mobile", match: c => /web|python|c\+\+|android|programming/i.test(c.title) },
  { id: "biz", label: "Business & Analytics", match: c => /marketing|excel|financial/i.test(c.title) },
  { id: "data", label: "Data Science & ML", match: c => /data|machine learning/i.test(c.title) },
];

export default function CoursesPage() {
  const [selectedTab, setSelectedTab] = useState("all");
  const [secondsLeft, setSecondsLeft] = useState(3 * 24 * 3600 + 14 * 3600);

  const { data: courses, loading: loadCourses, error: errCourses, refetch: refCourses } =
    useAsyncResource(getCourses, []);
  const { data: bigCourses, loading: loadBig, error: errBig, refetch: refBig } =
    useAsyncResource(getBigCourses, []);

  useEffect(() => {
    const id = window.setInterval(() => setSecondsLeft(p => (p > 0 ? p - 1 : 0)), 1000);
    return () => window.clearInterval(id);
  }, []);

  const d = Math.floor(secondsLeft / 86400);
  const h = Math.floor((secondsLeft % 86400) / 3600);
  const m = Math.floor((secondsLeft % 3600) / 60);
  const s = secondsLeft % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  const visibleCourses = useMemo(() => {
    const tab = COURSE_CATEGORIES.find(t => t.id === selectedTab) ?? COURSE_CATEGORIES[0];
    return (courses ?? []).filter(tab.match);
  }, [courses, selectedTab]);

  return (
    <div>
      <section className="em-container" style={{ paddingTop: 32, paddingBottom: 20 }}>
        <div className="em-accent-card" style={{ padding: 28, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 18, alignItems: "center" }}>
          <div>
            <span className="em-gold-tag" style={{ marginBottom: 10 }}>CAREER ACADEMY</span>
            <h1 style={{ fontSize: "clamp(26px, 3.6vw, 38px)", margin: "4px 0 8px" }}>
              Certified Online Trainings &amp; Placement Tracks
            </h1>
            <p style={{ margin: 0, color: "var(--em-text-muted)", maxWidth: 600 }}>
              Structured self-paced certifications and guaranteed-placement career specializations built with hiring leaders.
            </p>
          </div>
          <div className="em-gold-tag" style={{ padding: "10px 14px", fontSize: 13 }}>
            <IconClock size={16} /> Offer ends in {pad(d)}d : {pad(h)}h : {pad(m)}m : {pad(s)}s
          </div>
        </div>
      </section>

      <CompaniesMarquee />

      <section className="em-container" style={{ paddingBottom: 42 }}>
        <h2 style={{ fontSize: 24, marginBottom: 10 }}>Certification Courses (4-8 weeks)</h2>
        <div className="em-tabs">
          {COURSE_CATEGORIES.map(tab => (
            <button
              key={tab.id}
              type="button"
              className={`em-tab${selectedTab === tab.id ? " active" : ""}`}
              onClick={() => setSelectedTab(tab.id)}>
              {tab.label}
            </button>
          ))}
        </div>

        {loadCourses && <RowsSkeleton count={3} />}
        {!loadCourses && errCourses && <ErrorState message={errCourses} onRetry={refCourses} />}
        {!loadCourses && !errCourses && visibleCourses.length === 0 && <EmptyState title="No courses in this track" />}
        {!loadCourses && !errCourses && visibleCourses.length > 0 && (
          <div className="em-grid-3">
            {visibleCourses.map(c => <CourseCard key={c.id} item={c} />)}
          </div>
        )}
      </section>

      <section className="em-container" style={{ paddingBottom: 42 }}>
        <div className="em-micro-label" style={{ marginBottom: 4 }}>Guaranteed Outcomes</div>
        <h2 style={{ fontSize: 24, marginBottom: 18 }}>Placement Guarantee Courses (4-12 months)</h2>

        {loadBig && <RowsSkeleton count={3} />}
        {!loadBig && errBig && <ErrorState message={errBig} onRetry={refBig} />}
        {!loadBig && !errBig && bigCourses && (
          <div className="em-grid-3">
            {bigCourses.map(bc => <BigCourseCard key={bc.id} item={bc} />)}
          </div>
        )}
      </section>

      <section className="em-container">
        <div className="em-grid-4">
          {AUTHORITY_METRICS.map(m => (
            <div key={m.label} className="em-card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: "var(--em-accent)" }}>{m.value}</div>
              <div className="em-micro-label" style={{ marginTop: 4 }}>{m.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
