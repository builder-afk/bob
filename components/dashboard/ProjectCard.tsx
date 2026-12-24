"use client";

import Link from "next/link";
import { Project } from "@/store/useProjectStore";
import {
  Eye,
  MoreVertical,
  Building2,
  Home,
  Building,
  Store,
  Layers,
} from "lucide-react";

const typeIcons: Record<string, typeof Building2> = {
  house: Home,
  villa: Building2,
  apartment: Building,
  office: Layers,
  commercial: Store,
};

const typeGradients: Record<string, string> = {
  house: "from-blue-600 to-cyan-500",
  villa: "from-purple-600 to-pink-500",
  apartment: "from-amber-500 to-orange-500",
  office: "from-emerald-600 to-teal-500",
  commercial: "from-rose-600 to-red-500",
};

const statusColors: Record<string, string> = {
  draft: "bg-slate-900/70 text-white border-white/20",
  "in-progress": "bg-amber-600/80 text-white border-amber-300/30",
  review: "bg-purple-600/80 text-white border-purple-300/30",
  published: "bg-emerald-600/85 text-white border-emerald-300/30",
};

export default function ProjectCard({ project }: { project: Project }) {
  const Icon = typeIcons[project.type] || Building2;
  const gradient = typeGradients[project.type] || "from-electric to-purple";

  return (
    <Link
      href={`/viewer/${project.id}`}
      className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 group block"
    >
      {/* Thumbnail Area */}
      <div
        className={`relative h-44 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}
      >
        <div className="absolute inset-0 bg-slate-950/20" />
        <div className="absolute inset-0 bg-dot-grid opacity-25" />
        <Icon className="relative w-14 h-14 text-white/50 group-hover:text-white/80 transition-all group-hover:scale-110 duration-300 drop-shadow-md" />

        {/* Overlay Actions */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            className="w-8 h-8 rounded-lg bg-black/40 hover:bg-black/60 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
            onClick={(e) => e.preventDefault()}
            aria-label="Project actions"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold backdrop-blur-md border shadow-2xs ${statusColors[project.status]}`}
          >
            {project.status.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
          </span>
        </div>

        {/* Views */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-xs text-white font-medium drop-shadow-sm bg-black/30 backdrop-blur-sm px-2 py-0.5 rounded-md">
          <Eye className="w-3.5 h-3.5" />
          {project.views.toLocaleString()} views
        </div>
      </div>

      {/* Info Card Body */}
      <div className="p-5">
        <h3 className="font-display font-bold text-base text-slate-900 group-hover:text-[#F26522] transition-colors truncate mb-1.5">
          {project.name}
        </h3>
        <p className="text-xs text-slate-600 mb-4 line-clamp-2 leading-relaxed font-normal">
          {project.description}
        </p>

        <div className="flex items-center justify-between border-t border-slate-100 pt-3">
          {/* Meta Info */}
          <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-500">
            <span>{project.floors} floors</span>
            <span>·</span>
            <span>{project.rooms} rooms</span>
          </div>

          {/* Team Avatars */}
          <div className="flex -space-x-2">
            {project.team.slice(0, 3).map((member, i) => (
              <div
                key={i}
                className="w-6 h-6 rounded-full bg-gradient-to-br from-electric to-purple border-2 border-white flex items-center justify-center text-[9px] font-bold text-white shadow-2xs"
                title={member.name}
              >
                {member.avatar}
              </div>
            ))}
            {project.team.length > 3 && (
              <div className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[9px] font-bold text-slate-600">
                +{project.team.length - 3}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
