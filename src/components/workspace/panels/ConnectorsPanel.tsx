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
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Connectors
          </h1>
          <p className="mt-1 text-[14px] text-[var(--color-text-muted)]">
            Explore services and integrations for your project.
          </p>
        </div>

        <span className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--color-text-muted)]">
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
            className="rounded-2xl border border-[var(--color-accent)]/45 bg-[var(--color-surface-elevated)] p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-accent)]">
                  <Plug className="h-4 w-4" strokeWidth={1.85} />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[15.5px] font-semibold text-[var(--color-text-primary)]">
                      {selectedConnector.name}
                    </h2>
                    <span className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)]">
                      {selectedConnector.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
                    {selectedConnector.category}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedConnector(null)}
                aria-label="Close integration details"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3.5 text-[13px] leading-[1.6] text-[var(--color-text-secondary)]">
              {selectedConnector.configNote}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-3.5 py-2.5">
              <div>
                <span className="block text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
                  Configuration Reference
                </span>
                <span className="font-mono text-[12px] text-[var(--color-text-primary)]">
                  {selectedConnector.envHint}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--color-text-muted)]">
                <Info className="h-3.5 w-3.5 text-[var(--color-accent)]" />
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
              className={`flex flex-col justify-between rounded-2xl border bg-[var(--color-surface-elevated)] p-4 sm:p-5 transition-colors duration-150 ${
                isSelected
                  ? 'border-[var(--color-accent)]'
                  : 'border-[var(--color-border)] hover:border-[var(--color-accent)]/45'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2.5 sm:flex-nowrap sm:gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-accent)]">
                      <Plug className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <div>
                      <h2 className="text-[14.5px] font-semibold text-[var(--color-text-primary)]">
                        {item.name}
                      </h2>
                      <p className="text-[11.5px] text-[var(--color-text-muted)]">
                        {item.category}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)]">
                    {item.status}
                  </span>
                </div>

                <p className="mt-3.5 text-[13px] leading-[1.55] text-[var(--color-text-secondary)]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--color-divider)] pt-3.5">
                <span className="min-w-0 truncate font-mono text-[11px] text-[var(--color-text-muted)]">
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
