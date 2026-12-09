import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  INSIGHT_CATEGORIES,
  MERIDIAN_INSIGHTS,
  type InsightCategory,
  type InsightSlug,
} from '../data/corporateData';
import { Breadcrumb } from '../components/Breadcrumb';
import { InsightCard } from '../components/InsightCard';
import { ConsultationCTASection } from '../sections/ConsultationCTASection';

export interface InsightsProps {
  selectedCategory: InsightCategory;
  onSelectCategory: (category: InsightCategory) => void;
  onNavigateHome: () => void;
  onOpenArticle: (slug: InsightSlug) => void;
  onConsult: () => void;
}

export const Insights: React.FC<InsightsProps> = ({
  selectedCategory,
  onSelectCategory,
  onNavigateHome,
  onOpenArticle,
  onConsult,
}) => {
  const featuredArticle =
    MERIDIAN_INSIGHTS.find((item) => item.featured) ?? MERIDIAN_INSIGHTS[0];

  const filteredArticles =
    selectedCategory === 'All'
      ? MERIDIAN_INSIGHTS
      : MERIDIAN_INSIGHTS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: onNavigateHome },
              { label: 'Insights' },
            ]}
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5276D8]">
                Business Insights &amp; Research
              </p>
              <h1
                className="t8-display mt-3 text-4xl font-semibold leading-[1.1] text-[#172B3A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Perspectives on capital discipline, leadership alignment, and execution.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#54606A]">
                Curated briefings authored by Meridian Partners’ sample practice directors across corporate strategy, operations, and pricing.
              </p>
            </div>
          </div>

          {/* Featured Insight Spotlight */}
          <article className="mt-10 grid grid-cols-1 overflow-hidden border border-[#172B3A]/14 bg-[#FFFFFF] lg:grid-cols-12">
            <div className="aspect-[16/10] w-full bg-[#E5E8EB] lg:col-span-6 lg:aspect-auto">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.imageAlt}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#747F89]">
                  <span className="font-semibold text-[#5276D8]">
                    Featured · {featuredArticle.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                </div>
                <h2 className="t8-display mt-3 text-2xl font-semibold leading-snug text-[#172B3A] sm:text-3xl">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(featuredArticle.slug)}
                    className="cursor-pointer text-left transition-colors hover:text-[#5276D8]"
                  >
                    {featuredArticle.title}
                  </button>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#54606A]">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#172B3A]/10 pt-5 text-xs text-[#747F89]">
                <span>
                  {featuredArticle.author} · {featuredArticle.date}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenArticle(featuredArticle.slug)}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-[#172B3A] hover:text-[#5276D8]"
                >
                  <span>Read Briefing</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter insight articles by category"
            className="mt-10 flex flex-wrap gap-2"
          >
            {INSIGHT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[40px] border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'border-[#172B3A] bg-[#172B3A] text-[#FFFFFF]'
                      : 'border-[#172B3A]/18 bg-[#FFFFFF] text-[#54606A] hover:border-[#172B3A] hover:text-[#172B3A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
          {filteredArticles.length === 0 ? (
            <div className="border border-[#172B3A]/12 bg-[#F7F7F3] p-10 text-center text-sm text-[#54606A]">
              No insights match this topic filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <InsightCard
                  key={article.slug}
                  article={article}
                  onOpenArticle={onOpenArticle}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ConsultationCTASection onConsult={onConsult} />
    </div>
  );
};
