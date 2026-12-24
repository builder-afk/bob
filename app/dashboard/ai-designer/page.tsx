"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Wand2,
  ArrowRight,
  Sofa,
  Lamp,
  BedDouble,
  UtensilsCrossed,
  Palette,
  Image as ImageIcon,
  RotateCcw,
  Check,
  Loader2,
} from "lucide-react";

const stylePresets = [
  {
    name: "Scandinavian",
    description: "Minimal, warm tones, natural materials",
    gradient: "from-amber-100 to-orange-100",
    textColor: "text-amber-950 font-bold",
    descColor: "text-amber-900/80 font-medium",
  },
  {
    name: "Modern Luxury",
    description: "Sleek finishes, dark tones, gold accents",
    gradient: "from-slate-800 to-zinc-900",
    textColor: "text-white font-bold",
    descColor: "text-white/80 font-medium",
  },
  {
    name: "Industrial",
    description: "Exposed brick, metal, raw wood",
    gradient: "from-stone-600 to-stone-800",
    textColor: "text-white font-bold",
    descColor: "text-white/80 font-medium",
  },
  {
    name: "Japandi",
    description: "Japanese minimalism meets Nordic",
    gradient: "from-stone-200 to-neutral-300",
    textColor: "text-stone-900 font-bold",
    descColor: "text-stone-800/80 font-medium",
  },
  {
    name: "Art Deco",
    description: "Bold patterns, geometric, luxurious",
    gradient: "from-amber-600 to-yellow-700",
    textColor: "text-white font-bold",
    descColor: "text-white/80 font-medium",
  },
  {
    name: "Coastal",
    description: "Soft blues, whites, natural textures",
    gradient: "from-sky-200 to-blue-300",
    textColor: "text-sky-950 font-bold",
    descColor: "text-sky-900/80 font-medium",
  },
  {
    name: "Bohemian",
    description: "Eclectic, colorful, layered textures",
    gradient: "from-rose-500 to-purple-600",
    textColor: "text-white font-bold",
    descColor: "text-white/85 font-medium",
  },
  {
    name: "Contemporary",
    description: "Clean lines, neutral palette, open space",
    gradient: "from-slate-200 to-stone-300",
    textColor: "text-slate-900 font-bold",
    descColor: "text-slate-800/80 font-medium",
  },
];

const furnitureCategories = [
  { icon: Sofa, label: "Living Room", count: 42 },
  { icon: BedDouble, label: "Bedroom", count: 36 },
  { icon: UtensilsCrossed, label: "Kitchen", count: 28 },
  { icon: Lamp, label: "Lighting", count: 54 },
  { icon: Palette, label: "Decor", count: 67 },
  { icon: ImageIcon, label: "Wall Art", count: 31 },
];

const recentPrompts = [
  "Make the living room feel warm and cozy with earthy tones",
  "Add a king-size bed with tufted headboard",
  "Change all walls to a soft sage green",
  "Style the kitchen as modern farmhouse",
  "Add pendant lights over the kitchen island",
];

