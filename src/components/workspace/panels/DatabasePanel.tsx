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
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[#181C19]">
            Database
          </h1>
          <p className="mt-1 text-[14px] text-[#778078]">
            Explore your project&apos;s data structure.
          </p>
        </div>

        <span className="rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-2.5 py-1 text-[11.5px] font-medium text-[#778078]">
          Illustrative schema · Not connected
        </span>
      </div>

      {/* Overview Summary */}
      <section
        aria-label="Database overview"
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-3"
      >
        <div className="rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-4">
          <div className="flex items-center gap-2 text-[#778078]">
            <Table2 className="h-4 w-4 text-[#576A5A]" strokeWidth={1.85} />
            <span className="text-[12px] font-medium">Sample Tables</span>
          </div>
          <p className="mt-2 text-[22px] font-semibold tabular-nums text-[#181C19]">
            {ILLUSTRATIVE_DB_TABLES.length}
          </p>
          <p className="mt-0.5 text-[11.5px] text-[#778078]">
            Frontend structure preview
          </p>
        </div>

        <div className="rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-4">
          <div className="flex items-center gap-2 text-[#778078]">
            <Columns3 className="h-4 w-4 text-[#576A5A]" strokeWidth={1.85} />
            <span className="text-[12px] font-medium">Defined Fields</span>
          </div>
          <p className="mt-2 text-[22px] font-semibold tabular-nums text-[#181C19]">
            {totalColumns}
          </p>
          <p className="mt-0.5 text-[11.5px] text-[#778078]">
            Across project collections
          </p>
        </div>

        <div className="rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-4">
          <div className="flex items-center gap-2 text-[#778078]">
            <Database className="h-4 w-4 text-[#576A5A]" strokeWidth={1.85} />
            <span className="text-[12px] font-medium">Connection State</span>
          </div>
          <p className="mt-2 text-[15px] font-semibold text-[#181C19]">
            Preview Only
          </p>
          <p className="mt-1 text-[11.5px] text-[#778078]">
            No live database attached
          </p>
        </div>
      </section>

      {/* Tables Explorer + Schema & Sample Rows */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[240px_1fr]">
        {/* Tables List */}
        <section
          aria-label="Database tables"
          className="rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-3.5"
        >
          <p className="px-2 pb-2 text-[11px] font-medium uppercase tracking-[0.06em] text-[#778078]">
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
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[13px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                    isSelected
                      ? 'border-[#576A5A]/25 bg-[#DEE5DD]/55 text-[#181C19]'
                      : 'border-transparent text-[#424A43] hover:bg-[#FAFAF8] hover:text-[#181C19]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Table2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected ? 'text-[#576A5A]' : 'text-[#778078]'
                      }`}
                      strokeWidth={1.85}
                    />
                    <span className="truncate font-mono text-[12.5px]">
                      {table.name}
                    </span>
                  </span>
                  <span className="shrink-0 text-[11px] tabular-nums text-[#778078]">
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
          <section className="overflow-hidden rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF]">
            <div className="border-b border-[rgba(24,28,25,0.08)] px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-mono text-[14.5px] font-semibold text-[#181C19]">
                  {activeTable.name}
                </h2>
                <span className="text-[11.5px] text-[#778078]">
                  {activeTable.columns.length} columns · Demonstration schema
                </span>
              </div>
              <p className="mt-1 text-[12.5px] text-[#424A43]">
                {activeTable.description}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] text-[11px] font-medium uppercase tracking-[0.05em] text-[#778078]">
                    <th className="px-5 py-2.5">Column</th>
                    <th className="px-5 py-2.5">Data Type</th>
                    <th className="px-5 py-2.5">Constraints</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(24,28,25,0.06)]">
                  {activeTable.columns.map((col) => (
                    <tr key={col.name}>
                      <td className="px-5 py-2.5 font-mono text-[12.5px] font-medium text-[#181C19]">
                        <span className="inline-flex items-center gap-1.5">
                          {col.isPrimary && (
                            <KeyRound
                              className="h-3 w-3 text-[#576A5A]"
                              aria-label="Primary key"
                            />
                          )}
                          <span>{col.name}</span>
                        </span>
                      </td>
                      <td className="px-5 py-2.5 font-mono text-[12px] text-[#576A5A]">
                        {col.type}
                      </td>
                      <td className="px-5 py-2.5 text-[12px] text-[#778078]">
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
          <section className="overflow-hidden rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF]">
            <div className="flex items-center justify-between gap-2 border-b border-[rgba(24,28,25,0.08)] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Rows3 className="h-4 w-4 text-[#576A5A]" strokeWidth={1.85} />
                <h3 className="text-[13.5px] font-semibold text-[#181C19]">
                  Sample Record Preview
                </h3>
              </div>
              <span className="text-[11.5px] text-[#778078]">
                Illustrative data only
              </span>
            </div>

            {activeTable.rows.length === 0 ? (
              <div className="px-5 py-10 text-center">
                <p className="text-[13.5px] font-medium text-[#181C19]">
                  No sample records in{' '}
                  <span className="font-mono">{activeTable.name}</span>
                </p>
                <p className="mx-auto mt-1 max-w-[380px] text-[12.5px] text-[#778078]">
                  Records will appear once live database storage and form
                  submissions are connected in a later phase.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr className="border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] font-mono text-[11px] font-medium text-[#778078]">
                      {activeTable.columns.map((col) => (
                        <th key={col.name} className="px-5 py-2.5">
                          {col.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[rgba(24,28,25,0.06)]">
                    {activeTable.rows.map((row, idx) => (
                      <tr key={`${activeTable.id}-row-${idx}`}>
                        {activeTable.columns.map((col) => (
                          <td
                            key={col.name}
                            className="whitespace-nowrap px-5 py-2.5 text-[#424A43]"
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
