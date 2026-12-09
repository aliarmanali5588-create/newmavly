import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { Button } from '../components/Button';
import {
  MONOGRAPH_PROJECTS,
  type MonographPageRoute,
} from '../data/monographData';

interface SelectedWorkProps {
  onNavigateRoute: (route: MonographPageRoute) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({
  onNavigateRoute,
}) => {
  return (
    <section
      id="selected-work"
      className="border-t border-[rgba(17,17,17,0.14)] bg-[#F4F1EA] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[rgba(17,17,17,0.14)] pb-10 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="SELECTED PROJECTS (ILLUSTRATIVE STUDIES)"
            title="A selection of ideas made tangible."
          />
          <Button
            variant="outline"
            size="md"
            onClick={() => onNavigateRoute('work')}
            className="self-start md:self-auto"
          >
            <span>View Full Archive</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Button>
        </div>

        {/* 4 Distinct Art-Directed Alternating Compositions */}
        <div className="space-y-16">
          {MONOGRAPH_PROJECTS.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpenProject={(slug) => onNavigateRoute(`work/${slug}`)}
            />
          ))}
        </div>
      </ResponsiveContainer>
    </section>
  );
};
