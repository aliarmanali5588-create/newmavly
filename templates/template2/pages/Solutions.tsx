import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { FinalCTA } from '../sections/FinalCTA';
import {
  FORMAFLOW_IMAGES,
  SOLUTIONS_PERSONAS,
  type FormaFlowPageKey,
} from '../data/formaflowData';

interface SolutionsProps {
  onNavigatePage: (page: FormaFlowPageKey) => void;
}

const EASE_TECH = [0.16, 1, 0.3, 1] as const;

export const Solutions: React.FC<SolutionsProps> = ({ onNavigatePage }) => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedExampleId, setSelectedExampleId] = useState<string>(
    SOLUTIONS_PERSONAS[0].id
  );

  const selectedPersona =
    SOLUTIONS_PERSONAS.find((p) => p.id === selectedExampleId) ??
    SOLUTIONS_PERSONAS[0];

  const workflowStages = selectedPersona.workflowExample
    .split('→')
    .map((s) => s.trim());

  return (
    <>
      {/* Solutions Hero */}
      <section className="relative overflow-hidden bg-[#101114] pb-16 pt-12 sm:pb-24 sm:pt-20">
        <div
          aria-hidden="true"
          className="t2-grid-bg pointer-events-none absolute inset-0 opacity-45"
        />

        <ResponsiveContainer className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_TECH }}
              className="lg:col-span-6"
            >
              <p className="t2-eyebrow mb-4">SOLUTIONS BY TEAM STAGE</p>
              <h1 className="t2-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F3]">
                Structured clarity for every operating rhythm.
              </h1>
              <p className="mt-5 max-w-[50ch] text-[15.5px] leading-[1.7] text-[#A2A5AE]">
                Whether shipping a founding MVP or coordinating multi-pod enterprise releases, FormaFlow adapts cleanly without rigid process tax.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onNavigatePage('contact')}
                >
                  <span>Discuss Your Workflow</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => onNavigatePage('product')}
                >
                  <span>Inspect Product Modules</span>
                </Button>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#17191F]">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#101114]">
                  <img
                    src={FORMAFLOW_IMAGES.solutionsCollab}
                    alt="Modern team reviewing shared roadmap milestones"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {/* Dedicated Audience Sections */}
      <section className="border-t border-white/10 bg-[#17191F] py-20 sm:py-28">
        <ResponsiveContainer className="space-y-10">
          <SectionHeading
            eyebrow="WHO FORMAFLOW SERVES"
            title="Tailored to the pace of your organization."
            tone="teal"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SOLUTIONS_PERSONAS.map((persona, idx) => (
              <motion.article
                key={persona.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.36, delay: idx * 0.05, ease: EASE_TECH }}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101114] p-7 sm:p-8"
              >
                <div>
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      persona.accentTone === 'teal'
                        ? 'text-[#76D9C7]'
                        : 'text-[#C4BAFF]'
                    }`}
                  >
                    0{idx + 1} · {persona.audience}
                  </span>
                  <h3 className="mt-2.5 t2-display text-[23px] font-semibold leading-[1.2] text-[#F5F5F3]">
                    {persona.headline}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#A2A5AE]">
                    {persona.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                  <ul className="space-y-2 text-[13.5px] text-[#F5F5F3]/90">
                    {persona.outcomes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#76D9C7]"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </ResponsiveContainer>
      </section>

      {/* Interactive Workflow Examples Blueprint */}
      <section className="border-t border-white/10 bg-[#101114] py-20 sm:py-28">
        <ResponsiveContainer>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="WORKFLOW EXAMPLES (ILLUSTRATIVE)"
              title="See how stages connect by team type."
              subtitle="Select an audience profile to trace a sample end-to-end FormaFlow pipeline."
            />

            <div
              role="tablist"
              aria-label="Workflow example selector"
              className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#17191F] p-1"
            >
              {SOLUTIONS_PERSONAS.map((persona) => {
                const selected = persona.id === selectedPersona.id;
                return (
                  <button
                    key={persona.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedExampleId(persona.id)}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF] ${
                      selected
                        ? 'bg-[#9A8CFF] text-[#101114]'
                        : 'text-[#A2A5AE] hover:text-[#F5F5F3]'
                    }`}
                  >
                    {persona.audience}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selectedPersona.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="rounded-2xl border border-white/10 bg-[#17191F] p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-col justify-between gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-[#76D9C7]">
                    Illustrative Playbook · {selectedPersona.audience}
                  </p>
                  <h3 className="mt-1 t2-display text-[22px] font-semibold text-[#F5F5F3]">
                    {selectedPersona.headline}
                  </h3>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onNavigatePage('contact')}
                >
                  Adapt This Playbook
                </Button>
              </div>

              <div
                className={`grid grid-cols-1 gap-4 ${
                  workflowStages.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'
                }`}
              >
                {workflowStages.map((stageName, i) => (
                  <div
                    key={stageName}
                    className="rounded-xl border border-white/10 bg-[#101114] p-5"
                  >
                    <span className="font-mono text-[11.5px] text-[#9A8CFF]">
                      Stage 0{i + 1}
                    </span>
                    <p className="mt-2 t2-display text-[17px] font-semibold text-[#F5F5F3]">
                      {stageName}
                    </p>
                    <p className="mt-2 text-[12.5px] leading-[1.55] text-[#A2A5AE]">
                      Automated owner routing &amp; live completion tracking enabled.
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </ResponsiveContainer>
      </section>

      <FinalCTA onNavigatePage={onNavigatePage} />
    </>
  );
};

export default Solutions;
