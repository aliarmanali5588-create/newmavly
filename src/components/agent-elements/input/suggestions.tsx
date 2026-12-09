import React from 'react';

export type SuggestionItem = {
  id?: string;
  label: string;
  prompt?: string;
};

export type SuggestionsProps = {
  items: SuggestionItem[];
  onSelect: (item: SuggestionItem) => void;
  className?: string;
  itemClassName?: string;
};

export function Suggestions({ items, onSelect, className }: SuggestionsProps) {
  if (!items || items.length === 0) return null;
  return (
    <div className={`flex flex-wrap gap-2 ${className ?? ''}`}>
      {items.map((item, idx) => (
        <button
          key={item.id ?? idx}
          type="button"
          onClick={() => onSelect(item)}
          className="rounded-full border border-[rgba(24,28,25,0.12)] bg-white px-3 py-1 text-[12px] font-medium text-[#424A43] hover:border-[#576A5A] hover:text-[#181C19] transition-colors cursor-pointer"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
