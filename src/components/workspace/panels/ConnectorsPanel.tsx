import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Info, Plug, X } from 'lucide-react';
import { MavlyButton } from '../../MavlyButton';
import {
  PROJECT_CONNECTOR_ITEMS,
  type ProjectConnectorItem,
} from '../workspaceData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

export const ConnectorsPanel: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedConnector, setSelectedConnector] =
    useState<ProjectConnectorItem | null>(null);

  return (
    <div className="mx-auto max-w-[880px] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[#181C19]">
            Connectors
          </h1>
          <p className="mt-1 text-[14px] text-[#778078]">
            Explore services and integrations for your project.
          </p>
        </div>

        <span className="rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-2.5 py-1 text-[11.5px] font-medium text-[#778078]">
          Frontend configuration preview
        </span>
      </div>

      {/* Selected Connector Details Drawer */}
      <AnimatePresence>
        {selectedConnector && (
          <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18, ease: easeMinimal }}
            role="dialog"
            aria-label={`${selectedConnector.name} integration details`}
            className="rounded-2xl border border-[#576A5A]/45 bg-[#FFFFFF] p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] text-[#576A5A]">
                  <Plug className="h-4 w-4" strokeWidth={1.85} />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[15.5px] font-semibold text-[#181C19]">
                      {selectedConnector.name}
                    </h2>
                    <span className="rounded-md border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-2 py-0.5 text-[11px] font-medium text-[#778078]">
                      {selectedConnector.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#778078]">
                    {selectedConnector.category}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedConnector(null)}
                aria-label="Close integration details"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#778078] hover:bg-[#DEE5DD]/45 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3.5 text-[13px] leading-[1.6] text-[#424A43]">
              {selectedConnector.configNote}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-3.5 py-2.5">
              <div>
                <span className="block text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#778078]">
                  Configuration Reference
                </span>
                <span className="font-mono text-[12px] text-[#181C19]">
                  {selectedConnector.envHint}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[#778078]">
                <Info className="h-3.5 w-3.5 text-[#576A5A]" />
                <span>Connection deferred to backend phase</span>
              </span>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Connector Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PROJECT_CONNECTOR_ITEMS.map((item) => {
          const isSelected = selectedConnector?.id === item.id;
          return (
            <article
              key={item.id}
              className={`flex flex-col justify-between rounded-2xl border bg-[#FFFFFF] p-5 transition-colors duration-150 ${
                isSelected
                  ? 'border-[#576A5A]'
                  : 'border-[rgba(24,28,25,0.10)] hover:border-[#576A5A]/45'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] text-[#576A5A]">
                      <Plug className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <div>
                      <h2 className="text-[14.5px] font-semibold text-[#181C19]">
                        {item.name}
                      </h2>
                      <p className="text-[11.5px] text-[#778078]">
                        {item.category}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-md border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-2 py-0.5 text-[11px] font-medium text-[#778078]">
                    {item.status}
                  </span>
                </div>

                <p className="mt-3.5 text-[13px] leading-[1.55] text-[#424A43]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[rgba(24,28,25,0.08)] pt-3.5">
                <span className="truncate font-mono text-[11px] text-[#778078]">
                  {item.envHint}
                </span>

                <MavlyButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setSelectedConnector((prev) =>
                      prev?.id === item.id ? null : item
                    )
                  }
                >
                  {isSelected ? 'Hide Details' : 'View Details'}
                </MavlyButton>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
