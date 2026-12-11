import { IconAlertCircle, IconInbox, IconRefresh } from "@tabler/icons-react";

export function RowsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="em-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
          <div style={{ flex: 1 }}>
            <div className="em-skeleton" style={{ width: 90, height: 18, marginBottom: 8 }} />
            <div className="em-skeleton" style={{ width: "55%", height: 18, marginBottom: 6 }} />
            <div className="em-skeleton" style={{ width: "35%", height: 13 }} />
          </div>
          <div className="em-skeleton" style={{ width: 110, height: 34 }} />
        </div>
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="em-accent-card">
      <div className="em-skeleton" style={{ width: "48%", height: 28, marginBottom: 12 }} />
      <div className="em-skeleton" style={{ width: "30%", height: 16, marginBottom: 24 }} />
      <div className="em-skeleton" style={{ width: "100%", height: 14, marginBottom: 10 }} />
      <div className="em-skeleton" style={{ width: "85%", height: 14 }} />
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      className="em-card"
      role="alert"
      style={{
        borderColor: "var(--em-danger-fg)",
        background: "var(--em-danger-bg)",
        color: "var(--em-danger-fg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 12,
      }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <IconAlertCircle size={20} />
        <span style={{ fontWeight: 600, fontSize: 14 }}>{message}</span>
      </div>
      {onRetry && (
        <button type="button" className="em-btn em-btn-outline" onClick={onRetry}>
          <IconRefresh size={15} /> Retry
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title = "No records found",
  description = "Modify or reset the filter bar to broaden your results.",
  actionLabel,
  onAction,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="em-card" style={{ textAlign: "center", padding: "40px 24px" }}>
      <IconInbox size={36} style={{ color: "var(--em-text-muted)", marginBottom: 10 }} />
      <h3 style={{ margin: "0 0 6px" }}>{title}</h3>
      <p style={{ margin: "0 auto 16px", maxWidth: 420, color: "var(--em-text-muted)", fontSize: 14 }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <button type="button" className="em-btn em-btn-accent" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
