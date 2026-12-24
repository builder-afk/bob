"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function MaterialSearch() {
  const router = useRouter();

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        const query = String(new FormData(event.currentTarget).get("q")).trim();
        router.push(`/procurement-marketplace/discover${query ? `?q=${encodeURIComponent(query)}` : ""}`);
      }}
      className="flex items-center rounded-xl border border-gray-300 bg-white p-1.5 transition-colors focus-within:border-gray-900"
    >
      <Search className="ml-3 h-5 w-5 shrink-0 text-gray-500" aria-hidden />
      <input
        type="search"
        name="q"
        aria-label="Search materials"
        placeholder="Cement, steel, tiles…"
        className="w-full min-w-0 bg-transparent px-3 py-2.5 text-base text-gray-900 outline-none placeholder:text-gray-500"
      />
      <button type="submit" className="shrink-0 rounded-lg bg-[#1E2320] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-black">
        Search
      </button>
    </form>
  );
}
