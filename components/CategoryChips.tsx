import React from "react";
import { Layers } from "lucide-react";
import { CATEGORY_MAP } from "@/types/link";

interface CategoryChipsProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function CategoryChips({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryChipsProps) {
  if (categories.length <= 2) return null;

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5 scrollbar-none -mx-1 px-1">
      {categories.map((catKey) => {
        const label = CATEGORY_MAP[catKey] || catKey;
        const isSelected = selectedCategory === catKey;

        return (
          <button
            key={catKey}
            type="button"
            onClick={() => onSelectCategory(catKey)}
            className={`h-8 px-3.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all duration-150 flex items-center gap-1 shrink-0 ${
              isSelected
                ? "bg-[#191F28] text-white shadow-xs"
                : "bg-white text-[#6B7684] border border-[#E5E8EB] hover:bg-[#F2F4F6]"
            }`}
          >
            {catKey === "all" && <Layers className="w-3.5 h-3.5" />}
            {label}
          </button>
        );
      })}
    </div>
  );
}
