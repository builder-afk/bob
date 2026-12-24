"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Eye,
  Clock,
  MousePointer,
  Monitor,
  Smartphone,
  Tablet,
  Globe,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

const overviewStats = [
  {
    label: "Total Views",
    value: "12,847",
    change: "+24.5%",
    trending: "up",
    icon: Eye,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    label: "Avg. Duration",
    value: "4m 32s",
    change: "+12.1%",
    trending: "up",
    icon: Clock,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    label: "Click Events",
    value: "3,456",
    change: "-3.2%",
    trending: "down",
    icon: MousePointer,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    label: "Unique Visitors",
    value: "8,234",
    change: "+18.7%",
    trending: "up",
    icon: Globe,
    gradient: "from-emerald to-teal-500",
  },
];

const topProjects = [
  { name: "Sunrise Villa", views: 3450, duration: "5m 12s", engagement: 92 },
  { name: "Heritage Commercial Center", views: 2100, duration: "4m 45s", engagement: 87 },
  { name: "Metro Heights", views: 856, duration: "3m 22s", engagement: 78 },
  { name: "Lakeside Villa", views: 3450, duration: "6m 01s", engagement: 95 },
  { name: "TechHub Office", views: 432, duration: "2m 58s", engagement: 72 },
];

const deviceBreakdown = [
  { device: "Desktop", icon: Monitor, percentage: 54, color: "bg-[#F26522]" },
  { device: "Mobile", icon: Smartphone, percentage: 34, color: "bg-purple-600" },
  { device: "Tablet", icon: Tablet, percentage: 12, color: "bg-cyan-500" },
];

const topRooms = [
  { name: "Living Room", views: 4320, percentage: 34 },
  { name: "Master Bedroom", views: 2890, percentage: 22 },
  { name: "Kitchen", views: 2145, percentage: 17 },
  { name: "Bathroom", views: 1780, percentage: 14 },
  { name: "Balcony", views: 1712, percentage: 13 },
];

const geoData = [
  { country: "India", visitors: 4520, percentage: 55 },
  { country: "United States", visitors: 1640, percentage: 20 },
  { country: "UAE", visitors: 820, percentage: 10 },
  { country: "United Kingdom", visitors: 574, percentage: 7 },
  { country: "Singapore", visitors: 410, percentage: 5 },
  { country: "Others", visitors: 270, percentage: 3 },
];

// Bar chart visualization
function MiniBarChart({ data }: { data: number[] }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-1.5 h-28 pt-4">
      {data.map((val, i) => (
        <div
          key={i}
          className="flex-1 bg-[#F26522]/30 hover:bg-[#F26522] rounded-t transition-colors cursor-pointer"
          style={{ height: `${Math.max(12, (val / max) * 100)}%` }}
          title={`${val} views`}
        />
      ))}
    </div>
  );
}

export default function AnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("30d");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
            Analytics & Tour Insights
          </h1>
          <p className="text-slate-600 text-sm font-medium">
            Track buyer engagement, 3D walkthrough retention, and device metrics.
          </p>
        </div>
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200/80 self-start sm:self-auto">
          {["7d", "30d", "90d", "1y"].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedPeriod === period
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-2xs`}
              >
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <span
                className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${
                  stat.trending === "up"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                {stat.trending === "up" ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {stat.change}
              </span>
            </div>
            <p className="font-display text-3xl font-bold text-slate-900 mb-0.5">
              {stat.value}
            </p>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Views Over Time */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                Views Over Time
              </h2>
              <p className="text-xs text-slate-500 font-medium">Daily impressions and tour starts</p>
            </div>
            <BarChart3 className="w-5 h-5 text-[#F26522]" />
          </div>
          <MiniBarChart
            data={[320, 450, 380, 520, 480, 610, 550, 720, 680, 890, 780, 950, 1020, 880, 1100, 960, 1200, 1050, 1340, 1180, 1420, 1290, 1500, 1380, 1600, 1450, 1720, 1580, 1800, 1650]}
          />
          <div className="flex items-center justify-between mt-3 text-xs text-slate-500 font-semibold border-t border-slate-100 pt-2.5">
            <span>May 1</span>
            <span>May 15</span>
            <span>May 30</span>
          </div>
        </motion.div>

        {/* Device Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.25 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs"
        >
          <h2 className="font-display text-base font-bold text-slate-900 mb-1">
            Device Breakdown
          </h2>
          <p className="text-xs text-slate-500 font-medium mb-5">Visitor hardware profile</p>
          <div className="space-y-4">
            {deviceBreakdown.map((d) => (
              <div key={d.device}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <d.icon className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-semibold text-slate-800">{d.device}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">
                    {d.percentage}%
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${d.color} rounded-full transition-all duration-700`}
                    style={{ width: `${d.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Projects */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs"
        >
          <h2 className="font-display text-base font-bold text-slate-900 mb-1">
            Top Performing Tours
          </h2>
          <p className="text-xs text-slate-500 font-medium mb-4">Ranked by total impressions</p>
          <div className="space-y-3">
            {topProjects.map((project, i) => (
              <div
                key={project.name}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-50/70 hover:bg-slate-100 border border-slate-100 transition-all cursor-pointer group"
              >
                <span className="text-xs text-slate-500 font-bold font-mono w-5">
                  #{i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 group-hover:text-[#F26522] transition-colors truncate">
                    {project.name}
                  </p>
                  <p className="text-xs text-slate-500 font-medium">
                    {project.views.toLocaleString()} views · {project.duration}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-700">
                    {project.engagement}%
                  </p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                    engagement
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Room Engagement */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.35 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs"
        >
          <h2 className="font-display text-base font-bold text-slate-900 mb-1">
            Room Engagement
          </h2>
          <p className="text-xs text-slate-500 font-medium mb-4">Most inspected spaces</p>
          <div className="space-y-3.5">
            {topRooms.map((room) => (
              <div key={room.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-semibold text-slate-800">{room.name}</span>
                  <span className="text-xs font-semibold text-slate-500">
                    {room.views.toLocaleString()} views
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#F26522] to-purple-600 rounded-full"
                    style={{ width: `${room.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Geographic Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs"
        >
          <h2 className="font-display text-base font-bold text-slate-900 mb-1">
            Visitor Geographic Reach
          </h2>
          <p className="text-xs text-slate-500 font-medium mb-4">Top visitor origins</p>
          <div className="space-y-2.5">
            {geoData.map((geo) => (
              <div
                key={geo.country}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50/60 hover:bg-slate-100 border border-slate-100 transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-slate-400" />
                  <span className="text-sm font-semibold text-slate-800">{geo.country}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-500 font-medium">
                    {geo.visitors.toLocaleString()}
                  </span>
                  <span className="text-sm font-bold text-slate-900 w-10 text-right">
                    {geo.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
