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
    <div className={`flex flex-col overflow-y-auto px-4 py-6 space-y-6 ${className ?? ''}`}>
      {messages.map((msg, idx) => {
        const isUser = msg.role === 'user';
        return (
          <div key={msg.id || idx} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
            {isUser ? (
              <UserMessage message={msg} />
            ) : (
              <div className="max-w-[85%] rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-4 py-3.5 text-[14px] text-[#181C19] shadow-sm leading-relaxed">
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
          <span className="text-[13px] text-[#778078]">Mavly is building...</span>
        </div>
      ) : null}
    </div>
  );
}
