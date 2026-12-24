import dynamic from "next/dynamic";

/** The cart panel. Its code loads the first time it is opened, behind an outline of the panel. */
export default dynamic(() => import("@/components/virtual-staging/FurnitureCart"), {
  ssr: false,
  loading: () => (
    <div role="status" aria-label="Opening your cart" className="fixed inset-0 z-50 bg-black/50">
      <div className="ml-auto h-full max-w-lg bg-white p-6 sm:p-8">
        <div className="animate-pulse motion-reduce:animate-none">
          <div className="h-10 w-40 rounded-xl bg-gray-200" />
          {[0, 1, 2].map((row) => (
            <div key={row} className="mt-6 h-20 rounded-xl bg-gray-200" />
          ))}
        </div>
      </div>
    </div>
  ),
});
