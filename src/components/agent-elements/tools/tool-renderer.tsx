import React from 'react';
import type { CustomToolRendererProps } from '../types';

export function ToolRenderer({ part }: CustomToolRendererProps) {
  return (
    <div className="my-2 rounded-xl border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] p-3 text-[13px]">
      <div className="font-semibold text-[#181C19] mb-1">
        Tool Call: {part.type}
      </div>
      <pre className="text-[11.5px] text-[#778078] overflow-x-auto bg-[#FAFAF8] p-2 rounded">
        {JSON.stringify(part.input ?? part.output ?? {}, null, 2)}
      </pre>
    </div>
  );
}
