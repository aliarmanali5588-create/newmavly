import React, { useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectFilters } from '../components/ProjectFilters';
import { ProjectCard } from '../components/ProjectCard';
import { ContactCTA } from '../sections/ContactCTA';
import {
  MONOGRAPH_PROJECTS,
  type MonographPageRoute,
  type WorkFilterCategory,
} from '../data/monographData';

interface WorkProps {
  activeFilter: WorkFilterCategory;
  onFilterChange: (cat: WorkFilterCategory) => void;
  onNavigateRoute: (route: MonographPageRoute) => void;
}

const FILTER_CATEGORIES: readonly WorkFilterCategory[] = [
  'All',
  'Branding',
  'Digital',
  'Art Direction',
  'Experiments',
];

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const Work: React.FC<WorkProps> = ({
  activeFilter,
  onFilterChange,
  onNavigateRoute,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const counts = useMemo(() => {
    const map: Partial<Record<WorkFilterCategory, number>> = {
      All: MONOGRAPH_PROJECTS.length,
    };
    for (const cat of FILTER_CATEGORIES) {
      if (cat !== 'All') {
        map[cat] = MONOGRAPH_PROJECTS.filter(
          (p) => p.filterCategory === cat
        ).length;
      }
    }
    return map;
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return MONOGRAPH_PROJECTS;
    return MONOGRAPH_PROJECTS.filter((p) => p.filterCategory === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <section className="bg-[#F4F1EA] pb-20 pt-12 sm:pb-28 sm:pt-20">
        <ResponsiveContainer>
          <div className="mb-12 max-w-3xl">
            <SectionHeading
              as="h1"
              eyebrow="ARCHIVE · ILLUSTRATIVE PORTFOLIO STUDIES"
              title="Selected Work."
              subtitle="A collection of visual identities, digital experiences and creative explorations."
            />
          </div>

          {/* Local Category Filter Tabs */}
          <ProjectFilters
            categories={FILTER_CATEGORIES}
            activeCategory={activeFilter}
            onSelectCategory={onFilterChange}
            counts={counts}
          />

          {/* Filtered Asymmetric Editorial Grid */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeFilter}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="mt-14 space-y-16"
            >
              {visibleProjects.map((project, idx) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  variantOverride={
                    activeFilter === 'All'
                      ? project.layoutVariant
                      : idx % 2 === 0
                        ? 'horizontal'
                        : 'asymmetric'
                  }
                  onOpenProject={(slug) => onNavigateRoute(`work/${slug}`)}
                />
              ))}

              {visibleProjects.length === 0 && (
                <div className="border border-[rgba(17,17,17,0.14)] bg-[#FBFAF7] p-12 text-center">
                  <p className="t3-editorial text-[26px] text-[#111111]">
                    No projects under this discipline filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => onFilterChange('All')}
                    className="mt-4 cursor-pointer border border-[#111111] bg-[#111111] px-4 py-2 text-[12px] font-medium text-[#C6E56B]"
                  >
                    Show All Work
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </ResponsiveContainer>
      </section>

      <ContactCTA onNavigateRoute={onNavigateRoute} />
    </>
  );
};

export default Work;
