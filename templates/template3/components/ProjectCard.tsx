import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { MonographProjectSpec } from '../data/monographData';
import { ImageReveal } from './ImageReveal';
import { CursorLabel } from './CursorLabel';

interface ProjectCardProps {
  project: MonographProjectSpec;
  onOpenProject: (slug: MonographProjectSpec['slug']) => void;
  variantOverride?: MonographProjectSpec['layoutVariant'];
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenProject,
  variantOverride,
}) => {
  const variant = variantOverride ?? project.layoutVariant;

  const isHorizontalOrAsymmetric =
    variant === 'horizontal' || variant === 'asymmetric';

  const aspectClass =
    variant === 'full-width'
      ? 'aspect-[16/9] sm:aspect-[21/10]'
      : variant === 'narrow'
        ? 'aspect-[4/3] sm:aspect-[10/9]'
        : variant === 'asymmetric'
          ? 'aspect-[3/4] sm:aspect-[4/5]'
          : 'aspect-[4/3]';

  return (
    <article className="group border-b border-[rgba(17,17,17,0.14)] pb-12">
      <button
        type="button"
        onClick={() => onOpenProject(project.slug)}
        className="block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
      >
        {isHorizontalOrAsymmetric ? (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div
              className={
                variant === 'asymmetric'
                  ? 'lg:col-span-5 lg:order-2'
                  : 'lg:col-span-7'
              }
            >
              <CursorLabel label={`View ${project.codeTitle}`}>
                <ImageReveal
                  src={project.heroImage}
                  alt={project.heroAlt}
                  aspectClass={aspectClass}
                  imgClassName="group-hover:opacity-95"
                  fallbackLabel={project.codeTitle}
                />
              </CursorLabel>
            </div>

            <div
              className={`flex flex-col justify-between space-y-5 pt-1 ${
                variant === 'asymmetric'
                  ? 'lg:col-span-7 lg:order-1'
                  : 'lg:col-span-5'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[rgba(17,17,17,0.14)] pb-3">
                  <span className="t3-mono text-[11px] uppercase tracking-[0.18em] text-[#77746D]">
                    {project.index} · {project.categoryLabel}
                  </span>
                  <span className="t3-mono text-[11px] text-[#77746D] tabular-nums">
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-5 t3-editorial text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[#111111] transition-colors duration-150 group-hover:text-[#77746D]">
                  {project.codeTitle}
                </h3>
                <p className="mt-1.5 text-[14px] font-medium text-[#171717]">
                  {project.subtitle}
                </p>
                <p className="mt-4 max-w-[44ch] text-[14.5px] leading-[1.68] text-[#77746D]">
                  {project.summary}
                </p>
              </div>

              <div className="inline-flex items-center gap-2 pt-2 text-[13px] font-medium text-[#111111]">
                <span className="border-b border-[#111111] pb-0.5 transition-colors group-hover:border-[#C6E56B] group-hover:bg-[#111111] group-hover:px-2 group-hover:py-0.5 group-hover:text-[#C6E56B]">
                  Read Project Monograph
                </span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <CursorLabel label={`View ${project.codeTitle}`}>
              <ImageReveal
                src={project.heroImage}
                alt={project.heroAlt}
                aspectClass={aspectClass}
                imgClassName="group-hover:opacity-95"
                fallbackLabel={project.codeTitle}
              />
            </CursorLabel>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-end">
              <div className="md:col-span-6">
                <div className="flex items-center gap-3 t3-mono text-[11px] uppercase tracking-[0.18em] text-[#77746D]">
                  <span>{project.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{project.categoryLabel}</span>
                </div>
                <h3 className="mt-2 t3-editorial text-[clamp(2.15rem,4vw,3.35rem)] font-medium leading-[1] tracking-[-0.025em] text-[#111111] transition-colors duration-150 group-hover:text-[#77746D]">
                  {project.codeTitle}
                </h3>
              </div>

              <div className="flex flex-col items-start justify-between gap-4 md:col-span-6 md:flex-row md:items-end">
                <p className="max-w-[40ch] text-[14px] leading-[1.62] text-[#77746D]">
                  {project.summary}
                </p>
                <span className="inline-flex shrink-0 items-center gap-1.5 border border-[rgba(17,17,17,0.2)] bg-[#FBFAF7] px-3.5 py-2 text-[12px] font-medium text-[#111111] transition-colors group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#C6E56B]">
                  <span>Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        )}
      </button>
    </article>
  );
};
