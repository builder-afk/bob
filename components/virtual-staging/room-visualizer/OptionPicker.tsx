import { Check } from "lucide-react";
import type { VisualizerOption } from "@/lib/data/roomVisualizerData";

interface OptionPickerProps {
  title: string;
  options: VisualizerOption[];
  selectedId?: string;
  /** When set, multiple options can be toggled on/off independently. */
  selectedIds?: string[];
  disabled: boolean;
  onSelect: (id: string) => void;
  /** Called when a choice is likely, so its picture can be fetched early. */
  onPreview: (id: string) => void;
  onClearAll?: () => void;
  onSelectAll?: () => void;
  helperText?: string;
}

export default function OptionPicker({
  title,
  options,
  selectedId,
  selectedIds,
  disabled,
  onSelect,
  onPreview,
  onClearAll,
  onSelectAll,
  helperText,
}: OptionPickerProps) {
  const isMulti = selectedIds !== undefined;
  const isSelected = (id: string) => (isMulti ? selectedIds.includes(id) : id === selectedId);
  const allSelected = isMulti && options.length > 0 && options.every((o) => selectedIds.includes(o.id));
  const noneSelected = isMulti && selectedIds.length === 0;

  return (
    <fieldset disabled={disabled} className="min-w-0 transition-opacity disabled:opacity-50">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <legend className="font-heading text-2xl italic text-[#50372b]">{title}</legend>
        {isMulti && (onClearAll || onSelectAll) && (
          <div className="flex items-center gap-1.5">
            {onClearAll && (
              <button
                type="button"
                aria-pressed={noneSelected}
                onClick={onClearAll}
                className={`cursor-pointer rounded-full border px-3 py-1 text-[12px] font-medium transition-colors disabled:cursor-not-allowed ${
                  noneSelected
                    ? "border-[#F26522] bg-[#F26522] text-white"
                    : "border-[#50372b]/20 bg-white text-[#50372b]/80 hover:border-[#50372b]/40"
                }`}
              >
                Empty
              </button>
            )}
            {onSelectAll && (
              <button
                type="button"
                aria-pressed={allSelected}
                onClick={onSelectAll}
                className={`cursor-pointer rounded-full border px-3 py-1 text-[12px] font-medium transition-colors disabled:cursor-not-allowed ${
                  allSelected
                    ? "border-[#F26522] bg-[#F26522] text-white"
                    : "border-[#50372b]/20 bg-white text-[#50372b]/80 hover:border-[#50372b]/40"
                }`}
              >
                All together
              </button>
            )}
          </div>
        )}
      </div>
      {helperText && <p className="mb-3 text-[13px] leading-snug text-[#50372b]/70">{helperText}</p>}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
        {options.map((option) => {
          const selected = isSelected(option.id);
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(option.id)}
              onPointerEnter={() => onPreview(option.id)}
              onFocus={() => onPreview(option.id)}
              className={`flex min-w-0 cursor-pointer flex-col gap-2 rounded-2xl border-2 p-2 text-left transition-colors disabled:cursor-not-allowed lg:flex-row lg:items-center lg:gap-3 ${
                selected ? "border-[#F26522] bg-[#F26522]/8" : "border-[#50372b]/10 bg-white hover:border-[#50372b]/30"
              }`}
            >
              <span className="relative block h-16 w-full shrink-0 overflow-hidden rounded-xl lg:h-14 lg:w-20">
                {/* eslint-disable-next-line @next/next/no-img-element -- already small WebP files */}
                <img src={option.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                {selected && (
                  <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#F26522] text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                )}
              </span>
              <span className="min-w-0 px-0.5">
                <span className="block text-[15px] font-semibold leading-tight text-[#50372b]">{option.name}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-[#50372b]/70">{option.detail}</span>
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
