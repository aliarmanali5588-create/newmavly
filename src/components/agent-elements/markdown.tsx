import React from 'react';

export type MarkdownProps = {
  content?: string;
  className?: string;
};

export function Markdown({ content, className }: MarkdownProps) {
  return (
    <div className={`whitespace-pre-wrap leading-relaxed ${className ?? ''}`}>
      {content ?? ''}
    </div>
  );
}
