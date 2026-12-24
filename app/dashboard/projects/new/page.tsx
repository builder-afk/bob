"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Home,
  Building2,
  Building,
  Layers,
  Store,
  Upload,
  ArrowRight,
  ArrowLeft,
  MapPin,
  User,
  FileText,
  Check,
} from "lucide-react";
import { useProjectStore } from "@/store/useProjectStore";

const types = [
  { id: "house", label: "House", icon: Home, gradient: "from-blue-600 to-cyan-500" },
  { id: "villa", label: "Villa", icon: Building2, gradient: "from-purple-600 to-pink-500" },
  { id: "apartment", label: "Apartment", icon: Building, gradient: "from-amber-500 to-orange-500" },
  { id: "office", label: "Office", icon: Layers, gradient: "from-emerald-600 to-teal-500" },
  { id: "commercial", label: "Commercial", icon: Store, gradient: "from-rose-600 to-red-500" },
];

export default function NewProjectPage() {
  const router = useRouter();
  const addProject = useProjectStore((s) => s.addProject);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    type: "",
    name: "",
    description: "",
    location: "",
    client: "",
  });
  const [isDragging, setIsDragging] = useState(false);

  const update = (field: string, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleCreate = () => {
    const newProject = {
      id: `proj-${Date.now()}`,
      name: form.name || "Untitled Project",
      type: (form.type || "house") as "house" | "villa" | "apartment" | "office" | "commercial",
      description: form.description || "",
      location: form.location || "",
      client: form.client || "",
      status: "draft" as const,
      thumbnail: "",
      team: [{ name: "Kunal V.", avatar: "KV" }],
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
      views: 0,
      floors: 1,
      rooms: 4,
    };
    addProject(newProject);
    router.push(`/viewer/${newProject.id}`);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
          Create New Project
        </h1>
        <p className="text-slate-600 text-sm font-medium">
          Set up your property project and start building 3D walkthroughs.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2 p-3 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
        {["Type", "Details", "Upload"].map((label, i) => (
          <div key={label} className="flex items-center gap-2 flex-1">
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                i < step
                  ? "bg-emerald-600 text-white"
                  : i === step
                  ? "bg-[#F26522] text-white shadow-xs"
                  : "bg-slate-100 text-slate-500 font-semibold"
              }`}
            >
              {i < step ? <Check className="w-4 h-4" /> : i + 1}
            </div>
            <span
              className={`text-xs font-semibold ${
                i <= step ? "text-slate-900" : "text-slate-400"
              }`}
            >
              {label}
            </span>
            {i < 2 && (
              <div
                className={`flex-1 h-0.5 ${
                  i < step ? "bg-emerald-500" : "bg-slate-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 0: Project Type */}
      {step === 0 && (
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-5"
        >
          <h2 className="font-display text-base font-bold text-slate-900">
            Select Project Type
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {types.map((type) => (
              <button
                key={type.id}
                onClick={() => update("type", type.id)}
                className={`flex flex-col items-center gap-3 p-5 rounded-xl border transition-all cursor-pointer ${
                  form.type === type.id
                    ? "bg-[#F26522]/5 border-[#F26522] ring-2 ring-[#F26522]/20 shadow-xs"
                    : "bg-slate-50/70 border-slate-200/80 hover:bg-slate-100"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${type.gradient} flex items-center justify-center shadow-xs ${
                    form.type === type.id ? "scale-105" : ""
                  } transition-transform`}
                >
                  <type.icon className="w-6 h-6 text-white" />
                </div>
                <span
                  className={`text-sm font-bold ${
                    form.type === type.id ? "text-[#F26522]" : "text-slate-800"
                  }`}
                >
                  {type.label}
                </span>
              </button>
            ))}
          </div>
          <button
            onClick={() => setStep(1)}
            disabled={!form.type}
            className="w-full py-3 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white font-semibold text-sm shadow-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>Continue to Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      {/* Step 1: Details */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4"
        >
          <div>
            <label htmlFor="project-name" className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
              Project Name *
            </label>
            <div className="relative">
              <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                id="project-name"
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="e.g., Sunrise Luxury Villa"
                className="input-field !pl-10"
              />
            </div>
          </div>

          <div>
            <label htmlFor="project-desc" className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
              Project Description
            </label>
            <textarea
              id="project-desc"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Brief overview of the property architecture, square footage, and key highlights..."
              className="input-field min-h-[90px] resize-none"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="project-location" className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="project-location"
                  type="text"
                  value={form.location}
                  onChange={(e) => update("location", e.target.value)}
                  placeholder="City, State"
                  className="input-field !pl-10"
                />
              </div>
            </div>
            <div>
              <label htmlFor="project-client" className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                Client / Builder Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="project-client"
                  type="text"
                  value={form.client}
                  onChange={(e) => update("client", e.target.value)}
                  placeholder="e.g. Prestige Group"
                  className="input-field !pl-10"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-3">
            <button
              onClick={() => setStep(0)}
              className="py-2.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-sm font-semibold flex items-center justify-center gap-2 flex-1 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => setStep(2)}
              className="py-2.5 px-5 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white text-sm font-semibold flex items-center justify-center gap-2 flex-1 shadow-xs transition-colors cursor-pointer"
            >
              <span>Continue to Upload</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

      {/* Step 2: Upload */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-6"
        >
          <div
            className={`rounded-2xl border-2 border-dashed p-10 text-center transition-all ${
              isDragging
                ? "border-[#F26522] bg-[#F26522]/5"
                : "border-slate-300 hover:border-slate-400 bg-slate-50/50"
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
            }}
          >
            <div className="w-14 h-14 rounded-2xl bg-[#F26522]/10 flex items-center justify-center mx-auto mb-3 shadow-2xs">
              <Upload className="w-7 h-7 text-[#F26522]" />
            </div>
            <h3 className="font-display text-base font-bold text-slate-900 mb-1">
              Upload 2D Floor Plans or 3D Models
            </h3>
            <p className="text-xs text-slate-500 mb-5 max-w-sm mx-auto font-medium">
              Drag and drop CAD/BIM files here, or click to browse. Supports PDF, PNG,
              JPG, DWG, DXF, OBJ, FBX, GLTF, GLB, and SKP.
            </p>
            <button className="py-2 px-5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold shadow-2xs transition-colors cursor-pointer">
              Browse Files
            </button>
          </div>

          {/* Format support badges */}
          <div className="flex flex-wrap gap-2 justify-center">
            {["PDF", "PNG", "DWG", "OBJ", "GLTF", "FBX", "SKP", "LiDAR"].map(
              (format) => (
                <span
                  key={format}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 text-xs text-slate-600 font-mono font-semibold"
                >
                  .{format.toLowerCase()}
                </span>
              )
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="py-2.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-sm font-semibold flex items-center justify-center gap-2 flex-1 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={handleCreate}
              className="py-2.5 px-5 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white text-sm font-semibold flex items-center justify-center gap-2 flex-1 shadow-xs transition-colors cursor-pointer"
            >
              <span>Create Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-center text-xs text-slate-500 font-medium">
            You can also skip file upload and upload plans later from the project editor.
          </p>
        </motion.div>
      )}
    </div>
  );
}
