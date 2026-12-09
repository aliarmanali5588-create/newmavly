import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { Button } from '../components/Button';
import {
  SELECTED_PROJECTS,
  type ArchitecturalProject,
  type AtelierPageKey,
} from '../data/atelierData';

interface SelectedProjectsProps {
  onNavigatePage: (page: AtelierPageKey) => void;
}

export const SelectedProjects: React.FC<SelectedProjectsProps> = ({
  onNavigatePage,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeProject, setActiveProject] =
    useState<ArchitecturalProject | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const [featured, ...secondary] = SELECTED_PROJECTS;

  return (
    <section
      id="selected-work"
      className="border-t border-[#C1B8A9]/55 bg-[#F6F4EF] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="A collection of considered spaces."
          />
          <p className="max-w-[36ch] text-[14px] leading-[1.65] text-[#8B8478]">
            Residential sanctuaries and cultural buildings shaped around landscape, daylight, and material permanence.
          </p>
        </div>

        <div className="space-y-14">
          {/* 01 — Featured Wide Monograph */}
          <ProjectCard
            project={featured}
            featured
            onSelect={setActiveProject}
          />

          {/* 02 & 03 — Asymmetric Editorial Grid */}
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-14">
            {secondary.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setActiveProject}
              />
            ))}
          </div>
        </div>
      </ResponsiveContainer>

      {/* Architectural Project Monograph Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="atelier-project-modal-title"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#20231F]/65 p-4 sm:p-8"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85dvh] w-full max-w-[820px] overflow-y-auto overscroll-y-contain border border-[#C1B8A9] bg-[#FBFAF7] text-[#20231F]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#C1B8A9]/55 bg-[#FBFAF7]/95 px-4 py-3.5 sm:px-6 sm:py-4">
                <span className="t1-eyebrow">
                  Monograph {activeProject.index} · {activeProject.typology}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project monograph"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-[#C1B8A9]/70 text-[#20231F] transition-colors hover:border-[#20231F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D]"
                >
                  <X className="h-4 w-4" strokeWidth={1.7} />
                </button>
              </div>

              <div className="p-4 sm:p-8">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#D8D1C5]">
                  <img
                    src={activeProject.image}
                    alt={activeProject.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-12">
                  <div className="md:col-span-7 space-y-4">
                    <h3
                      id="atelier-project-modal-title"
                      className="t1-serif text-[34px] font-normal leading-[1.1] text-[#20231F]"
                    >
                      {activeProject.title}
                    </h3>
                    <p className="text-[15px] leading-[1.72] text-[#20231F]/82">
                      {activeProject.narrative}
                    </p>
                    <div className="pt-2">
                      <p className="t1-eyebrow mb-1.5">Daylight Strategy</p>
                      <p className="text-[14px] leading-[1.68] text-[#20231F]/75">
                        {activeProject.daylightStrategy}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-5 space-y-5 border-t border-[#C1B8A9]/55 pt-5 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                    <div>
                      <p className="t1-eyebrow">Location</p>
                      <p className="mt-1 text-[14px] text-[#20231F]">
                        {activeProject.location}
                      </p>
                    </div>
                    <div>
                      <p className="t1-eyebrow">Completion &amp; Area</p>
                      <p className="mt-1 text-[14px] tabular-nums text-[#20231F]">
                        {activeProject.year} · {activeProject.area}
                      </p>
                    </div>
                    <div>
                      <p className="t1-eyebrow">Material Palette</p>
                      <ul className="mt-1.5 space-y-1 text-[13.5px] text-[#20231F]/80">
                        {activeProject.materials.map((mat) => (
                          <li key={mat}>{mat}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <Button
                        variant="primary"
                        size="md"
                        className="w-full"
                        onClick={() => {
                          setActiveProject(null);
                          onNavigatePage('contact');
                        }}
                      >
                        Inquire About Similar Work
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
