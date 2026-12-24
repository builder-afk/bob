import { SkeletonCard } from "@/components/ui/LoadingState";

export default function RootLoading() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="section-container space-y-8 animate-pulse">
        {/* Hero Skeleton */}
        <div className="flex flex-col items-center text-center space-y-4 pt-12 pb-8 max-w-3xl mx-auto">
          <div className="h-6 w-64 bg-slate-200 rounded-full" />
          <div className="h-12 w-full bg-slate-200 rounded-2xl" />
          <div className="h-4 w-3/4 bg-slate-100 rounded-lg" />
          <div className="flex gap-4 pt-4">
            <div className="h-12 w-48 bg-slate-200 rounded-xl" />
            <div className="h-12 w-48 bg-slate-200 rounded-xl" />
          </div>
        </div>

        {/* Cards Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </div>
  );
}
