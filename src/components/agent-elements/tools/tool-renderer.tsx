import React from 'react';
import type { CustomToolRendererProps } from '../types';

export function ToolRenderer({ part }: CustomToolRendererProps) {
  return (
    <div className="my-2 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] p-3 text-[13px]">
      <div className="font-semibold text-[var(--color-text-primary)] mb-1">
        Tool Call: {part.type}
      </div>
      <pre className="text-[11.5px] text-[var(--color-text-muted)] overflow-x-auto bg-[var(--color-surface-subtle)] p-2 rounded">
        {JSON.stringify(part.input ?? part.output ?? {}, null, 2)}
      </pre>
    </div>
  );
}
