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
                ? "bg-[#191F28] dark:bg-[#F2F4F6] text-white dark:text-[#101012] shadow-xs"
                : "bg-white dark:bg-[#1B1D22] text-[#6B7684] dark:text-[#B0B8C1] border border-[#E5E8EB] dark:border-[#2C3039] hover:bg-[#F2F4F6] dark:hover:bg-[#252830]"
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
