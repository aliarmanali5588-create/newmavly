import React from 'react';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import {
  getNorthstarProjectBySlug,
  NORTHSTAR_PROJECTS,
} from '../data/projects';
import { ProjectGallery } from '../components/ProjectGallery';
import { ContactCTA } from '../sections/ContactCTA';

export interface ProjectDetailProps {
  projectSlug: string;
  onBackToWork: () => void;
  onOpenProject: (slug: string) => void;
  onContact: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({
  projectSlug,
  onBackToWork,
  onOpenProject,
  onContact,
}) => {
  const project =
    getNorthstarProjectBySlug(projectSlug) ?? NORTHSTAR_PROJECTS[0];
  const nextProject =
    getNorthstarProjectBySlug(project.nextSlug) ?? NORTHSTAR_PROJECTS[0];

  return (
    <div className="bg-[#111315] text-[#F4F2ED]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-white/12 bg-[#191C20]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#969A9E] sm:px-8">
          <button
            type="button"
            onClick={onBackToWork}
            className="inline-flex items-center gap-1.5 text-[#F4F2ED] transition-colors hover:text-[#FF613F]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Back to Selected Work</span>
          </button>
          <span className="t5-tabular text-[#FF8A70]">
            Study {project.index} · {project.illustrativeNote}
          </span>
        </div>
      </div>

      {/* 1–4. Project Hero, Name, Category, Overview */}
      <section className="border-b border-white/12 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF613F]">
                <span>{project.index}</span>
                <span aria-hidden="true">/</span>
                <span>{project.disciplineLabel}</span>
              </p>
              <h1 className="t5-display mt-4 text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F4F2ED] sm:text-6xl">
                {project.title}
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#E6E3DC]/90">
                {project.overview}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[10.5px] uppercase tracking-[0.16em] text-[#969A9E]">
                {project.deliverables.map((item, idx) => (
                  <React.Fragment key={item}>
                    <span>{item}</span>
                    {idx < project.deliverables.length - 1 && (
                      <span aria-hidden="true" className="text-[#FF613F]">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Main Project Artwork */}
          <div className="mt-12 overflow-hidden border border-white/12 bg-[#191C20]">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#24282D]">
              <img
                src={project.heroImage}
                alt={project.heroAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5–7. Creative Challenge, Art Direction, Visual Identity (Warm White Section) */}
      <section className="border-b border-[#111315]/12 bg-[#F3F1EB] py-16 text-[#181A1C] sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div className="border-t border-[#111315]/16 pt-6">
              <span className="t5-tabular text-xs font-bold tracking-[0.18em] text-[#FF613F]">
                01
              </span>
              <h2 className="t5-display mt-3 text-2xl font-bold text-[#181A1C]">
                Creative Challenge
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#2D3136]">
                {project.creativeChallenge}
              </p>
            </div>

            <div className="border-t border-[#111315]/16 pt-6">
              <span className="t5-tabular text-xs font-bold tracking-[0.18em] text-[#FF613F]">
                02
              </span>
              <h2 className="t5-display mt-3 text-2xl font-bold text-[#181A1C]">
                Art Direction
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#2D3136]">
                {project.artDirection}
              </p>
            </div>

            <div className="border-t border-[#111315]/16 pt-6">
              <span className="t5-tabular text-xs font-bold tracking-[0.18em] text-[#FF613F]">
                03
              </span>
              <h2 className="t5-display mt-3 text-2xl font-bold text-[#181A1C]">
                Visual Identity
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#2D3136]">
                {project.visualIdentity}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8–9. Project Artwork Gallery + Final Outcome */}
      <section className="border-b border-white/12 bg-[#111315] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF613F]">
                Plates & Visual Studies
              </p>
              <h2 className="t5-display mt-2 text-3xl font-bold text-[#F4F2ED]">
                System Specifications
              </h2>
            </div>
            <span className="text-xs uppercase tracking-[0.16em] text-[#969A9E]">
              Fictional demonstration study
            </span>
          </div>

          <ProjectGallery items={project.gallery} />

          <div className="mt-14 border border-white/12 bg-[#191C20] p-7 sm:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF613F]">
              Illustrative Outcome
            </p>
            <p className="t5-display mt-3 text-xl leading-snug font-semibold text-[#F4F2ED] sm:text-2xl">
              {project.finalOutcome}
            </p>
          </div>
        </div>
      </section>

      {/* 10. Next Project */}
      <section className="border-b border-white/12 bg-[#111315] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <button
            type="button"
            onClick={() => onOpenProject(nextProject.slug)}
            className="group flex w-full flex-col justify-between gap-6 border border-white/12 bg-[#191C20] p-7 text-left transition-colors hover:border-[#FF613F] sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#969A9E]">
                Next Study · {nextProject.index}
              </p>
              <h3 className="t5-display mt-2 text-3xl font-bold text-[#F4F2ED] transition-colors group-hover:text-[#FF8A70] sm:text-4xl">
                {nextProject.title}
              </h3>
              <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-[#969A9E]">
                {nextProject.disciplineLabel}
              </p>
            </div>

            <span className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F2ED] group-hover:border-[#FF613F] group-hover:text-[#FF613F]">
              <span>Open Study</span>
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </section>

      <ContactCTA
        onStartConversation={onContact}
        onExploreWork={onBackToWork}
      />
    </div>
  );
};
