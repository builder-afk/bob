export default function BuildersLoading() {
  return (
    <div role="status" aria-label="Loading" className="min-h-screen bg-slate-50 pt-28 sm:pt-32">
      <div className="section-container animate-pulse motion-reduce:animate-none">
        <div className="h-14 max-w-xl rounded-xl bg-gray-200" />
        <div className="mt-5 h-5 max-w-md rounded bg-gray-200" />
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="aspect-[3/2] rounded-2xl bg-gray-200" />
          ))}
        </div>
      </div>
    </div>
  );
}
