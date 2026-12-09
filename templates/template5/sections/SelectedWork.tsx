import React from 'react';
import { NORTHSTAR_PROJECTS } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { Button } from '../components/Button';

export interface SelectedWorkProps {
  onOpenProject: (slug: string) => void;
  onViewAllWork: () => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({
  onOpenProject,
  onViewAllWork,
}) => {
  return (
    <section className="border-b border-white/12 bg-[#111315] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="SELECTED PROJECTS"
            title="Work with a point of view."
            description="Four fictional studio demonstrations exploring identity architecture, orbital digital navigation, material campaign systems, and acoustic projection."
          />
          <Button variant="secondary" size="md" onClick={onViewAllWork}>
            Explore Archive
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {NORTHSTAR_PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenProject={onOpenProject}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
