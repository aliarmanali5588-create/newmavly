import React, { useState } from 'react';
import { Brain, ChevronDown, ChevronUp } from 'lucide-react';

export type ThinkingToolProps = {
  part: {
    type: string;
    toolCallId?: string;
    state?: string;
    input?: unknown;
    output?: unknown;
    result?: unknown;
  };
};

export function ThinkingTool({ part }: ThinkingToolProps) {
  const [isOpen, setIsOpen] = useState(false);
  const inputObj = (part.input ?? {}) as { thought?: string; prompt?: string };
  const thoughtText = inputObj.thought ?? inputObj.prompt ?? 'Thinking through architectural layout & components...';

  return (
    <div className="my-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] overflow-hidden text-[13px]">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between px-3.5 py-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-2 font-medium">
          <Brain className="size-4 text-[var(--color-accent)]" />
          <span>Mavly AI Thought Process</span>
        </span>
        {isOpen ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
      </button>
      {isOpen && (
        <div className="px-3.5 pb-3 pt-1 text-[var(--color-text-secondary)] border-t border-[var(--color-divider)] leading-relaxed font-mono text-[12px]">
          {thoughtText}
        </div>
      )}
    </div>
  );
}