export default function AIDesignerPage() {
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationComplete, setGenerationComplete] = useState(false);

  const handleGenerate = () => {
    if (!prompt && !selectedStyle) return;
    setIsGenerating(true);
    setGenerationComplete(false);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerationComplete(true);
    }, 3000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple to-pink-500 flex items-center justify-center shadow-md">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            AI Interior Designer
          </h1>
          <p className="text-slate-600 text-sm font-medium">
            Describe a mood, pick a style, and let AI transform your space.
          </p>
        </div>
      </div>

      {/* Prompt Input Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs"
      >
        <label
          htmlFor="ai-prompt"
          className="text-sm font-semibold text-slate-900 mb-2.5 block"
        >
          Describe your vision
        </label>
        <div className="relative">
          <textarea
            id="ai-prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Make this room Scandinavian with warm lighting and a cozy reading nook..."
            className="w-full p-4 rounded-xl bg-slate-50/80 border border-slate-200/90 text-slate-900 placeholder:text-slate-400 font-normal focus:bg-white focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/15 outline-none transition-all min-h-[120px] resize-none text-base pr-14"
            rows={4}
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating || (!prompt && !selectedStyle)}
            className="absolute right-3 bottom-3 w-10 h-10 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] flex items-center justify-center text-white shadow-md transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            aria-label="Generate design"
          >
            {isGenerating ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Wand2 className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Recent Prompts */}
        <div className="mt-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Suggested prompts
          </p>
          <div className="flex flex-wrap gap-2">
            {recentPrompts.map((p) => (
              <button
                key={p}
                onClick={() => setPrompt(p)}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200/60 font-medium transition-all truncate max-w-[280px]"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Generation Result */}
      {isGenerating && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-8 text-center border border-slate-200/80 shadow-xs"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple to-electric flex items-center justify-center mx-auto mb-4 shadow-md">
            <Wand2 className="w-8 h-8 text-white animate-spin" />
          </div>
          <h3 className="font-display text-xl font-bold text-slate-900 mb-1.5">
            AI is designing your space...
          </h3>
          <p className="text-sm text-slate-600 font-medium max-w-md mx-auto">
            Analyzing room geometry, matching lighting presets, and arranging curated furniture sets.
          </p>
          <div className="mt-5 flex justify-center gap-6 text-xs font-medium text-slate-600">
            <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
              <Check className="w-4 h-4 text-emerald-600" /> Room detected
            </span>
            <span className="flex items-center gap-1.5 text-[#F26522] font-semibold">
              <Loader2 className="w-4 h-4 animate-spin text-[#F26522]" /> Placing furniture
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-2 h-2 rounded-full bg-slate-300" /> Applying materials
            </span>
          </div>
        </motion.div>
      )}

      {generationComplete && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-6 border border-emerald-300 shadow-sm"
        >
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
              <Check className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Design Complete!</h3>
              <p className="text-xs text-slate-600 font-medium">
                AI applied {selectedStyle || "custom"} styling with 12 furniture items and 4 material variations.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex-1 py-2.5 px-4 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors">
              <span>View in 3D Showroom</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setGenerationComplete(false);
                setPrompt("");
                setSelectedStyle(null);
              }}
              className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Style Presets */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs"
        >
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Style Presets
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {stylePresets.map((style) => (
              <button
                key={style.name}
                onClick={() => {
                  setSelectedStyle(style.name);
                  setPrompt(`Apply ${style.name} style to the selected room`);
                }}
                className={`relative rounded-xl p-4 text-left transition-all overflow-hidden group shadow-2xs ${
                  selectedStyle === style.name
                    ? "ring-2 ring-[#F26522] ring-offset-2 ring-offset-white shadow-md scale-[1.02]"
                    : "hover:scale-[1.02] hover:shadow-xs"
                }`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${style.gradient} opacity-95 group-hover:opacity-100 transition-opacity`}
                />
                <div className="relative z-10">
                  <p className={`text-sm font-bold ${style.textColor}`}>
                    {style.name}
                  </p>
                  <p className={`text-xs mt-0.5 ${style.descColor}`}>
                    {style.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Furniture Catalog */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs"
        >
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Furniture Catalog
          </h2>
          <div className="space-y-2.5">
            {furnitureCategories.map((cat) => (
              <button
                key={cat.label}
                className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl bg-slate-50/70 hover:bg-slate-100/90 border border-slate-200/60 hover:border-slate-300 transition-all group text-left cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center text-slate-600 group-hover:text-[#F26522] group-hover:border-[#F26522]/30 transition-colors shadow-2xs">
                  <cat.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 group-hover:text-slate-950 transition-colors">
                    {cat.label}
                  </p>
                  <p className="text-xs text-slate-500 font-medium">
                    {cat.count} items available
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#F26522] transition-colors" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
