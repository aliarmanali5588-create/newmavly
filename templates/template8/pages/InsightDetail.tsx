import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  MERIDIAN_INSIGHTS,
  type InsightSlug,
} from '../data/corporateData';
import { Breadcrumb } from '../components/Breadcrumb';
import { Button } from '../components/Button';
import { ConsultationCTASection } from '../sections/ConsultationCTASection';

export interface InsightDetailProps {
  articleSlug: InsightSlug;
  onNavigateHome: () => void;
  onBackToInsights: () => void;
  onOpenArticle: (slug: InsightSlug) => void;
  onConsult: () => void;
}

export const InsightDetail: React.FC<InsightDetailProps> = ({
  articleSlug,
  onNavigateHome,
  onBackToInsights,
  onOpenArticle,
  onConsult,
}) => {
  const article =
    MERIDIAN_INSIGHTS.find((item) => item.slug === articleSlug) ??
    MERIDIAN_INSIGHTS[0];

  const siblingArticles = MERIDIAN_INSIGHTS.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 3);

  return (
    <div>
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-5xl px-6 py-14 sm:px-8 lg:py-20">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: onNavigateHome },
              { label: 'Insights', onClick: onBackToInsights },
              { label: article.category },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em]">
            <span className="font-semibold text-[#5276D8]">
              {article.category}
            </span>
            <span aria-hidden="true" className="text-[#747F89]">
              ·
            </span>
            <span className="text-[#747F89]">{article.readTime}</span>
            <span aria-hidden="true" className="text-[#747F89]">
              ·
            </span>
            <span className="text-[#747F89]">{article.date}</span>
          </div>

          <h1
            className="t8-display mt-4 text-3xl font-semibold leading-[1.12] text-[#172B3A] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {article.title}
          </h1>

          <p className="mt-4 text-sm font-medium text-[#54606A]">
            By {article.author}
          </p>
        </div>
      </section>

      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-5xl px-6 py-14 sm:px-8 lg:py-20">
          <div className="aspect-[16/9] w-full overflow-hidden border border-[#172B3A]/12 bg-[#E5E8EB]">
            <img
              src={article.image}
              alt={article.imageAlt}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="mx-auto mt-12 max-w-3xl">
            <p className="border-b border-[#172B3A]/12 pb-6 text-lg font-medium leading-relaxed text-[#172B3A]">
              {article.excerpt}
            </p>

            <div className="mt-8 space-y-6 text-base leading-[1.78] text-[#54606A]">
              {article.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-12 border-t border-[#172B3A]/12 pt-8">
              <Button variant="secondary" size="md" onClick={onBackToInsights}>
                <ArrowLeft className="h-4 w-4" />
                <span>Back to All Business Insights</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#747F89]">
            Further Reading
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {siblingArticles.map((other) => (
              <div
                key={other.slug}
                className="flex flex-col justify-between border border-[#172B3A]/12 bg-[#FFFFFF] p-6"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5276D8]">
                    {other.category} · {other.readTime}
                  </p>
                  <h3 className="t8-display mt-2 text-lg font-semibold text-[#172B3A]">
                    {other.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(other.slug)}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#172B3A] hover:text-[#5276D8]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTASection onConsult={onConsult} />
    </div>
  );
};
