import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { getAllTemplates } from '../../../../templates/registry';
import type { LazyTemplateEntry, TemplateCategory } from '../../../../templates/types';

interface TemplatesGalleryPageProps {
  onSelectTemplate: (templateId: string) => void;
}

const CATEGORIES: TemplateCategory[] = [
  'All',
  'Business',
  'SaaS',
  'Creative Portfolio',
  'E-commerce',
  'Agency',
  'Restaurant',
  'Architecture',
  'Hotel',
];

const easeMinimal = [0.16, 1, 0.3, 1] as const;

export const TemplatesGalleryPage: React.FC<TemplatesGalleryPageProps> = ({
  onSelectTemplate,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>('All');

  const allTemplates = useMemo(() => getAllTemplates(), []);

  const filteredTemplates = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allTemplates.filter((t) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        t.category === selectedCategory ||
        (selectedCategory === 'SaaS' && t.category === 'SaaS & Technology') ||
        (selectedCategory === 'Creative Portfolio' && t.category === 'Portfolio');
      const matchesSearch =
        !query ||
        t.name.toLowerCase().includes(query) ||
        t.category.toLowerCase().includes(query) ||
        t.styleLabel.toLowerCase().includes(query) ||
        t.tags.some((tag) => tag.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [allTemplates, selectedCategory, searchQuery]);

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.24, ease: easeMinimal }}
      className="mx-auto w-full max-w-[1200px] px-4 pb-14 pt-6 sm:px-8 sm:pb-16 sm:pt-10"
    >
      {/* Page Header */}
      <div className="max-w-3xl border-b border-[var(--color-divider)] pb-6">
        <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--color-accent)]">
          DESIGN LIBRARY
        </span>
        <h1 className="mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[32px]">
          Templates
        </h1>
        <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--color-text-secondary)]">
          Explore professionally crafted website templates and find the right starting point for your next project.
        </p>
      </div>

      {/* Search & Category Filters */}
      <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative w-full lg:max-w-[320px]">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
            strokeWidth={1.8}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search website templates..."
            aria-label="Search website templates"
            className="h-10 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] pl-10 pr-9 text-[13.5px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors duration-150 focus:border-[var(--color-accent)] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Template categories"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                  isActive
                    ? 'bg-[var(--color-accent)] text-[var(--color-accent-contrast)]'
                    : 'border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]/55 hover:text-[var(--color-text-primary)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive 3 / 2 / 1 Column Grid — NO hover lifting */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredTemplates.map((template: LazyTemplateEntry) => (
          <article
            key={template.id}
            className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors duration-200 hover:border-[var(--color-accent)]/60 sm:p-5"
          >
            <div>
              {/* Unique Template Poster with Hover-to-Preview Overlay */}
              <div className="relative aspect-[16/10.8] w-full overflow-hidden rounded-xl border border-[var(--color-divider)] bg-[var(--color-background)]">
                <img
                  src={template.previewPoster}
                  alt={`${template.name} preview poster`}
                  className="h-full w-full object-cover transition-opacity duration-200 md:group-hover:opacity-90"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/95 px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-text-primary)]">
                  {template.category}
                </span>

                {/* Desktop Hover / Keyboard Focus Overlay Preview Trigger */}
                <div className="pointer-events-none absolute inset-0 hidden items-end justify-end bg-gradient-to-t from-[#181C19]/35 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 md:flex md:group-hover:opacity-100 md:group-focus-within:opacity-100 [@media(hover:none)]:hidden">
                  <button
                    type="button"
                    onClick={() => onSelectTemplate(template.id)}
                    aria-label={`Preview ${template.name}`}
                    className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--color-surface-elevated)] px-3.5 py-2 text-[12.5px] font-medium text-[var(--color-text-primary)] shadow-sm transition-colors duration-150 hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-contrast)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                  >
                    <span>Preview</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
                    {template.name}
                  </h2>
                  <span className="shrink-0 text-[11px] font-medium text-[var(--color-text-muted)]">
                    {template.styleLabel}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.55] text-[var(--color-text-secondary)]">
                  {template.shortDescription}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--color-divider)] pt-4">
              <span className="text-[11.5px] font-medium text-[var(--color-text-muted)]">
                {template.pagesList.length} pages · 3D Hero
              </span>
              <button
                type="button"
                onClick={() => onSelectTemplate(template.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-background)] px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--color-text-primary)] opacity-100 transition-[opacity,background-color,border-color,color] duration-200 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 [@media(hover:none)]:opacity-100"
              >
                <span>Preview</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.85} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="mt-12 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-16 text-center">
          <p className="text-[15px] font-semibold text-[var(--color-text-primary)]">
            No matching templates found.
          </p>
          <p className="mt-1.5 text-[13.5px] text-[var(--color-text-muted)]">
            Try clearing your search or switching to a different category.
          </p>
          {(searchQuery || selectedCategory !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 cursor-pointer rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-background)] px-4 py-2 text-[12.5px] font-medium text-[var(--color-accent)] transition-colors hover:border-[var(--color-accent)]"
            >
              Reset filters
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
};
