import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { InsightArticle, InsightSlug } from '../data/corporateData';

export interface InsightCardProps {
  article: InsightArticle;
  onOpenArticle: (slug: InsightSlug) => void;
}

export const InsightCard: React.FC<InsightCardProps> = ({
  article,
  onOpenArticle,
}) => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article className="group flex flex-col justify-between border border-[#172B3A]/12 bg-[#FFFFFF] transition-colors duration-200 hover:border-[#5276D8]/60">
      <div>
        <button
          type="button"
          onClick={() => onOpenArticle(article.slug)}
          className="block aspect-[16/10] w-full overflow-hidden border-b border-[#172B3A]/10 bg-[#E5E8EB] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5276D8]"
        >
          {!imgErr ? (
            <img
              src={article.image}
              alt={article.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgErr(true)}
              className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-xs uppercase tracking-[0.16em] text-[#747F89]">
              {article.category}
            </div>
          )}
        </button>

        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#747F89]">
            <span className="font-semibold text-[#5276D8]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h3 className="t8-display mt-2.5 text-xl font-semibold leading-snug text-[#172B3A]">
            <button
              type="button"
              onClick={() => onOpenArticle(article.slug)}
              className="cursor-pointer text-left transition-colors hover:text-[#5276D8]"
            >
              {article.title}
            </button>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#54606A]">
            {article.excerpt}
          </p>
        </div>
      </div>

      <div className="border-t border-[#172B3A]/10 px-6 py-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] text-[#747F89]">{article.date}</span>
          <button
            type="button"
            onClick={() => onOpenArticle(article.slug)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#172B3A] transition-colors hover:text-[#5276D8]"
          >
            <span>Read</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
