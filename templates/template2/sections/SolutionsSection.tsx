import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import {
  FORMAFLOW_IMAGES,
  SOLUTIONS_PERSONAS,
  type FormaFlowPageKey,
} from '../data/formaflowData';

interface SolutionsSectionProps {
  onNavigatePage: (page: FormaFlowPageKey) => void;
}

const EASE_TECH = [0.16, 1, 0.3, 1] as const;

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({
  onNavigatePage,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(SOLUTIONS_PERSONAS[0].id);

  const activePersona =
    SOLUTIONS_PERSONAS.find((p) => p.id === activeId) ?? SOLUTIONS_PERSONAS[0];

  return (
    <section
      id="solutions"
      className="border-t border-white/10 bg-[#101114] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="USE CASES & TEAMS"
            title="Built for the way modern teams work."
            subtitle="Adapt one calm operational framework across founding squads, multi-pod product teams, client agencies, and scaling businesses."
          />

          <Button
            variant="secondary"
            size="md"
            onClick={() => onNavigatePage('solutions')}
            className="self-start lg:self-auto"
          >
            <span>Explore Solutions</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
          </Button>
        </div>

        {/* Persona Selector Tabs */}
        <div
          role="tablist"
          aria-label="Team use cases"
          className="mb-8 flex flex-wrap gap-2"
        >
          {SOLUTIONS_PERSONAS.map((persona) => {
            const selected = persona.id === activePersona.id;
            return (
              <button
                key={persona.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(persona.id)}
                className={`cursor-pointer rounded-lg border px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF] ${
                  selected
                    ? 'border-[#9A8CFF] bg-[#20232A] text-[#F5F5F3]'
                    : 'border-white/10 bg-[#17191F] text-[#A2A5AE] hover:border-white/25 hover:text-[#F5F5F3]'
                }`}
              >
                {persona.audience}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Split Detail + Editorial Visual */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/10 bg-[#17191F] p-6 sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePersona.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_TECH }}
                className="flex h-full flex-col justify-between space-y-6"
              >
                <div>
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      activePersona.accentTone === 'teal'
                        ? 'text-[#76D9C7]'
                        : 'text-[#C4BAFF]'
                    }`}
                  >
                    {activePersona.audience}
                  </span>
                  <h3 className="mt-2 t2-display text-[26px] font-semibold leading-[1.2] text-[#F5F5F3]">
                    {activePersona.headline}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.68] text-[#A2A5AE]">
                    {activePersona.description}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#101114] p-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#A2A5AE]">
                    Illustrative Workflow Flow
                  </p>
                  <p className="mt-1.5 font-mono text-[12.5px] text-[#C4BAFF]">
                    {activePersona.workflowExample}
                  </p>
                </div>

                <ul className="space-y-2.5 border-t border-white/10 pt-5 text-[14px] text-[#F5F5F3]/90">
                  {activePersona.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#76D9C7]"
                        strokeWidth={2}
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#17191F] lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#101114] lg:flex-1">
              <img
                src={FORMAFLOW_IMAGES.solutionsCollab}
                alt="Product team collaborating across dark obsidian displays"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3.5 text-[12px] text-[#A2A5AE]">
              <span>Structured Alignment · All Team Sizes</span>
              <button
                type="button"
                onClick={() => onNavigatePage('solutions')}
                className="cursor-pointer font-medium text-[#C4BAFF] transition-colors hover:text-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
              >
                See All Playbooks →
              </button>
            </div>
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
