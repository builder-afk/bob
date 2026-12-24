export default function MarketplaceLoading() {
  return (
    <div role="status" aria-label="Loading" className="mx-auto max-w-7xl animate-pulse px-4 py-10 motion-reduce:animate-none sm:px-6">
      <div className="h-10 max-w-md rounded-xl bg-gray-200" />
      <div className="mt-4 h-5 max-w-sm rounded bg-gray-200" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-48 rounded-2xl bg-gray-200" />
        ))}
      </div>
    </div>
  );
}
