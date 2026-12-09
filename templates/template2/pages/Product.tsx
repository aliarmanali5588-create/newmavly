import React, { Suspense, lazy, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SceneFallback } from '../../shared/SceneFallback';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { DashboardMockup } from '../components/DashboardMockup';
import { FinalCTA } from '../sections/FinalCTA';
import {
  FORMAFLOW_CAPABILITIES,
  FORMAFLOW_IMAGES,
  type FormaFlowPageKey,
  type WorkspaceTabSpec,
} from '../data/formaflowData';

const LazyProductScene = lazy(() => import('../scenes/ProductScene'));

interface ProductProps {
  compact?: boolean;
  onNavigatePage: (page: FormaFlowPageKey) => void;
}

const PRODUCT_PILLARS = FORMAFLOW_CAPABILITIES.filter((cap) =>
  [
    'project-management',
    'workflow-automation',
    'team-collaboration',
    'reports-analytics',
    'centralized-workspace',
  ].includes(cap.id)
);

const EASE_TECH = [0.16, 1, 0.3, 1] as const;

export const Product: React.FC<ProductProps> = ({
  compact = false,
  onNavigatePage,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeTab, setActiveTab] =
    useState<WorkspaceTabSpec['id']>('overview');

  return (
    <>
      {/* Product Hero */}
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
              <p className="t2-eyebrow mb-4">FORMAFLOW PRODUCT ARCHITECTURE</p>
              <h1 className="t2-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F3]">
                Bring every workflow into focus.
              </h1>
              <p className="mt-5 max-w-[50ch] text-[15.5px] leading-[1.7] text-[#A2A5AE]">
                Designed around one shared operational graph—connecting roadmaps, automated handoffs, collaborative reviews, and calm real-time reporting.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onNavigatePage('pricing')}
                >
                  <span>Explore Plans</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => onNavigatePage('contact')}
                >
                  <span>Request Walkthrough</span>
                </Button>
              </div>
            </motion.div>

            {/* Dark Studio Visual Showcase */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#17191F]">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#101114]">
                  <img
                    src={FORMAFLOW_IMAGES.productWorkspace}
                    alt="FormaFlow smoked-glass roadmap workstation"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-[12px] text-[#A2A5AE]">
                  <span>Unified Obsidian Interface</span>
                  <span className="font-mono text-[#76D9C7]">v4 Architecture</span>
                </div>
              </div>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {/* Secondary 3D Synchronization Core */}
      <section className="border-t border-white/10 bg-[#17191F] py-20 sm:py-24">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="order-2 overflow-hidden rounded-2xl border border-white/10 bg-[#101114] lg:order-1 lg:col-span-5">
              <div className="h-[300px] w-full sm:h-[340px]">
                <Suspense
                  fallback={
                    <SceneFallback
                      title="Workflow Synchronization Core"
                      subtitle="Loading 3D Core Architecture..."
                      tone="dark"
                    />
                  }
                >
                  <SceneCanvas
                    fallbackTitle="Workflow Synchronization Core"
                    fallbackTone="dark"
                    className="h-full w-full"
                    compact={compact}
                    shadows={false}
                    camera={{ position: [0.2, 0.25, 3.9], fov: 38 }}
                  >
                    <LazyProductScene reducedMotion={shouldReduceMotion} />
                  </SceneCanvas>
                </Suspense>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-[11.5px] text-[#A2A5AE]">
                <span>Synchronized State Core · 3D View</span>
                <span className="text-[#C4BAFF]">Pointer Interactive</span>
              </div>
            </div>

            <div className="order-1 space-y-6 lg:order-2 lg:col-span-7">
              <SectionHeading
                eyebrow="SINGLE SOURCE OF TRUTH"
                title="One underlying data model across every view."
                subtitle="Instead of forcing teams to duplicate status updates across boards, timelines, and slide decks, FormaFlow propagates every deliverable update through a unified operational state layer."
                tone="teal"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#101114] p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C4BAFF]">
                    Instant Propagation
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#A2A5AE]">
                    Mark a milestone subtask complete and watch sprint velocity, dependencies, and readiness recalculate simultaneously.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#101114] p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#76D9C7]">
                    Low-Noise Routing
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#A2A5AE]">
                    Event-driven rules assign reviewers and update milestone tags without flooding channels with redundant notifications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {/* 5 Dedicated Product Capability Deep-Dives */}
      <section className="border-t border-white/10 bg-[#101114] py-20 sm:py-28">
        <ResponsiveContainer>
          <SectionHeading
            eyebrow="PLATFORM MODULES"
            title="Five pillars of calm product execution."
            subtitle="Explore each core capability powering FormaFlow workspaces."
          />

          <div className="mt-14 divide-y divide-white/10 border-t border-b border-white/10">
            {PRODUCT_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.38, delay: idx * 0.04, ease: EASE_TECH }}
                className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[12px] text-[#9A8CFF]">
                      {pillar.index}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#76D9C7]">
                      {pillar.metricLabel}: {pillar.metricValue}
                    </span>
                  </div>
                  <h3 className="mt-2.5 t2-display text-[26px] font-semibold text-[#F5F5F3]">
                    {pillar.title}
                  </h3>
                </div>

                <div className="space-y-4 lg:col-span-7">
                  <p className="text-[15px] leading-[1.7] text-[#A2A5AE]">
                    {pillar.longDesc}
                  </p>
                  <ul className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                    {pillar.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#F5F5F3]/90"
                      >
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

      {/* Live Interactive Workspace Preview inside Product */}
      <section className="border-t border-white/10 bg-[#17191F] py-20 sm:py-28">
        <ResponsiveContainer className="space-y-10">
          <SectionHeading
            eyebrow="HANDS-ON PREVIEW"
            title="Test the workspace rhythm directly."
            subtitle="Switch views or toggle cycle tasks to inspect how live status roll-ups behave inside FormaFlow."
          />

          <DashboardMockup activeTabId={activeTab} onSelectTab={setActiveTab} />
        </ResponsiveContainer>
      </section>

      <FinalCTA onNavigatePage={onNavigatePage} />
    </>
  );
};

export default Product;
