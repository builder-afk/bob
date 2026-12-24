/**
 * Lightweight section skeleton shown while dynamic components load.
 * Matches the visual rhythm of landing page sections.
 */
export default function SectionSkeleton() {
  return (
    <div className="py-16 sm:py-20">
      <div className="section-container">
        <div className="skeleton h-8 w-72 mb-3" />
        <div className="skeleton h-5 w-96 mb-10" />
        <div className="skeleton h-64 w-full rounded-2xl" />
      </div>
    </div>
  );
}
