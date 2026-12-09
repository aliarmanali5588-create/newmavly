import React from 'react';
import {
  NORTHSTAR_CATEGORIES,
  type NorthstarWorkCategory,
} from '../data/projects';

export interface ProjectFilterProps {
  selectedCategory: NorthstarWorkCategory;
  onSelectCategory: (cat: NorthstarWorkCategory) => void;
  visibleCount: number;
}

export const ProjectFilter: React.FC<ProjectFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  visibleCount,
}) => {
  return (
    <div className="flex flex-col gap-4 border-y border-white/12 py-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by discipline">
        {NORTHSTAR_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category)}
              className={`border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                isActive
                  ? 'border-[#FF613F] bg-[#FF613F] text-[#111315]'
                  : 'border-white/14 bg-transparent text-[#969A9E] hover:border-white/40 hover:text-[#F4F2ED]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <span className="t5-tabular text-[11px] uppercase tracking-[0.18em] text-[#969A9E]">
        {visibleCount} {visibleCount === 1 ? 'Illustrative Study' : 'Illustrative Studies'}
      </span>
    </div>
  );
};
