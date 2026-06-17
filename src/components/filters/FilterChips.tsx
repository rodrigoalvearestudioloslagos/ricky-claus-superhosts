"use client";

import { cn } from "@/lib/utils";

export interface ChipOption {
  value: string;
  label: string;
}

export default function FilterChips({
  options,
  selected,
  onToggle,
  ariaLabel,
}: {
  options: ChipOption[];
  selected: string[];
  onToggle: (value: string) => void;
  ariaLabel?: string;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={ariaLabel}>
      {options.map((o) => {
        const active = selected.includes(o.value);
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(o.value)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition",
              active
                ? "bg-brand-600 text-white ring-brand-600"
                : "bg-white text-ink-700 ring-gray-200 hover:bg-gray-50",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
