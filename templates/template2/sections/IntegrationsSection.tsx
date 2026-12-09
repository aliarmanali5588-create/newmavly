import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { ILLUSTRATIVE_INTEGRATIONS } from '../data/formaflowData';

const EASE_TECH = [0.16, 1, 0.3, 1] as const;

export const IntegrationsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="integrations"
      className="border-t border-white/10 bg-[#17191F] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="ECOSYSTEM ARCHITECTURE"
            title="Your tools. One connected workflow."
            subtitle="Designed to coordinate events, repositories, and communication nodes around a shared operational timeline."
          />
          <span className="text-[11.5px] tracking-[0.12em] uppercase text-[#A2A5AE]">
            Illustrative Connector Blueprint
          </span>
        </div>

        {/* Central Node + Connector Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          {/* Left 3 Generic Nodes */}
          <div className="space-y-4 lg:col-span-4">
            {ILLUSTRATIVE_INTEGRATIONS.slice(0, 3).map((node, idx) => (
              <motion.div
                key={node.name}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_TECH }}
                className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#101114] px-5 py-4"
              >
                <div>
                  <p className="text-[14.5px] font-semibold text-[#F5F5F3]">
                    {node.name}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[#A2A5AE]">
                    {node.role}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-[#76D9C7]">
                  {node.category}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Center Core Routing Hub */}
          <div className="flex flex-col items-center justify-center py-6 lg:col-span-4">
            <div className="relative flex w-full max-w-[280px] flex-col items-center rounded-2xl border border-[#9A8CFF]/45 bg-[#20232A] p-7 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#9A8CFF]/60 bg-[#101114]">
                <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="h-6 w-6">
                  <path d="M8 9.5H20M8 14H16.5M8 18.5H13" stroke="#9A8CFF" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="19" cy="18.5" r="2" fill="#76D9C7" />
                </svg>
              </div>
              <p className="mt-4 t2-display text-[19px] font-semibold text-[#F5F5F3]">
                FormaFlow Core
              </p>
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#A2A5AE]">
                Unified Event Bus &amp; Workflow State Graph (Illustrative)
              </p>
              <div className="mt-4 h-[1px] w-full bg-gradient-to-r from-transparent via-[#9A8CFF]/60 to-transparent" />
              <p className="mt-3 font-mono text-[11px] text-[#C4BAFF]">
                Bi-Directional Demo Nodes
              </p>
            </div>
          </div>

          {/* Right 3 Generic Nodes */}
          <div className="space-y-4 lg:col-span-4">
            {ILLUSTRATIVE_INTEGRATIONS.slice(3, 6).map((node, idx) => (
              <motion.div
                key={node.name}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_TECH }}
                className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#101114] px-5 py-4"
              >
                <div>
                  <p className="text-[14.5px] font-semibold text-[#F5F5F3]">
                    {node.name}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[#A2A5AE]">
                    {node.role}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-[#C4BAFF]">
                  {node.category}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
