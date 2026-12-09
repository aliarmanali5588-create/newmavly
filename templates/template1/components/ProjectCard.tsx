import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ArchitecturalProject } from '../data/atelierData';
import { ImageReveal } from './ImageReveal';

interface ProjectCardProps {
  project: ArchitecturalProject;
  featured?: boolean;
  onSelect: (project: ArchitecturalProject) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  featured = false,
  onSelect,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
      className={`group border-t border-[#C1B8A9]/65 pt-6 ${
        featured ? 'lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start' : 'flex flex-col'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Inspect monograph for ${project.title}`}
        className={`block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D] ${
          featured ? 'lg:col-span-7' : ''
        }`}
      >
        <ImageReveal
          src={project.image}
          alt={project.alt}
          aspectClassName={featured ? 'aspect-[16/10]' : 'aspect-[4/3]'}
          imgClassName="transition-opacity duration-300 group-hover:opacity-92"
        />
      </button>

      <div
        className={`flex flex-col justify-between ${
          featured ? 'mt-6 lg:col-span-5 lg:mt-0 lg:pt-1' : 'mt-5 flex-1'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-4 text-[12px] tracking-[0.06em] text-[#8B8478]">
            <span className="tabular-nums font-medium text-[#20231F]/80">
              {project.index}
            </span>
            <span>
              {project.location} · {project.year}
            </span>
          </div>

          <h3 className="mt-3 t1-serif text-[26px] font-normal leading-[1.15] text-[#20231F] sm:text-[30px]">
            {project.title}
          </h3>

          <p className="mt-3 text-[14.5px] leading-[1.68] text-[#20231F]/78">
            {project.summary}
          </p>

          <p className="mt-3 text-[12px] text-[#8B8478]">
            {project.typology} · {project.area}
          </p>
        </div>

        <div className="mt-5 pt-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="t1-editorial-link cursor-pointer text-[13px] font-medium text-[#20231F] transition-colors duration-200 hover:text-[#38483D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D]"
          >
            <span>View Monograph</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </motion.article>
  );
};
