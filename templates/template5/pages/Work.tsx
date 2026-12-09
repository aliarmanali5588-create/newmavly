import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import {
  NORTHSTAR_PROJECTS,
  type NorthstarWorkCategory,
} from '../data/projects';
import { ProjectFilter } from '../components/ProjectFilter';
import { ProjectCard } from '../components/ProjectCard';
import { ContactCTA } from '../sections/ContactCTA';

export interface WorkProps {
  selectedCategory: NorthstarWorkCategory;
  onSelectCategory: (cat: NorthstarWorkCategory) => void;
  onOpenProject: (slug: string) => void;
  onContact: () => void;
}

export const Work: React.FC<WorkProps> = ({
  selectedCategory,
  onSelectCategory,
  onOpenProject,
  onContact,
}) => {
  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'All') return NORTHSTAR_PROJECTS;
    return NORTHSTAR_PROJECTS.filter(
      (p) => p.filterCategory === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <div className="bg-[#111315]">
      {/* Page Hero */}
      <section className="mx-auto max-w-7xl px-6 pt-14 pb-10 sm:px-8 sm:pt-20">
        <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#969A9E]">
          <span className="inline-block h-[2px] w-4 bg-[#FF613F]" aria-hidden="true" />
          <span>PORTFOLIO ARCHIVE · FICTIONAL SAMPLES</span>
        </p>
        <h1 className="t5-display mt-4 text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F4F2ED] sm:text-6xl">
          Selected Work.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#969A9E] sm:text-lg">
          An evolving collection of identities, experiences and ideas.
        </p>
      </section>

      {/* Discipline Filter Controls */}
      <section className="mx-auto max-w-7xl px-6 sm:px-8">
        <ProjectFilter
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
          visibleCount={visibleProjects.length}
        />
      </section>

      {/* Asymmetric Portfolio Grid */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-12"
        >
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenProject={onOpenProject}
              index={idx}
            />
          ))}
        </motion.div>
      </section>

      <ContactCTA
        onStartConversation={onContact}
        onExploreWork={() => onSelectCategory('All')}
      />
    </div>
  );
};
