"use client";

import { motion } from "framer-motion";
import {
  FolderOpen,
  Eye,
  Users,
  TrendingUp,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { useProjectStore } from "@/store/useProjectStore";
import ProjectCard from "@/components/dashboard/ProjectCard";

const stats = [
  {
    label: "Total Projects",
    value: "6",
    change: "+2 this month",
    icon: FolderOpen,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    label: "Active Tours",
    value: "4",
    change: "2 published",
    icon: Eye,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    label: "Total Views",
    value: "8,078",
    change: "+24% vs last month",
    icon: TrendingUp,
    gradient: "from-emerald to-teal-500",
  },
  {
    label: "Team Members",
    value: "5",
    change: "3 active now",
    icon: Users,
    gradient: "from-amber-500 to-orange-500",
  },
];

export default function DashboardPage() {
  const projects = useProjectStore((s) => s.projects);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
            Dashboard
          </h1>
          <p className="text-slate-600 text-sm font-medium">
            Welcome back. Here is an overview of your active property showcases and digital models.
          </p>
        </div>
        <Link
          href="/dashboard/projects/new"
          className="self-start sm:self-auto py-2.5 px-5 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white text-sm font-semibold flex items-center gap-2 shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-sm transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-2xs`}
              >
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </div>
            <p className="font-display text-3xl font-bold text-slate-900 mb-0.5">
              {stat.value}
            </p>
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-500 uppercase tracking-wider">
                {stat.label}
              </span>
              <span className="text-emerald-700 font-bold">
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Projects Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Recent Projects
          </h2>
          <button className="text-sm font-semibold text-[#F26522] hover:text-[#e05a1a] transition-colors cursor-pointer">
            View all projects
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 + i * 0.05 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
