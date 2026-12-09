import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { TextReveal } from '../components/TextReveal';
import { ImageReveal } from '../components/ImageReveal';
import { ProjectGallery } from '../components/ProjectGallery';
import { ContactCTA } from '../sections/ContactCTA';
import {
  MONOGRAPH_PROJECTS,
  type MonographPageRoute,
  type MonographProjectSpec,
} from '../data/monographData';

interface ProjectDetailProps {
  projectSlug: string;
  onNavigateRoute: (route: MonographPageRoute) => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({
  projectSlug,
  onNavigateRoute,
}) => {
  const currentIndex = MONOGRAPH_PROJECTS.findIndex(
    (p) => p.slug === projectSlug
  );
  const project: MonographProjectSpec =
    MONOGRAPH_PROJECTS[currentIndex >= 0 ? currentIndex : 0];
  const nextProject =
    MONOGRAPH_PROJECTS[(currentIndex >= 0 ? currentIndex + 1 : 1) % MONOGRAPH_PROJECTS.length];

  return (
    <>
      <article className="bg-[#F4F1EA] pb-20 pt-10 sm:pb-28 sm:pt-14">
        <ResponsiveContainer>
          {/* Breadcrumb Back Action */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(17,17,17,0.14)] pb-5">
            <button
              type="button"
              onClick={() => onNavigateRoute('work')}
              className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#111111] transition-colors hover:text-[#77746D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              <span>Back to Selected Work</span>
            </button>

            <span className="t3-mono text-[11px] uppercase tracking-[0.16em] text-[#77746D]">
              Illustrative Portfolio Study · {project.index}
            </span>
          </div>

          {/* 1–3. Project Title, Category, Introduction */}
          <header className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="t3-eyebrow mb-3 text-[#77746D]">
                {project.categoryLabel} · {project.year}
              </p>
              <TextReveal
                as="h1"
                text={project.codeTitle}
                className="t3-editorial text-[clamp(2.85rem,6vw,5.2rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#111111]"
              />
              <p className="mt-3 text-[17px] font-medium text-[#171717]">
                {project.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[15.5px] leading-[1.72] text-[#77746D]">
                {project.introduction}
              </p>
            </div>
          </header>

          {/* 4. Hero Artwork */}
          <div className="mb-20">
            <ImageReveal
              src={project.heroImage}
              alt={project.heroAlt}
              aspectClass="aspect-[16/9]"
              caption={`Hero Study — ${project.codeTitle} (${project.year})`}
              fallbackLabel={project.codeTitle}
            />
          </div>

          {/* 5–7. Creative Challenge, Design Direction, Visual Identity */}
          <section className="grid grid-cols-1 gap-10 border-t border-[rgba(17,17,17,0.14)] py-16 md:grid-cols-3">
            <div className="space-y-3">
              <p className="t3-eyebrow text-[#77746D]">01 / Creative Challenge</p>
              <h2 className="t3-editorial text-[26px] font-medium text-[#111111]">
                Framing the Inquiry
              </h2>
              <p className="text-[14.5px] leading-[1.72] text-[#77746D]">
                {project.challenge}
              </p>
            </div>

            <div className="space-y-3">
              <p className="t3-eyebrow text-[#77746D]">02 / Design Direction</p>
              <h2 className="t3-editorial text-[26px] font-medium text-[#111111]">
                Spatial Architecture
              </h2>
              <p className="text-[14.5px] leading-[1.72] text-[#77746D]">
                {project.designDirection}
              </p>
            </div>

            <div className="space-y-3">
              <p className="t3-eyebrow text-[#77746D]">03 / Visual Identity</p>
              <h2 className="t3-editorial text-[26px] font-medium text-[#111111]">
                Material Language
              </h2>
              <p className="text-[14.5px] leading-[1.72] text-[#77746D]">
                {project.visualIdentity}
              </p>
            </div>
          </section>

          {/* 8. Project Gallery */}
          <section className="border-t border-[rgba(17,17,17,0.14)] py-16">
            <div className="mb-8 flex items-baseline justify-between">
              <h2 className="t3-editorial text-[34px] font-medium text-[#111111]">
                Project Gallery
              </h2>
              <span className="t3-mono text-[11px] uppercase tracking-[0.14em] text-[#77746D]">
                Plates &amp; Specimens
              </span>
            </div>
            <ProjectGallery project={project} />
          </section>

          {/* 9. Final Outcome */}
          <section className="grid grid-cols-1 gap-8 border-t border-[rgba(17,17,17,0.14)] py-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="t3-eyebrow text-[#77746D]">FINAL OUTCOME</p>
              <h2 className="mt-2 t3-editorial text-[32px] font-medium text-[#111111]">
                Curated Resolution
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-[16.5px] leading-[1.72] text-[#171717]">
                {project.outcome}
              </p>
            </div>
          </section>

          {/* 10. Next Project Navigation */}
          <section className="border-t border-[rgba(17,17,17,0.14)] pt-14">
            <button
              type="button"
              onClick={() => onNavigateRoute(`work/${nextProject.slug}`)}
              className="group flex w-full cursor-pointer flex-col justify-between gap-6 border border-[rgba(17,17,17,0.14)] bg-[#FBFAF7] p-8 text-left transition-colors duration-150 hover:border-[#111111] hover:bg-[#111111] sm:flex-row sm:items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <div>
                <span className="t3-mono text-[11px] uppercase tracking-[0.18em] text-[#77746D] group-hover:text-[#C6E56B]">
                  Next Project · {nextProject.index}
                </span>
                <h3 className="mt-2 t3-editorial text-[34px] font-medium leading-[1.05] text-[#111111] group-hover:text-[#F4F1EA]">
                  {nextProject.codeTitle}
                </h3>
                <p className="mt-1 text-[13.5px] text-[#77746D] group-hover:text-[#E7E3DA]/75">
                  {nextProject.categoryLabel}
                </p>
              </div>

              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[rgba(17,17,17,0.2)] text-[#111111] transition-colors group-hover:border-[#C6E56B] group-hover:bg-[#C6E56B] group-hover:text-[#111111]">
                <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
              </span>
            </button>
          </section>
        </ResponsiveContainer>
      </article>

      <ContactCTA onNavigateRoute={onNavigateRoute} />
    </>
  );
};

export default ProjectDetail;
