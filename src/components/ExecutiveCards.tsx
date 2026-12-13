import SafeImage from "./SafeImage";
import {
  IconArrowRight,
  IconBriefcase,
  IconCalendar,
  IconMapPin,
  IconStar,
  IconUsers,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { BigCourse, Course, Internship, Job } from "@/types/models";

export function InternshipRowCard({ item }: { item: Internship }) {
  return (
    <Link to={`/internships/${item.id}`} className="em-row-card">
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <SafeImage
          src={item.img}
          alt={item.title}
          width={46}
          height={46}
          loading="lazy"
          style={{ borderRadius: 8, objectFit: "contain", background: "#fff", padding: 4, border: "1px solid var(--em-border)" }}
        />
        <div>
          <span className="em-gold-tag" style={{ marginBottom: 5 }}>{item.category}</span>
          <h3 style={{ margin: "2px 0", fontSize: 16 }}>{item.hint}</h3>
          <div style={{ fontSize: 13, color: "var(--em-text-muted)" }}>{item.title}</div>
        </div>
      </div>

      <div style={{ fontSize: 13, color: "var(--em-text-secondary)", display: "flex", flexDirection: "column", gap: 4 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
          <IconMapPin size={15} style={{ color: "var(--em-text-muted)" }} /> {item.country}
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
          <IconCalendar size={15} style={{ color: "var(--em-text-muted)" }} /> {item.time}
        </span>
      </div>

      <div>
        <div className="em-micro-label">Monthly Stipend</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "var(--em-accent)" }}>
          ${item.salary} /mo
        </div>
        <div style={{ fontSize: 11, color: "var(--em-text-muted)" }}>{item.publication}</div>
      </div>

      <span className="em-btn em-btn-outline" style={{ fontSize: 13, padding: "7px 14px" }}>
        Review Role <IconArrowRight size={14} />
      </span>
    </Link>
  );
}

export function JobRowCard({ item }: { item: Job }) {
  return (
    <Link to={`/jobs/${item.id}`} className="em-row-card">
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <SafeImage
          src={item.img}
          alt={item.title}
          width={46}
          height={46}
          loading="lazy"
          style={{ borderRadius: 8, objectFit: "contain", background: "#fff", padding: 4, border: "1px solid var(--em-border)" }}
        />
        <div>
          <span className="em-teal-tag" style={{ marginBottom: 5 }}>{item.category}</span>
          <h3 style={{ margin: "2px 0", fontSize: 16 }}>{item.hint}</h3>
          <div style={{ fontSize: 13, color: "var(--em-text-muted)" }}>{item.title}</div>
        </div>
      </div>

      <div style={{ fontSize: 13, color: "var(--em-text-secondary)", display: "flex", flexDirection: "column", gap: 4 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
          <IconMapPin size={15} style={{ color: "var(--em-text-muted)" }} /> {item.country}
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
          <IconBriefcase size={15} style={{ color: "var(--em-text-muted)" }} /> {item.experience}
        </span>
      </div>

      <div>
        <div className="em-micro-label">Salary Band</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "var(--em-accent)" }}>
          ${item.minSalary} - ${item.maxSalary}
        </div>
        <div style={{ fontSize: 11, color: "var(--em-text-muted)" }}>{item.publication}</div>
      </div>

      <span className="em-btn em-btn-outline" style={{ fontSize: 13, padding: "7px 14px" }}>
        View Position <IconArrowRight size={14} />
      </span>
    </Link>
  );
}

export function CourseCard({ item }: { item: Course }) {
  return (
    <Link to={`/courses/${item.id}`} className="em-card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <SafeImage
        src={item.img}
        alt={item.title}
        loading="lazy"
        style={{ width: "100%", height: 150, objectFit: "cover", borderBottom: "1px solid var(--em-border)" }}
      />
      <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <div className="em-micro-label">{item.time} Weeks · Certified</div>
        <h3 style={{ margin: 0, fontSize: 17 }}>{item.title}</h3>
        <div style={{ display: "flex", gap: 14, fontSize: 13, color: "var(--em-text-secondary)" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontWeight: 700 }}>
            <IconStar size={14} style={{ color: "#d97706" }} /> {item.rate}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <IconUsers size={14} /> {item.student} learners
          </span>
        </div>
        <div style={{ marginTop: "auto", paddingTop: 10, color: "var(--em-accent)", fontWeight: 700, fontSize: 13, display: "inline-flex", alignItems: "center", gap: 4 }}>
          Curriculum Details <IconArrowRight size={14} />
        </div>
      </div>
    </Link>
  );
}

export function BigCourseCard({ item }: { item: BigCourse }) {
  return (
    <Link to={`/big-courses/${item.id}`} className="em-accent-card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <SafeImage
        src={item.img}
        alt={item.title}
        loading="lazy"
        style={{ width: "100%", height: 155, objectFit: "cover", borderBottom: "1px solid var(--em-border)" }}
      />
      <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <span className="em-gold-tag" style={{ alignSelf: "flex-start" }}>{item.hint}</span>
        <h3 style={{ margin: 0, fontSize: 17 }}>{item.title}</h3>
        <div style={{ fontSize: 13, color: "var(--em-text-secondary)", display: "flex", flexDirection: "column", gap: 3 }}>
          <span>Duration: {item.time} months</span>
          <span>Package: {item.price}</span>
          <span>{item.offer}</span>
        </div>
        <div style={{ marginTop: "auto", paddingTop: 10, color: "var(--em-accent)", fontWeight: 700, fontSize: 13, display: "inline-flex", alignItems: "center", gap: 4 }}>
          Program Overview <IconArrowRight size={14} />
        </div>
      </div>
    </Link>
  );
}