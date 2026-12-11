import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { InternshipRowCard } from "@/components/ExecutiveCards";
import OpportunityFilterBar from "@/components/OpportunityFilterBar";
import { EmptyState, ErrorState, RowsSkeleton } from "@/components/StateFeedback";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getInternships } from "@/services/internshipsService";
import { OpportunityFilters } from "@/types/models";

export default function InternshipsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: OpportunityFilters = useMemo(
    () => ({
      q: searchParams.get("q") || "",
      country: searchParams.get("country") || "",
      salary_gte: searchParams.get("salary_gte") || "",
      category: searchParams.get("category") || "",
    }),
    [searchParams],
  );

  const { data: internships, loading, error, refetch } = useAsyncResource(
    signal => getInternships(filters, signal),
    [filters],
  );

  function handleApply(next: OpportunityFilters) {
    const params = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => {
      if (v !== undefined && String(v).trim() !== "") {
        params.set(k, String(v).trim());
      }
    });
    setSearchParams(params);
  }

  return (
    <div className="em-container" style={{ paddingTop: 32 }}>
      <div style={{ marginBottom: 20 }}>
        <div className="em-micro-label" style={{ marginBottom: 4 }}>Verified Opportunities</div>
        <h1 style={{ fontSize: 30, marginBottom: 4 }}>Internships Directory</h1>
        <p style={{ margin: 0, color: "var(--em-text-muted)", fontSize: 14 }}>
          {loading ? "Fetching active internships..." : `${internships?.length ?? 0} verified internships matching your criteria`}
        </p>
      </div>

      <OpportunityFilterBar initialFilters={filters} onApply={handleApply} />

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {loading && <RowsSkeleton count={5} />}
        {!loading && error && <ErrorState message={error} onRetry={refetch} />}
        {!loading && !error && (!internships || internships.length === 0) && (
          <EmptyState
            title="No internships found"
            description="No roles matched your current filters. Clear filters to view all opportunities."
            actionLabel="Reset Filters"
            onAction={() => setSearchParams(new URLSearchParams())}
          />
        )}
        {!loading && !error && internships && internships.map(item => <InternshipRowCard key={item.id} item={item} />)}
      </div>
    </div>
  );
}
