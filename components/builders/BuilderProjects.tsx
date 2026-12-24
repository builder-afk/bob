"use client";

// Profile section: projects with footage as cards, and the rest as a plain list.

import { useState } from "react";
import { ProjectCard, ProjectPlayer, statusLabel } from "@/components/builders/ProjectCards";
import type { BuilderProject } from "@/store/useBuilderStore";

export default function BuilderProjects({ projects }: { projects: BuilderProject[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const filmed = projects.filter((p) => p.videoUrl && p.thumbnail);
  const others = projects.filter((p) => !filmed.includes(p));
  const openIndex = filmed.findIndex((p) => p.id === openId);

  return (
    <>
      {filmed.length > 0 && (
        <ul className={`mt-10 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 ${filmed.length === 5 ? "md:grid-cols-5" : "md:grid-cols-4"}`}>
          {filmed.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} onOpen={() => setOpenId(project.id)} />
            </li>
          ))}
        </ul>
      )}
      {others.length > 0 && (
        <ul className="mt-10 border-t border-gray-200">
          {others.map((project) => (
            <li key={project.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-gray-200 py-4">
              <span className="font-heading text-[21px] italic leading-tight text-gray-900 sm:text-[25px]">{project.name}</span>
              <span className="text-[14px] text-gray-600">
                {project.type} in {project.location}, {statusLabel(project).toLowerCase()}
              </span>
            </li>
          ))}
        </ul>
      )}
      {openIndex >= 0 && (
        <ProjectPlayer
          project={filmed[openIndex]}
          onStep={(step) => setOpenId(filmed[(openIndex + step + filmed.length) % filmed.length].id)}
          onClose={() => setOpenId(null)}
        />
      )}
    </>
  );
}
