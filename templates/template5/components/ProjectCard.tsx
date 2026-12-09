import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { NorthstarProject } from '../data/projects';
import { CursorLabel } from './CursorLabel';

export interface ProjectCardProps {
  project: NorthstarProject;
  onOpenProject: (slug: string) => void;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenProject,
  index = 0,
}) => {
  const shouldReduce = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const isWide = project.layoutVariant === 'wide';
  const isSplit = project.layoutVariant === 'split';
  const isPortrait = project.layoutVariant === 'portrait';

  const aspectClass = isWide
    ? 'aspect-[16/9]'
    : isPortrait
      ? 'aspect-[3/4]'
      : 'aspect-[4/3]';

  if (isSplit) {
    return (
      <motion.article
        layout
        initial={shouldReduce ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: index * 0.05 }}
        className="md:col-span-12"
      >
        <button
          type="button"
          onClick={() => onOpenProject(project.slug)}
          className="group grid w-full grid-cols-1 overflow-hidden border border-white/12 bg-[#191C20] text-left transition-colors duration-200 hover:border-[#FF613F]/50 lg:grid-cols-12"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24282D] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
            {!imgError ? (
              <img
                src={project.heroImage}
                alt={project.heroAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-88"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-xs uppercase tracking-[0.2em] text-[#969A9E]">
                {project.title}
              </div>
            )}
            <div className="absolute right-4 bottom-4">
              <CursorLabel label="Inspect Case Study" />
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#969A9E]">
                <span className="t5-tabular text-[#FF613F]">{project.index}</span>
                <span>{project.illustrativeNote}</span>
              </div>

              <h3 className="t5-display mt-5 text-3xl font-bold text-[#F4F2ED] transition-colors group-hover:text-[#FF8A70] sm:text-4xl">
                {project.title}
              </h3>

              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-[#969A9E]">
                {project.disciplineLabel}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#E6E3DC]/80">
                {project.summary}
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-4 text-[11px] uppercase tracking-[0.18em] text-[#F4F2ED]">
              Explore Project →
            </div>
          </div>
        </button>
      </motion.article>
    );
  }

  return (
    <motion.article
      layout
      initial={shouldReduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className={
        isWide
          ? 'md:col-span-12'
          : isPortrait
            ? 'md:col-span-5'
            : 'md:col-span-7'
      }
    >
      <button
        type="button"
        onClick={() => onOpenProject(project.slug)}
        className="group flex h-full w-full flex-col overflow-hidden border border-white/12 bg-[#191C20] text-left transition-colors duration-200 hover:border-[#FF613F]/50"
      >
        <div className={`relative w-full overflow-hidden bg-[#24282D] ${aspectClass}`}>
          {!imgError ? (
            <img
              src={project.heroImage}
              alt={project.heroAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-88"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-xs uppercase tracking-[0.2em] text-[#969A9E]">
              {project.title}
            </div>
          )}

          <div className="absolute right-4 bottom-4">
            <CursorLabel label="Open Project" />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#969A9E]">
              <span>
                <span className="t5-tabular text-[#FF613F]">{project.index}</span> ·{' '}
                {project.disciplineLabel}
              </span>
              <span>Fictional Sample</span>
            </div>

            <h3 className="t5-display mt-3 text-2xl font-bold text-[#F4F2ED] transition-colors group-hover:text-[#FF8A70] sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#969A9E]">
              {project.summary}
            </p>
          </div>
        </div>
      </button>
    </motion.article>
  );
};
