import type { ViewMode } from "./RoomViewport";

const VIEW_MODES: { id: ViewMode; label: string }[] = [
  { id: "before", label: "Before" },
  { id: "after", label: "After" },
  { id: "compare", label: "Compare" },
];

/** Before, After or Compare. */
export default function ViewModes({ mode, onChange }: { mode: ViewMode; onChange: (mode: ViewMode) => void }) {
  return (
    <div role="group" aria-label="View" className="flex rounded-full border border-[#50372b]/15 bg-white p-1">
      {VIEW_MODES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={mode === id}
          onClick={() => onChange(id)}
          className={`min-h-[44px] cursor-pointer rounded-full px-4 text-[15px] font-medium transition-colors ${
            mode === id ? "bg-[#50372b] text-white" : "text-[#50372b]/75 hover:text-[#50372b]"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
