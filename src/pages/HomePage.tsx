import SafeImage from "@/components/SafeImage";
import { IconArrowRight, IconFlame, IconSearch } from "@tabler/icons-react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CompaniesMarquee from "@/components/CompaniesMarquee";
import {
  CourseCard,
  InternshipRowCard,
  JobRowCard,
} from "@/components/ExecutiveCards";
import { EmptyState, ErrorState, RowsSkeleton } from "@/components/StateFeedback";
import { AUTHORITY_METRICS } from "@/data/staticContent";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getBigCourses, getCourses } from "@/services/coursesService";
import { getTrending } from "@/services/homeService";
import { getInternships } from "@/services/internshipsService";
import { getJobs } from "@/services/jobsService";
import { getCategories } from "@/services/taxonomyService";

export default function HomePage() {
  const [heroSearch, setHeroSearch] = useState("");
  const [heroType, setHeroType] = useState<"internships" | "jobs">("internships");
  const [activeTab, setActiveTab] = useState<"internships" | "jobs" | "courses">("internships");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  const { data: trending, loading: loadTrend, error: errTrend, refetch: refTrend } =
    useAsyncResource(getTrending, []);
  const { data: categories } = useAsyncResource(getCategories, []);
  const { data: internships, loading: loadInt, error: errInt, refetch: refInt } =
    useAsyncResource(signal => getInternships(undefined, signal), []);
  const { data: jobs, loading: loadJobs, error: errJobs, refetch: refJobs } =
    useAsyncResource(signal => getJobs(undefined, signal), []);
  const { data: courses, loading: loadCourses, error: errCourses, refetch: refCourses } =
    useAsyncResource(getCourses, []);
  const { data: bigCourses } = useAsyncResource(getBigCourses, []);

  const featuredTrack = bigCourses?.[0];
  const catOptions = useMemo(() => ["All", ...(categories ?? [])], [categories]);

  const filteredInternships = useMemo(() => {
    const list = internships ?? [];
    const res = selectedCategory === "All" ? list : list.filter(i => i.category === selectedCategory);
    return res.slice(0, 5);
  }, [internships, selectedCategory]);

  const filteredJobs = useMemo(() => {
    const list = jobs ?? [];
    const res = selectedCategory === "All" ? list : list.filter(j => j.category === selectedCategory);
    return res.slice(0, 5);
  }, [jobs, selectedCategory]);

  function handleHeroSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = heroSearch.trim();
    navigate(q ? `/${heroType}?q=${encodeURIComponent(q)}` : `/${heroType}`);
  }

  return (
    <div>
      {/* Split Executive Hero */}
      <section className="em-container" style={{ paddingTop: 32, paddingBottom: 32 }}>
        <div className="em-split-hero">
          <div className="em-accent-card" style={{ padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span className="em-gold-tag" style={{ marginBottom: 12 }}>CAREER AUTHORITY PLATFORM</span>
              <h1 style={{ fontSize: "clamp(28px, 3.6vw, 40px)", lineHeight: 1.14, marginBottom: 10 }}>
                Launch Your Career With Verified Opportunities.
              </h1>
              <p style={{ color: "var(--em-text-muted)", fontSize: 15, marginBottom: 20 }}>
                Direct access to paid internships, entry-level fresher roles, and placement-guaranteed training programs.
              </p>
            </div>

            <form onSubmit={handleHeroSubmit} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <select
                aria-label="Opportunity type"
                value={heroType}
                onChange={e => setHeroType(e.target.value as "internships" | "jobs")}
                className="em-input"
                style={{ width: 140 }}>
                <option value="internships">Internships</option>
                <option value="jobs">Fresher Jobs</option>
              </select>
              <input
                className="em-input"
                style={{ flex: 1, minWidth: 180 }}
                value={heroSearch}
                onChange={e => setHeroSearch(e.target.value)}
                placeholder="Search role, framework, or city..."
                aria-label="Search opportunities"
              />
              <button type="submit" className="em-btn em-btn-accent">
                <IconSearch size={16} /> Search
              </button>
            </form>
          </div>

          <div className="em-spotlight">
            <div>
              <span style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85, fontWeight: 700 }}>
                Featured Placement Track
              </span>
              <h2 style={{ margin: "10px 0 8px", fontSize: 24, color: "#ffffff" }}>
                {featuredTrack?.title || "Full Stack Development"}
              </h2>
              <p style={{ margin: 0, fontSize: 14, opacity: 0.9 }}>
                {featuredTrack
                  ? `${featuredTrack.time} months intensive · ${featuredTrack.price} · ${featuredTrack.offer} opportunities`
                  : "6 months intensive · 100% refund guarantee if not hired"}
              </p>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.2)" }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>
                {featuredTrack?.hint || "Course with Guaranteed Placement"}
              </span>
              <Link
                to={featuredTrack ? `/big-courses/${featuredTrack.id}` : "/big-courses"}
                style={{
                  background: "rgba(255,255,255,0.18)",
                  color: "#fff",
                  padding: "7px 14px",
                  borderRadius: 6,
                  fontSize: 13,
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}>
                Explore Program <IconArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tabbed Career Explorer */}
      <section className="em-container" style={{ paddingBottom: 42 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div className="em-tabs" role="tablist" aria-label="Opportunity categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "internships"}
              className={`em-tab${activeTab === "internships" ? " active" : ""}`}
              onClick={() => setActiveTab("internships")}>
              Latest Internships
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "jobs"}
              className={`em-tab${activeTab === "jobs" ? " active" : ""}`}
              onClick={() => setActiveTab("jobs")}>
              Fresher Jobs
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "courses"}
              className={`em-tab${activeTab === "courses" ? " active" : ""}`}
              onClick={() => setActiveTab("courses")}>
              Certification Courses
            </button>
          </div>

          <Link
            to={activeTab === "internships" ? "/internships" : activeTab === "jobs" ? "/jobs" : "/courses"}
            style={{ color: "var(--em-accent)", fontWeight: 700, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 4 }}>
            View full directory <IconArrowRight size={15} />
          </Link>
        </div>

        {activeTab !== "courses" && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
            {catOptions.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`em-btn ${selectedCategory === cat ? "em-btn-navy" : "em-btn-outline"}`}
                style={{ padding: "5px 12px", fontSize: 12 }}>
                {cat}
              </button>
            ))}
          </div>
        )}

        {activeTab === "internships" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {loadInt && <RowsSkeleton count={4} />}
            {!loadInt && errInt && <ErrorState message={errInt} onRetry={refInt} />}
            {!loadInt && !errInt && filteredInternships.length === 0 && (
              <EmptyState title="No internships match this category" actionLabel="Show All" onAction={() => setSelectedCategory("All")} />
            )}
            {!loadInt && !errInt && filteredInternships.map(item => <InternshipRowCard key={item.id} item={item} />)}
          </div>
        )}

        {activeTab === "jobs" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {loadJobs && <RowsSkeleton count={4} />}
            {!loadJobs && errJobs && <ErrorState message={errJobs} onRetry={refJobs} />}
            {!loadJobs && !errJobs && filteredJobs.length === 0 && (
              <EmptyState title="No jobs match this category" actionLabel="Show All" onAction={() => setSelectedCategory("All")} />
            )}
            {!loadJobs && !errJobs && filteredJobs.map(item => <JobRowCard key={item.id} item={item} />)}
          </div>
        )}

        {activeTab === "courses" && (
          <div>
            {loadCourses && <RowsSkeleton count={3} />}
            {!loadCourses && errCourses && <ErrorState message={errCourses} onRetry={refCourses} />}
            {!loadCourses && !errCourses && courses && (
              <div className="em-grid-3">
                {courses.slice(0, 6).map(c => <CourseCard key={c.id} item={c} />)}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Trending Highlights */}
      <section className="em-container" style={{ paddingBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <IconFlame size={19} style={{ color: "#d97706" }} />
          <h2 style={{ margin: 0, fontSize: 20 }}>Featured Campaigns &amp; Initiatives</h2>
        </div>
        {loadTrend && <RowsSkeleton count={2} />}
        {!loadTrend && errTrend && <ErrorState message={errTrend} onRetry={refTrend} />}
        {!loadTrend && !errTrend && trending && (
          <div className="em-grid-3">
            {trending.slice(0, 3).map(t => (
              <Link key={t.id} to={t.link} className="em-card" style={{ padding: 0, overflow: "hidden" }}>
                <SafeImage src={t.img} alt={`Featured highlight ${t.id}`} loading="lazy" style={{ width: "100%", height: "auto", display: "block" }} />
              </Link>
            ))}
          </div>
        )}
      </section>

      <CompaniesMarquee />

      {/* Authority Metrics & CTA */}
      <section className="em-container">
        <div className="em-grid-4" style={{ marginBottom: 28 }}>
          {AUTHORITY_METRICS.map(m => (
            <div key={m.label} className="em-accent-card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: "var(--em-accent)" }}>{m.value}</div>
              <div className="em-micro-label" style={{ marginTop: 4 }}>{m.label}</div>
            </div>
          ))}
        </div>

        <div className="em-card" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "26px 28px" }}>
          <div>
            <div className="em-micro-label" style={{ marginBottom: 4 }}>Candidate Portal</div>
            <h3 style={{ margin: 0, fontSize: 22 }}>Create your verified career profile</h3>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Link to="/register" className="em-btn em-btn-accent">Register Now</Link>
            <Link to="/login" className="em-btn em-btn-outline">Sign In</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
