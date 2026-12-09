import React from 'react';
import { MERIDIAN_INSIGHTS, type InsightSlug } from '../data/corporateData';
import { Button } from '../components/Button';
import { InsightCard } from '../components/InsightCard';
import { SectionHeading } from '../components/SectionHeading';

export interface BusinessInsightsSectionProps {
  onOpenArticle: (slug: InsightSlug) => void;
  onViewAllInsights: () => void;
}

export const BusinessInsightsSection: React.FC<
  BusinessInsightsSectionProps
> = ({ onOpenArticle, onViewAllInsights }) => {
  const curated = MERIDIAN_INSIGHTS.slice(0, 3);

  return (
    <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Business Insights"
            title="Executive perspectives on strategy, leadership, and operating cadence."
          />
          <Button variant="secondary" size="md" onClick={onViewAllInsights}>
            Browse Insights
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {curated.map((article) => (
            <InsightCard
              key={article.slug}
              article={article}
              onOpenArticle={onOpenArticle}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
