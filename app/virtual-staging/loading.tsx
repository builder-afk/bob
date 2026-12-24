export default function VirtualStagingLoading() {
  return (
    <div role="status" aria-label="Loading" className="min-h-screen bg-slate-50 pb-28 pt-28 sm:pt-32">
      <div className="section-container">
        <div className="animate-pulse motion-reduce:animate-none">
          <div className="h-14 max-w-xl rounded-xl bg-slate-200" />
          <div className="mt-20 aspect-[3/2] rounded-2xl bg-slate-200 sm:rounded-3xl lg:max-w-[68%]" />
        </div>
      </div>
    </div>
  );
}
