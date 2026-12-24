"use client";

import { useState } from "react";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { motion } from "@/lib/motion";
import {
  Users,
  UserPlus,
  Mail,
  Shield,
  MoreVertical,
  Search,
  Crown,
  Eye,
  Edit3,
} from "lucide-react";

const teamMembers = [
  {
    id: "1",
    name: "Kunal Verma",
    email: "kunal@houseverse.ai",
    role: "Admin",
    avatar: "KV",
    gradient: "from-electric to-purple",
    status: "online",
    projects: 6,
    lastActive: "Active now",
  },
  {
    id: "2",
    name: "Ananya Mehta",
    email: "ananya@studio-am.com",
    role: "Editor",
    avatar: "AM",
    gradient: "from-purple-500 to-pink-500",
    status: "online",
    projects: 4,
    lastActive: "2 min ago",
  },
  {
    id: "3",
    name: "Rajesh Sharma",
    email: "rajesh@prestige.com",
    role: "Editor",
    avatar: "RS",
    gradient: "from-blue-500 to-cyan-500",
    status: "online",
    projects: 3,
    lastActive: "15 min ago",
  },
  {
    id: "4",
    name: "David Chen",
    email: "david@chen-interiors.com",
    role: "Viewer",
    avatar: "DC",
    gradient: "from-emerald to-teal-500",
    status: "offline",
    projects: 2,
    lastActive: "3 hours ago",
  },
  {
    id: "5",
    name: "Priya Nair",
    email: "priya@lt-construction.com",
    role: "Editor",
    avatar: "PN",
    gradient: "from-amber-500 to-orange-500",
    status: "offline",
    projects: 2,
    lastActive: "1 day ago",
  },
  {
    id: "6",
    name: "Michael Torres",
    email: "michael.t@gmail.com",
    role: "Client",
    avatar: "MT",
    gradient: "from-rose-500 to-pink-500",
    status: "offline",
    projects: 1,
    lastActive: "5 days ago",
  },
];

const roleIcons: Record<string, typeof Shield> = {
  Admin: Crown,
  Editor: Edit3,
  Viewer: Eye,
  Client: Users,
};

const roleBadgeColors: Record<string, string> = {
  Admin: "bg-purple-50 text-purple-700 border border-purple-200",
  Editor: "bg-blue-50 text-blue-700 border border-blue-200",
  Viewer: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  Client: "bg-amber-50 text-amber-700 border border-amber-200",
};

export default function TeamPage() {
  const [search, setSearch] = useState("");
  const settledSearch = useDebouncedValue(search);
  const [showInvite, setShowInvite] = useState(false);

  const filtered = teamMembers.filter(
    (m) =>
      m.name.toLowerCase().includes(settledSearch.toLowerCase()) ||
      m.email.toLowerCase().includes(settledSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
            Team Members
          </h1>
          <p className="text-slate-600 text-sm font-medium">
            Manage your project collaborators, roles, and workspace permissions.
          </p>
        </div>
        <button
          onClick={() => setShowInvite(!showInvite)}
          className="self-start sm:self-auto py-2.5 px-5 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white text-sm font-semibold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite Member</span>
        </button>
      </div>

      {/* Invite Modal / Expandable Card */}
      {showInvite && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm"
        >
          <h3 className="font-display text-base font-bold text-slate-900 mb-3">
            Invite New Collaborator
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                placeholder="colleague@company.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-sm focus:bg-white focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/15 outline-none transition-all"
              />
            </div>
            <select className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm font-medium focus:bg-white focus:border-[#F26522] outline-none cursor-pointer">
              <option>Editor</option>
              <option>Viewer</option>
              <option>Client</option>
            </select>
            <button className="py-2.5 px-5 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white text-sm font-semibold transition-colors cursor-pointer">
              Send Invite
            </button>
          </div>
        </motion.div>
      )}

      {/* Search & Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search members by name or email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200/90 text-slate-900 placeholder:text-slate-400 text-sm focus:border-slate-300 shadow-2xs outline-none transition-all"
          />
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-600 font-medium">
          <span>
            <strong className="text-slate-900 font-bold">{teamMembers.length}</strong> total members
          </span>
          <span>·</span>
          <span>
            <strong className="text-emerald-600 font-bold">
              {teamMembers.filter((m) => m.status === "online").length}
            </strong>{" "}
            online now
          </span>
        </div>
      </div>

      {/* Team Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/90 border-b border-slate-200/80">
                <th className="text-xs font-semibold text-slate-600 uppercase tracking-wider px-6 py-3.5">
                  Member
                </th>
                <th className="text-xs font-semibold text-slate-600 uppercase tracking-wider px-6 py-3.5">
                  Role
                </th>
                <th className="text-xs font-semibold text-slate-600 uppercase tracking-wider px-6 py-3.5 hidden sm:table-cell">
                  Assigned Projects
                </th>
                <th className="text-xs font-semibold text-slate-600 uppercase tracking-wider px-6 py-3.5 hidden md:table-cell">
                  Last Active
                </th>
                <th className="w-10 px-6 py-3.5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((member, i) => {
                const RoleIcon = roleIcons[member.role] || Shield;
                return (
                  <motion.tr
                    key={member.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3.5">
                        <div className="relative shrink-0">
                          <div
                            className={`w-9 h-9 rounded-lg bg-gradient-to-br ${member.gradient} flex items-center justify-center text-xs font-bold text-white shadow-2xs`}
                          >
                            {member.avatar}
                          </div>
                          <span
                            className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
                              member.status === "online"
                                ? "bg-emerald-500"
                                : "bg-slate-300"
                            }`}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {member.name}
                          </p>
                          <p className="text-xs text-slate-500 truncate">{member.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${roleBadgeColors[member.role]}`}
                      >
                        <RoleIcon className="w-3.5 h-3.5" />
                        {member.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-800 hidden sm:table-cell">
                      {member.projects} {member.projects === 1 ? "project" : "projects"}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium hidden md:table-cell">
                      {member.lastActive}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-all cursor-pointer">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
