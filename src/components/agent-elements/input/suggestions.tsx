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
          className="rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] px-3 py-1 text-[12px] font-medium text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
