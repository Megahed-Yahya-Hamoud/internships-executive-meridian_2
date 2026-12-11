import {
  IconArrowRight,
  IconBook,
  IconBriefcase,
  IconBuilding,
  IconHome,
  IconSearch,
} from "@tabler/icons-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getCourses } from "@/services/coursesService";
import { getInternships } from "@/services/internshipsService";
import { getJobs } from "@/services/jobsService";

type CommandSearchModalProps = {
  open: boolean;
  onClose: () => void;
};

const QUICK_ROUTES = [
  { label: "Discover Home", path: "/", desc: "Executive overview & featured placement tracks", icon: IconHome },
  { label: "Internships", path: "/internships", desc: "Verified paid internships directory", icon: IconBuilding },
  { label: "Fresher Jobs", path: "/jobs", desc: "Entry-level roles with probation details", icon: IconBriefcase },
  { label: "Courses", path: "/courses", desc: "Certified online trainings & specializations", icon: IconBook },
];

export default function CommandSearchModal({ open, onClose }: CommandSearchModalProps) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const { data: internships } = useAsyncResource(
    signal => (open ? getInternships(undefined, signal) : Promise.resolve([])),
    [open],
  );
  const { data: jobs } = useAsyncResource(
    signal => (open ? getJobs(undefined, signal) : Promise.resolve([])),
    [open],
  );
  const { data: courses } = useAsyncResource(
    signal => (open ? getCourses(signal) : Promise.resolve([])),
    [open],
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const list: Array<{ title: string; meta: string; path: string; tag: string }> = [];

    (internships ?? [])
      .filter(i => `${i.hint} ${i.title} ${i.country}`.toLowerCase().includes(q))
      .slice(0, 4)
      .forEach(i =>
        list.push({
          title: i.hint,
          meta: `${i.title} · ${i.country} · $${i.salary}/mo`,
          path: `/internships/${i.id}`,
          tag: "Internship",
        }),
      );

    (jobs ?? [])
      .filter(j => `${j.hint} ${j.title} ${j.country}`.toLowerCase().includes(q))
      .slice(0, 4)
      .forEach(j =>
        list.push({
          title: j.hint,
          meta: `${j.title} · ${j.country} · $${j.minSalary}-${j.maxSalary}/mo`,
          path: `/jobs/${j.id}`,
          tag: "Fresher Job",
        }),
      );

    (courses ?? [])
      .filter(c => c.title.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach(c =>
        list.push({
          title: c.title,
          meta: `${c.time} Weeks · ★ ${c.rate}`,
          path: `/courses/${c.id}`,
          tag: "Course",
        }),
      );

    return list;
  }, [query, internships, jobs, courses]);

  if (!open) return null;

  function go(path: string) {
    setQuery("");
    onClose();
    navigate(path);
  }

  return (
    <div
      className="em-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Global career search"
      onClick={onClose}>
      <div className="em-modal" onClick={e => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 16px",
            borderBottom: "1px solid var(--em-border)",
          }}>
          <IconSearch size={18} style={{ color: "var(--em-accent)" }} />
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search roles, companies, locations, or courses..."
            style={{
              flex: 1,
              border: 0,
              background: "transparent",
              color: "var(--em-text)",
              fontSize: 15,
              outline: "none",
            }}
          />
          <button type="button" className="em-btn em-btn-outline" onClick={onClose} style={{ padding: "4px 10px", fontSize: 12 }}>
            Esc
          </button>
        </div>

        <div style={{ maxHeight: 360, overflowY: "auto", padding: 10 }}>
          {!query.trim() ? (
            <div>
              <div className="em-micro-label" style={{ padding: "4px 8px" }}>
                Quick Links
              </div>
              {QUICK_ROUTES.map(r => {
                const Icon = r.icon;
                return (
                  <button
                    key={r.path}
                    type="button"
                    onClick={() => go(r.path)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 12px",
                      border: 0,
                      borderRadius: 6,
                      background: "transparent",
                      color: "var(--em-text)",
                      cursor: "pointer",
                      textAlign: "left",
                    }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Icon size={17} style={{ color: "var(--em-accent)" }} />
                      <span>
                        <strong style={{ display: "block", fontSize: 14 }}>{r.label}</strong>
                        <span style={{ fontSize: 12, color: "var(--em-text-muted)" }}>{r.desc}</span>
                      </span>
                    </span>
                    <IconArrowRight size={15} style={{ color: "var(--em-text-muted)" }} />
                  </button>
                );
              })}
            </div>
          ) : matches.length === 0 ? (
            <div style={{ padding: 28, textAlign: "center", color: "var(--em-text-muted)", fontSize: 14 }}>
              No results found for &quot;{query}&quot;.
            </div>
          ) : (
            matches.map(m => (
              <button
                key={`${m.tag}-${m.path}`}
                type="button"
                onClick={() => go(m.path)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 12px",
                  border: 0,
                  borderRadius: 6,
                  background: "transparent",
                  color: "var(--em-text)",
                  cursor: "pointer",
                  textAlign: "left",
                }}>
                <span>
                  <strong style={{ display: "block", fontSize: 14 }}>{m.title}</strong>
                  <span style={{ fontSize: 12, color: "var(--em-text-muted)" }}>{m.meta}</span>
                </span>
                <span className="em-teal-tag">{m.tag}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
