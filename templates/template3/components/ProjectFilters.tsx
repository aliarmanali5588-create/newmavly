import React from 'react';
import type { WorkFilterCategory } from '../data/monographData';

interface ProjectFiltersProps {
  categories: readonly WorkFilterCategory[];
  activeCategory: WorkFilterCategory;
  onSelectCategory: (category: WorkFilterCategory) => void;
  counts?: Partial<Record<WorkFilterCategory, number>>;
}

export const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  counts,
}) => {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by discipline"
      className="flex flex-wrap items-center gap-2 border-b border-[rgba(17,17,17,0.14)] pb-4"
    >
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        const count = counts?.[cat];
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(cat)}
            className={`cursor-pointer border px-4 py-2 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
              isActive
                ? 'border-[#111111] bg-[#111111] text-[#C6E56B]'
                : 'border-[rgba(17,17,17,0.14)] bg-[#FBFAF7] text-[#171717] hover:border-[#111111]'
            }`}
          >
            <span>{cat}</span>
            {typeof count === 'number' && (
              <span
                className={`ml-2 t3-mono text-[11px] tabular-nums ${
                  isActive ? 'text-[#F4F1EA]' : 'text-[#77746D]'
                }`}
              >
                0{count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
