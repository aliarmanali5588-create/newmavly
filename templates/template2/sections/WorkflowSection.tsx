import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { WORKFLOW_STAGES } from '../data/formaflowData';

export const WorkflowSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStage = WORKFLOW_STAGES[activeIndex];

  return (
    <section
      id="workflow"
      className="border-t border-white/10 bg-[#17191F] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <SectionHeading
          eyebrow="EXECUTION RHYTHM"
          title="From scattered work to clear direction."
          subtitle="Select any stage below to trace how FormaFlow connects initial planning directly to predictable delivery."
          tone="teal"
        />

        {/* Animated 3-Stage Stepper with Connecting Line */}
        <div className="relative mt-14">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[23px] hidden h-[1px] bg-white/10 md:block"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#9A8CFF] to-[#76D9C7]"
              animate={{
                width:
                  activeIndex === 0
                    ? '33.3%'
                    : activeIndex === 1
                      ? '66.6%'
                      : '100%',
              }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`relative flex cursor-pointer flex-col items-start rounded-xl border p-6 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF] ${
                    isSelected
                      ? 'border-[#9A8CFF]/75 bg-[#20232A]'
                      : 'border-white/10 bg-[#101114]/65 hover:border-white/25'
                  }`}
                >
                  <span
                    className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg border font-mono text-[13px] font-semibold tabular-nums transition-colors ${
                      isSelected
                        ? 'border-[#9A8CFF] bg-[#9A8CFF] text-[#101114]'
                        : 'border-white/15 bg-[#17191F] text-[#A2A5AE]'
                    }`}
                  >
                    {stage.step}
                  </span>

                  <h3 className="t2-display text-[21px] font-semibold text-[#F5F5F3]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#A2A5AE]">
                    {stage.tagline}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Panel */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentStage.step}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-8 grid grid-cols-1 items-center gap-8 rounded-2xl border border-white/10 bg-[#101114] p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#76D9C7]">
                Stage {currentStage.step} · {currentStage.title}
              </p>
              <h4 className="t2-display text-[24px] font-semibold text-[#F5F5F3]">
                {currentStage.tagline}
              </h4>
              <p className="text-[14.5px] leading-[1.7] text-[#A2A5AE]">
                {currentStage.description}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#A2A5AE]">
                Illustrative Stage Outputs
              </p>
              {currentStage.artifacts.map((art, i) => (
                <div
                  key={art}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-[#17191F] px-3.5 py-2.5 text-[13px] text-[#F5F5F3]"
                >
                  <span>{art}</span>
                  <span className="font-mono text-[11px] text-[#9A8CFF]">
                    0{i + 1}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </ResponsiveContainer>
    </section>
  );
};
