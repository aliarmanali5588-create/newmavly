import React, { useState } from 'react';
import { Columns3, Database, KeyRound, Rows3, Table2 } from 'lucide-react';
import { ILLUSTRATIVE_DB_TABLES } from '../workspaceData';

export const DatabasePanel: React.FC = () => {
  const [selectedTableId, setSelectedTableId] = useState<string>(
    ILLUSTRATIVE_DB_TABLES[0].id
  );

  const activeTable =
    ILLUSTRATIVE_DB_TABLES.find((t) => t.id === selectedTableId) ??
    ILLUSTRATIVE_DB_TABLES[0];

  const totalColumns = ILLUSTRATIVE_DB_TABLES.reduce(
    (sum, t) => sum + t.columns.length,
    0
  );

  return (
    <div className="mx-auto max-w-[900px] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Database
          </h1>
          <p className="mt-1 text-[14px] text-[var(--color-text-muted)]">
            Explore your project&apos;s data structure.
          </p>
        </div>

        <span className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--color-text-muted)]">
          Illustrative schema · Not connected
        </span>
      </div>

      {/* Overview Summary */}
      <section
        aria-label="Database overview"
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-3"
      >
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
          <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
            <Table2 className="h-4 w-4 text-[var(--color-accent)]" strokeWidth={1.85} />
            <span className="text-[12px] font-medium">Sample Tables</span>
          </div>
          <p className="mt-2 text-[22px] font-semibold tabular-nums text-[var(--color-text-primary)]">
            {ILLUSTRATIVE_DB_TABLES.length}
          </p>
          <p className="mt-0.5 text-[11.5px] text-[var(--color-text-muted)]">
            Frontend structure preview
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
          <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
            <Columns3 className="h-4 w-4 text-[var(--color-accent)]" strokeWidth={1.85} />
            <span className="text-[12px] font-medium">Defined Fields</span>
          </div>
          <p className="mt-2 text-[22px] font-semibold tabular-nums text-[var(--color-text-primary)]">
            {totalColumns}
          </p>
          <p className="mt-0.5 text-[11.5px] text-[var(--color-text-muted)]">
            Across project collections
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
          <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
            <Database className="h-4 w-4 text-[var(--color-accent)]" strokeWidth={1.85} />
            <span className="text-[12px] font-medium">Connection State</span>
          </div>
          <p className="mt-2 text-[15px] font-semibold text-[var(--color-text-primary)]">
            Preview Only
          </p>
          <p className="mt-1 text-[11.5px] text-[var(--color-text-muted)]">
            No live database attached
          </p>
        </div>
      </section>

      {/* Tables Explorer + Schema & Sample Rows */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[240px_1fr]">
        {/* Tables List */}
        <section
          aria-label="Database tables"
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-3.5"
        >
          <p className="px-2 pb-2 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
            Tables (Sample)
          </p>
          <div className="space-y-1">
            {ILLUSTRATIVE_DB_TABLES.map((table) => {
              const isSelected = table.id === activeTable.id;
              return (
                <button
                  key={table.id}
                  type="button"
                  onClick={() => setSelectedTableId(table.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[13px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                    isSelected
                      ? 'border-[var(--color-accent)]/25 bg-[var(--color-accent-tint)] text-[var(--color-text-primary)]'
                      : 'border-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Table2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
                      }`}
                      strokeWidth={1.85}
                    />
                    <span className="truncate font-mono text-[12.5px]">
                      {table.name}
                    </span>
                  </span>
                  <span className="shrink-0 text-[11px] tabular-nums text-[var(--color-text-muted)]">
                    {table.rows.length}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Table Schema & Sample Preview */}
        <div className="min-w-0 space-y-5">
          {/* Schema Columns */}
          <section className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
            <div className="border-b border-[var(--color-divider)] px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-mono text-[14.5px] font-semibold text-[var(--color-text-primary)]">
                  {activeTable.name}
                </h2>
                <span className="text-[11.5px] text-[var(--color-text-muted)]">
                  {activeTable.columns.length} columns · Demonstration schema
                </span>
              </div>
              <p className="mt-1 text-[12.5px] text-[var(--color-text-secondary)]">
                {activeTable.description}
              </p>
            </div>

            <div className="overflow-x-auto overscroll-x-contain">
              <table className="w-full min-w-[420px] border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)] text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
                    <th className="px-3.5 py-2.5 sm:px-5">Column</th>
                    <th className="px-3.5 py-2.5 sm:px-5">Data Type</th>
                    <th className="px-3.5 py-2.5 sm:px-5">Constraints</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-divider)]">
                  {activeTable.columns.map((col) => (
                    <tr key={col.name}>
                      <td className="px-3.5 py-2.5 sm:px-5 font-mono text-[12.5px] font-medium text-[var(--color-text-primary)]">
                        <span className="inline-flex items-center gap-1.5">
                          {col.isPrimary && (
                            <KeyRound
                              className="h-3 w-3 text-[var(--color-accent)]"
                              aria-label="Primary key"
                            />
                          )}
                          <span>{col.name}</span>
                        </span>
                      </td>
                      <td className="px-3.5 py-2.5 sm:px-5 font-mono text-[12px] text-[var(--color-accent)]">
                        {col.type}
                      </td>
                      <td className="px-3.5 py-2.5 sm:px-5 text-[12px] text-[var(--color-text-muted)]">
                        {col.isPrimary
                          ? 'Primary key'
                          : col.nullable
                            ? 'Nullable'
                            : 'Required'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Sample Record Preview OR Honest Empty State */}
          <section className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <Rows3 className="h-4 w-4 text-[var(--color-accent)]" strokeWidth={1.85} />
                <h3 className="text-[13.5px] font-semibold text-[var(--color-text-primary)]">
                  Sample Record Preview
                </h3>
              </div>
              <span className="text-[11.5px] text-[var(--color-text-muted)]">
                Illustrative data only
              </span>
            </div>

            {activeTable.rows.length === 0 ? (
              <div className="px-4 py-10 text-center sm:px-5">
                <p className="text-[13.5px] font-medium text-[var(--color-text-primary)]">
                  No sample records in{' '}
                  <span className="font-mono">{activeTable.name}</span>
                </p>
                <p className="mx-auto mt-1 max-w-[380px] text-[12.5px] text-[var(--color-text-muted)]">
                  Records will appear once live database storage and form
                  submissions are connected in a later phase.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto overscroll-x-contain">
                <table className="w-full min-w-[460px] border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr className="border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)] font-mono text-[11px] font-medium text-[var(--color-text-muted)]">
                      {activeTable.columns.map((col) => (
                        <th key={col.name} className="px-3.5 py-2.5 sm:px-5">
                          {col.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-divider)]">
                    {activeTable.rows.map((row, idx) => (
                      <tr key={`${activeTable.id}-row-${idx}`}>
                        {activeTable.columns.map((col) => (
                          <td
                            key={col.name}
                            className="whitespace-nowrap px-3.5 py-2.5 sm:px-5 text-[var(--color-text-secondary)]"
                          >
                            {row[col.name] ?? '—'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
