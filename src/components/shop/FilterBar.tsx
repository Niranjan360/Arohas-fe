"use client";

import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/lib/products";

const filters: { value: ProductCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "whole", label: "Whole" },
  { value: "pieces", label: "Pieces" },
  { value: "gift", label: "Gift Packs" },
];

interface FilterBarProps {
  active: ProductCategory;
  onChange: (category: ProductCategory) => void;
}

export default function FilterBar({ active, onChange }: FilterBarProps) {
  return (
    <div
      className="flex flex-wrap justify-center gap-2 sm:gap-3"
      role="tablist"
      aria-label="Product filters"
    >
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          role="tab"
          aria-selected={active === filter.value}
          onClick={() => onChange(filter.value)}
          className={cn(
            "min-h-10 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-all duration-300 sm:px-5",
            active === filter.value
              ? "border-gold bg-gold text-rich-dark"
              : "border-[rgba(201,168,76,0.35)] bg-transparent text-medium-text hover:border-gold hover:text-gold"
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
