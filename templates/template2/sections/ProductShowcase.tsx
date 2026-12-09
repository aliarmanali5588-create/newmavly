import React, { Suspense, lazy, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SceneFallback } from '../../shared/SceneFallback';
import { SectionHeading } from '../components/SectionHeading';
import { DashboardMockup } from '../components/DashboardMockup';
import { AnimatedMetric } from '../components/AnimatedMetric';
import type { WorkspaceTabSpec } from '../data/formaflowData';

const LazyDashboardScene = lazy(() => import('../scenes/DashboardScene'));

export const ProductShowcase: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeTab, setActiveTab] =
    useState<WorkspaceTabSpec['id']>('overview');

  return (
    <section
      id="product-showcase"
      className="border-t border-white/10 bg-[#17191F] py-20 sm:py-28"
    >
      <ResponsiveContainer className="space-y-20">
        {/* Section 02 — Product Introduction Asymmetrical Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="ONE CONNECTED WORKSPACE"
              title="Less coordination. More meaningful progress."
              subtitle="Bring your projects, people and daily workflows together in one organized environment."
            />

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
              <AnimatedMetric
                value={3}
                suffix=" Views"
                label="Synchronized Planning"
                note="List, Timeline & Overview"
              />
              <AnimatedMetric
                value={42}
                suffix="%"
                label="Fewer Status Syncs"
                note="Illustrative workspace target"
              />
              <AnimatedMetric
                value={100}
                suffix="%"
                label="Shared Ownership"
                note="Clear task accountability"
              />
            </div>
          </div>

          {/* Layered 3D Product Architecture Planes */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101114]">
              <div className="h-[260px] w-full sm:h-[300px]">
                <Suspense
                  fallback={
                    <SceneFallback
                      title="Layered Workspace Architecture"
                      subtitle="Loading 3D Interface Planes..."
                      tone="dark"
                    />
                  }
                >
                  <SceneCanvas
                    fallbackTitle="Layered Workspace Architecture"
                    fallbackTone="dark"
                    className="h-full w-full"
                    compact={compact}
                    shadows={false}
                    camera={{ position: [0.3, 0.25, 3.8], fov: 38 }}
                  >
                    <LazyDashboardScene
                      activeLayer={activeTab}
                      reducedMotion={shouldReduceMotion}
                    />
                  </SceneCanvas>
                </Suspense>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11.5px] text-[#A2A5AE]">
                <span>Dimensional Layer Depth · Synced to Active Tab</span>
                <span className="font-mono text-[#C4BAFF] uppercase">
                  {activeTab}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 03 — Interactive Live Workspace Context */}
        <div className="space-y-10 pt-4">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="PRODUCT CONTEXT"
              title="See your entire operation in context."
              tone="teal"
            />
            <p className="max-w-[38ch] text-[13.5px] leading-[1.6] text-[#A2A5AE]">
              Switch views or toggle checklist items below to experience how task status automatically updates cycle readiness.
            </p>
          </div>

          <DashboardMockup activeTabId={activeTab} onSelectTab={setActiveTab} />
        </div>
      </ResponsiveContainer>
    </section>
  );
};
