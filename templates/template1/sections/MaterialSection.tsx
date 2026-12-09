import React, { Suspense, lazy, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SceneFallback } from '../../shared/SceneFallback';
import { SectionHeading } from '../components/SectionHeading';
import { ATELIER_IMAGES, MATERIAL_STUDIES } from '../data/atelierData';

const LazySecondaryScene = lazy(() => import('../scenes/SecondaryScene'));

export const MaterialSection: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState(MATERIAL_STUDIES[0].id);

  const activeMaterial =
    MATERIAL_STUDIES.find((m) => m.id === activeId) ?? MATERIAL_STUDIES[0];

  return (
    <section
      id="material-study"
      className="border-t border-[#C1B8A9]/55 bg-[#FBFAF7] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Material Switcher & Sensory Notes */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="MATERIAL STUDY"
              title="Every surface tells a story."
              subtitle="Our buildings rely on honest mineral and timber surfaces that absorb light gently and deepen in character as seasons pass."
            />

            {/* Interactive Material Selector */}
            <div
              role="tablist"
              aria-label="Architectural material palette"
              className="mt-8 flex flex-wrap gap-2 border-b border-[#C1B8A9]/55 pb-5"
            >
              {MATERIAL_STUDIES.map((item) => {
                const isSelected = item.id === activeMaterial.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(item.id)}
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2.5 border px-4 py-2 text-[13px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D] ${
                      isSelected
                        ? 'border-[#20231F] bg-[#20231F] text-[#FBFAF7]'
                        : 'border-[#C1B8A9]/75 bg-[#F6F4EF] text-[#20231F] hover:border-[#20231F]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 shrink-0 border border-black/15"
                      style={{ backgroundColor: item.swatchHex }}
                    />
                    <span className="whitespace-nowrap">{item.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Material Details */}
            <motion.div
              key={activeMaterial.id}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="mt-7 space-y-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="t1-serif text-[30px] font-normal text-[#20231F]">
                  {activeMaterial.name}
                </h3>
                <span className="text-[12px] text-[#8B8478]">
                  {activeMaterial.origin}
                </span>
              </div>

              <p className="text-[15px] leading-[1.72] text-[#20231F]/80">
                {activeMaterial.description}
              </p>

              <dl className="grid grid-cols-1 gap-5 border-t border-[#C1B8A9]/55 pt-5 sm:grid-cols-2">
                <div>
                  <dt className="t1-eyebrow">Surface Finish</dt>
                  <dd className="mt-1.5 text-[14px] leading-[1.55] text-[#20231F]">
                    {activeMaterial.finish}
                  </dd>
                </div>
                <div>
                  <dt className="t1-eyebrow">Living Patina</dt>
                  <dd className="mt-1.5 text-[14px] leading-[1.55] text-[#20231F]">
                    {activeMaterial.patina}
                  </dd>
                </div>
              </dl>
            </motion.div>
          </div>

          {/* Right: Paired Macro Material Board & Interactive 3D Material Monolith */}
          <div className="space-y-6 lg:col-span-6">
            <div className="overflow-hidden border border-[#C1B8A9]/60 bg-[#F6F4EF]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={ATELIER_IMAGES.materialTextures}
                  alt="Macro photograph of travertine, limestone, brushed oak, fluted glass, and bronze architectural samples"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#C1B8A9]/45 px-4 py-2.5 text-[11.5px] text-[#8B8478]">
                <span>Studio Material Archive · Copenhagen</span>
                <span>Natural Daylight Calibration</span>
              </div>
            </div>

            <div className="overflow-hidden border border-[#C1B8A9]/60 bg-[#FBFAF7]">
              <div className="h-[230px] w-full sm:h-[250px]">
                <Suspense
                  fallback={
                    <SceneFallback
                      title={`${activeMaterial.name} Study`}
                      subtitle="Loading Material Study..."
                      tone="light"
                    />
                  }
                >
                  <SceneCanvas
                    fallbackTitle={`${activeMaterial.name} Study`}
                    fallbackTone="light"
                    className="h-full w-full"
                    compact={compact}
                    shadows={false}
                    camera={{ position: [2.4, 1.5, 2.8], fov: 36 }}
                  >
                    <LazySecondaryScene
                      activeMaterial={activeMaterial}
                      reducedMotion={shouldReduceMotion}
                    />
                  </SceneCanvas>
                </Suspense>
              </div>
              <div className="flex items-center justify-between border-t border-[#C1B8A9]/45 px-4 py-2.5 text-[11.5px] text-[#8B8478]">
                <span>Interactive 3D Finish Study — {activeMaterial.name}</span>
                <span className="tabular-nums">
                  Roughness {activeMaterial.roughness.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
