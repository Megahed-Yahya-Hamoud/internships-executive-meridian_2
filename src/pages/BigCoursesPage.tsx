import { BigCourseCard } from "@/components/ExecutiveCards";
import { EmptyState, ErrorState, RowsSkeleton } from "@/components/StateFeedback";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getBigCourses } from "@/services/coursesService";

export default function BigCoursesPage() {
  const { data: bigCourses, loading, error, refetch } = useAsyncResource(getBigCourses, []);

  return (
    <div className="em-container" style={{ paddingTop: 32 }}>
      <div style={{ marginBottom: 22 }}>
        <span className="em-gold-tag" style={{ marginBottom: 8 }}>GUARANTEED PLACEMENT</span>
        <h1 style={{ fontSize: 32, marginBottom: 6 }}>Placement Guarantee Programs</h1>
        <p style={{ margin: 0, color: "var(--em-text-muted)", maxWidth: 640 }}>
          Structured 4-12 month career tracks with confirmed internship stipends and 100% tuition refund guarantee.
        </p>
      </div>

      {loading && <RowsSkeleton count={4} />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && (!bigCourses || bigCourses.length === 0) && (
        <EmptyState title="No placement programs available" />
      )}
      {!loading && !error && bigCourses && bigCourses.length > 0 && (
        <div className="em-grid-3">
          {bigCourses.map(item => <BigCourseCard key={item.id} item={item} />)}
        </div>
      )}
    </div>
  );
}
