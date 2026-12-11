import { PARTNER_COMPANIES } from "@/data/staticContent";

export default function CompaniesMarquee({
  title = "Trusted by 300K+ Hiring Partners",
}: {
  title?: string;
}) {
  const repeated = [...PARTNER_COMPANIES, ...PARTNER_COMPANIES];

  return (
    <section aria-label={title} style={{ margin: "36px 0" }}>
      <div className="em-container" style={{ marginBottom: 14, textAlign: "center" }}>
        <div className="em-micro-label">{title}</div>
      </div>
      <div className="em-marquee-wrap">
        <div className="em-marquee-track">
          {repeated.map((company, idx) => (
            <img
              key={`${company.name}-${idx}`}
              src={company.logo}
              alt={company.name}
              loading="lazy"
              className="em-marquee-logo"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
