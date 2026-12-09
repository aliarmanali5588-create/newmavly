import React from 'react';
import type { UIMessage } from 'ai';
import { UserMessage } from './user-message';
import { SpiralLoader } from './spiral-loader';
import type { CustomToolRendererProps } from './types';

export type MessageListProps = {
  messages: UIMessage[];
  status?: string;
  showCopyToolbar?: boolean;
  initialScrollBehavior?: 'top' | 'bottom';
  slots?: {
    ToolRenderer?: React.ComponentType<CustomToolRendererProps>;
  };
  className?: string;
};

export function MessageList({
  messages,
  status,
  slots,
  className,
}: MessageListProps) {
  const ToolComp = slots?.ToolRenderer;

  return (
    <div className={`flex flex-col overflow-y-auto px-3 py-4 space-y-5 sm:px-4 sm:py-6 sm:space-y-6 ${className ?? ''}`}>
      {messages.map((msg, idx) => {
        const isUser = msg.role === 'user';
        return (
          <div key={msg.id || idx} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
            {isUser ? (
              <UserMessage message={msg} />
            ) : (
              <div className="max-w-[92%] sm:max-w-[85%] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3.5 py-3 sm:px-4 sm:py-3.5 text-[14px] text-[var(--color-text-primary)] shadow-[var(--color-shadow-card)] leading-relaxed">
                {msg.parts?.map((part, pIdx) => {
                  if (part.type === 'text') {
                    return (
                      <div key={pIdx} className="whitespace-pre-wrap leading-relaxed">
                        {part.text}
                      </div>
                    );
                  }
                  if (part.type?.startsWith('tool-') && ToolComp) {
                    return <ToolComp key={pIdx} part={part} chatStatus={status} />;
                  }
                  return null;
                })}
              </div>
            )}
          </div>
        );
      })}

      {status === 'streaming' || status === 'submitted' ? (
        <div className="flex items-center gap-2.5 py-2">
          <SpiralLoader />
          <span className="text-[13px] text-[var(--color-text-muted)]">Mavly is building...</span>
        </div>
      ) : null}
    </div>
  );
}
