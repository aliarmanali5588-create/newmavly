import React from 'react';
import type { MonographProjectSpec } from '../data/monographData';
import { ImageReveal } from './ImageReveal';

interface ProjectGalleryProps {
  project: MonographProjectSpec;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({ project }) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Crop Plate Detail */}
        <div className="lg:col-span-7">
          <ImageReveal
            src={project.heroImage}
            alt={`${project.codeTitle} detail composition`}
            aspectClass="aspect-[4/3]"
            imgClassName="object-center"
            caption={`Plate A — Primary study detail · ${project.codeTitle} (Illustrative)`}
            fallbackLabel={project.codeTitle}
          />
        </div>

        {/* Material Palette & Typographic Specimen Plate */}
        <div className="flex min-w-0 flex-col justify-between border border-[rgba(17,17,17,0.14)] bg-[#FBFAF7] p-5 sm:p-7 lg:col-span-5">
          <div>
            <p className="t3-eyebrow text-[#77746D]">SPECIMEN &amp; MATERIAL SYSTEM</p>
            <h3 className="mt-3 t3-editorial text-[28px] font-medium leading-[1.1] text-[#111111]">
              {project.subtitle}
            </h3>

            <ul className="mt-6 space-y-3 border-t border-[rgba(17,17,17,0.12)] pt-5 text-[13.5px] text-[#171717]">
              {project.specimenNotes.map((note) => (
                <li key={note} className="t3-mono text-[12px] leading-[1.6] text-[#77746D]">
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-[rgba(17,17,17,0.12)] pt-5">
            <p className="mb-3 t3-mono text-[10.5px] uppercase tracking-[0.16em] text-[#77746D]">
              Surface Chromatic Calibration
            </p>
            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-3">
              {project.paletteSwatches.map((swatch) => (
                <div key={swatch.name} className="min-w-0">
                  <div
                    className="h-12 w-full border border-[rgba(17,17,17,0.14)]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <p className="mt-1.5 break-words text-[11.5px] font-medium text-[#111111]">
                    {swatch.name}
                  </p>
                  <p className="t3-mono text-[10.5px] text-[#77746D]">{swatch.hex}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Architectural Diagram Plate (SVG Composition unique to project index) */}
      <div className="border border-[rgba(17,17,17,0.14)] bg-[#111111] p-6 text-[#F4F1EA] sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <p className="t3-mono text-[10.5px] uppercase tracking-[0.2em] text-[#C6E56B]">
              Plate B · Typographic Proportion
            </p>
            <p className="t3-editorial text-[clamp(1.75rem,4vw,2.125rem)] leading-[1.04]">
              {project.codeTitle}
            </p>
            <p className="text-[13.5px] leading-[1.65] text-[#E7E3DA]/75">
              Constructed structural proportion study mapping optical contrast, baseline cadence, and grid tension.
            </p>
          </div>
          <div className="md:col-span-7">
            <svg
              viewBox="0 0 600 220"
              fill="none"
              aria-hidden="true"
              className="w-full border border-white/15 bg-[#171717]"
            >
              <line x1="0" y1="74" x2="600" y2="74" stroke="#E7E3DA" strokeOpacity="0.18" />
              <line x1="0" y1="148" x2="600" y2="148" stroke="#E7E3DA" strokeOpacity="0.18" />
              <line x1="200" y1="0" x2="200" y2="220" stroke="#E7E3DA" strokeOpacity="0.18" />
              <line x1="400" y1="0" x2="400" y2="220" stroke="#E7E3DA" strokeOpacity="0.18" />
              <rect
                x={project.index === '01' ? 40 : project.index === '02' ? 90 : project.index === '03' ? 140 : 60}
                y="32"
                width="180"
                height="156"
                stroke="#F4F1EA"
                strokeWidth="1.2"
              />
              <circle
                cx={project.index === '01' ? 420 : project.index === '02' ? 350 : project.index === '03' ? 450 : 390}
                cy="110"
                r="62"
                stroke="#C6E56B"
                strokeWidth="1.5"
              />
              <line x1="24" y1="188" x2="576" y2="32" stroke="#C6E56B" strokeOpacity="0.4" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
