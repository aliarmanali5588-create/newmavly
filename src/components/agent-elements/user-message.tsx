import React from 'react';
import type { UIMessage } from 'ai';
import { cn } from './utils/cn';
import { FileAttachment } from './input/file-attachment';
import { Markdown } from './markdown';

export type UserMessageProps = {
  message: UIMessage;
  className?: string;
  enableImagePreview?: boolean;
};

export const UserMessage: React.FC<UserMessageProps> = ({
  message,
  className,
  enableImagePreview = true,
}) => {
  const parts = message.parts ?? [];

  return (
    <div className={cn('flex flex-col items-end gap-2', className)}>
      {parts.map((part, idx) => {
        if (part.type === 'text') {
          return (
            <div
              key={`user-text-${idx}`}
              className="max-w-[85%] rounded-2xl bg-[var(--color-accent-tint)] border border-[var(--color-divider)] px-4 py-2.5 text-[14.5px] leading-relaxed text-[var(--color-text-primary)]"
            >
              <Markdown content={part.text} className="leading-relaxed [&_p]:leading-relaxed" />
            </div>
          );
        }
        if (part.type === 'file') {
          const filePart = part as {
            id?: string;
            filename?: string;
            size?: number;
            mimeType?: string;
            url?: string;
          };
          const isImage = filePart.mimeType?.startsWith('image/') || Boolean(filePart.url);
          return (
            <div key={`user-file-${idx}`} className="max-w-[85%]">
              <FileAttachment
                id={filePart.id ?? `file-${idx}`}
                filename={filePart.filename ?? 'Attachment'}
                size={filePart.size}
                isImage={isImage}
                url={filePart.url}
                enableImagePreview={enableImagePreview}
              />
            </div>
          );
        }
        return null;
      })}
    </div>
  );
};
