"use client";

import { cn } from "@/lib/utils";

export interface ChipOption {
  id: string;
  label: string;
  count?: number;
}

export function ChipGroup({ label, options, value, onChange }: {
  label: string;
  options: ChipOption[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={cn(
            "shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition",
            value === option.id ? "bg-navy-900 text-white" : "bg-white text-navy-800 ring-1 ring-line hover:bg-navy-50",
          )}
        >
          {option.label}
          {option.count !== undefined && <span className="ml-1.5 text-xs opacity-70">{option.count}</span>}
        </button>
      ))}
    </div>
  );
}
