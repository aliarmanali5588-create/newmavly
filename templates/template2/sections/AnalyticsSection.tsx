import React, { Suspense, lazy, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SceneFallback } from '../../shared/SceneFallback';
import { SectionHeading } from '../components/SectionHeading';
import {
  ANALYTICS_SERIES,
  type AnalyticsSeries,
} from '../data/formaflowData';

const LazyDataVizScene = lazy(() => import('../scenes/DataVisualizationScene'));

export const AnalyticsSection: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeMode, setActiveMode] =
    useState<AnalyticsSeries['id']>('velocity');

  const series = ANALYTICS_SERIES[activeMode];

  return (
    <section
      id="analytics"
      className="border-t border-white/10 bg-[#101114] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="DATA & ANALYTICS"
            title="Know where everything stands."
            subtitle="Monitor delivery throughput, milestone completion, and squad capacity balance with calm, low-noise analytical views."
          />

          {/* Interactive Local Analytics Filter */}
          <div
            role="tablist"
            aria-label="Analytics metric mode"
            className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-white/10 bg-[#17191F] p-1 lg:self-auto"
          >
            {(['velocity', 'completion', 'workload'] as const).map((mode) => {
              const selected = mode === activeMode;
              return (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveMode(mode)}
                  className={`cursor-pointer rounded-md px-3.5 py-2 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF] ${
                    selected
                      ? 'bg-[#9A8CFF] text-[#101114]'
                      : 'text-[#A2A5AE] hover:text-[#F5F5F3]'
                  }`}
                >
                  {ANALYTICS_SERIES[mode].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Structured HTML/SVG Chart & Distribution */}
          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#17191F] p-4 sm:p-7 lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-6 sm:grid-cols-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#A2A5AE]">
                  {series.label} (Illustrative Sample)
                </p>
                <p className="mt-1.5 t2-display text-[34px] font-semibold tracking-[-0.03em] text-[#F5F5F3] tabular-nums">
                  {series.headlineStat}
                </p>
                <p className="mt-1 text-[12.5px] text-[#A2A5AE]">
                  {series.headlineSub}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#A2A5AE]">
                  Delivery Indicator
                </p>
                <p className="mt-1.5 t2-display text-[34px] font-semibold tracking-[-0.03em] text-[#76D9C7] tabular-nums">
                  {series.secondaryStat}
                </p>
                <p className="mt-1 text-[12.5px] text-[#A2A5AE]">
                  {series.secondarySub}
                </p>
              </div>
            </div>

            {/* Interactive Bar Comparison Chart */}
            <div className="mt-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#A2A5AE]">
                <span>Interval Comparison</span>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-xs bg-[#9A8CFF]" />
                    Actual
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-xs bg-[#76D9C7]" />
                    Target Baseline
                  </span>
                </div>
              </div>

              <div className="grid h-[180px] grid-cols-6 items-end gap-1.5 border-b border-white/10 pb-3 pt-4 sm:gap-3">
                {series.bars.map((bar, idx) => (
                  <div
                    key={`${series.id}-${bar.label}`}
                    className="flex h-full min-w-0 flex-col items-center justify-end gap-2"
                  >
                    <div className="relative flex h-full w-full items-end justify-center gap-0.5 sm:gap-1">
                      <motion.div
                        initial={shouldReduceMotion ? false : { height: 0 }}
                        animate={{ height: `${bar.value}%` }}
                        transition={{ duration: 0.35, delay: idx * 0.03 }}
                        className="w-2.5 rounded-t bg-[#9A8CFF] sm:w-4"
                        title={`Actual: ${bar.value}%`}
                      />
                      <motion.div
                        initial={shouldReduceMotion ? false : { height: 0 }}
                        animate={{ height: `${bar.target}%` }}
                        transition={{ duration: 0.35, delay: idx * 0.03 }}
                        className="w-1.5 rounded-t bg-[#76D9C7]/65 sm:w-2"
                        title={`Target: ${bar.target}%`}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-[#A2A5AE] tabular-nums sm:text-[11px]">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Workload / Scope Distribution */}
            <div className="mt-6 space-y-3">
              <p className="text-[12px] font-medium text-[#F5F5F3]">
                Distribution Breakdown (Illustrative)
              </p>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#262A32]">
                {series.distribution.map((seg) => (
                  <div
                    key={seg.team}
                    style={{ width: `${seg.share}%` }}
                    className={
                      seg.tone === 'violet'
                        ? 'bg-[#9A8CFF]'
                        : seg.tone === 'teal'
                          ? 'bg-[#76D9C7]'
                          : 'bg-[#A2A5AE]/45'
                    }
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-[#A2A5AE]">
                {series.distribution.map((seg) => (
                  <span key={seg.team} className="tabular-nums">
                    <strong className="font-medium text-[#F5F5F3]">
                      {seg.share}%
                    </strong>{' '}
                    {seg.team}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: 3D Volumetric Data Visualization Scene */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#17191F] lg:col-span-5">
            <div className="h-[300px] w-full flex-1 sm:h-[360px]">
              <Suspense
                fallback={
                  <SceneFallback
                    title="3D Telemetry Landscape"
                    subtitle="Loading 3D Data Model..."
                    tone="dark"
                  />
                }
              >
                <SceneCanvas
                  fallbackTitle="3D Telemetry Landscape"
                  fallbackTone="dark"
                  className="h-full w-full"
                  compact={compact}
                  shadows={false}
                  camera={{ position: [0.1, 0.55, 3.65], fov: 38 }}
                >
                  <LazyDataVizScene
                    mode={activeMode}
                    reducedMotion={shouldReduceMotion}
                  />
                </SceneCanvas>
              </Suspense>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-[11.5px] text-[#A2A5AE] sm:px-5">
              <span>3D Volumetric Model · {series.label}</span>
              <span>Illustrative Data</span>
            </div>
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
