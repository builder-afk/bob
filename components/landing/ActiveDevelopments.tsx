"use client";

// Home page section: the most viewed projects that have walkthrough footage.
// Cards show a still; the clip loads on hover, and opens in full on click.

import { useMemo, useState } from "react";
import { ProjectCard, ProjectPlayer } from "@/components/builders/ProjectCards";
import { useBuilderStore, type BuilderProject } from "@/store/useBuilderStore";

type Development = BuilderProject & { builderName: string; builderId: string };

const FILTERS: { label: string; types: string[] | null }[] = [
  { label: "All", types: null },
  { label: "Villas", types: ["Villa"] },
  { label: "Apartments", types: ["Apartment"] },
  { label: "Houses", types: ["House"] },
  { label: "Commercial", types: ["Commercial", "Office"] },
];

const SHOWN = 4;

export default function ActiveDevelopments() {
  const getByCategory = useBuilderStore((s) => s.getByCategory);
  const [filter, setFilter] = useState(FILTERS[0]);
  const [openId, setOpenId] = useState<string | null>(null);

  // Most viewed first, with each clip used only once.
  const developments = useMemo(() => {
    const seen = new Set<string>();
    return getByCategory("All")
      .flatMap((builder) => builder.projects.map((p): Development => ({ ...p, builderName: builder.name, builderId: builder.id })))
      .sort((a, b) => b.views - a.views)
      .filter((p) => {
        if (!p.videoUrl || !p.thumbnail || seen.has(p.videoUrl)) return false;
        seen.add(p.videoUrl);
        return true;
      });
  }, [getByCategory]);

  const matching = developments.filter((p) => !filter.types || filter.types.includes(p.type)).slice(0, SHOWN);
  const openIndex = matching.findIndex((p) => p.id === openId);

  return (
    <section id="trending-projects" aria-labelledby="developments-heading" className="py-20 sm:py-24">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="developments-heading" className="font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Active developments.
          </h2>
          <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">
            The projects buyers view most. Open one to walk through it.
          </p>
        </div>
        <div role="group" aria-label="Project type" className="flex flex-wrap gap-x-6 gap-y-1 sm:gap-x-7">
          {FILTERS.map((option) => {
            const active = option === filter;
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(option)}
                className={`border-b-2 py-2.5 text-[14px] font-semibold transition-colors focus:outline-none focus-visible:text-[#F26522] ${
                  active ? "border-[#F26522] text-gray-900" : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 md:grid-cols-4">
        {matching.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} onOpen={() => setOpenId(project.id)} />
          </li>
        ))}
      </ul>

      {openIndex >= 0 && (
        <ProjectPlayer
          project={matching[openIndex]}
          onStep={(step) => setOpenId(matching[(openIndex + step + matching.length) % matching.length].id)}
          onClose={() => setOpenId(null)}
        />
      )}
    </section>
  );
}
