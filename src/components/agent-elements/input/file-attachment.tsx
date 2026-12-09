import React from 'react';
import { X, FileText, Image as ImageIcon } from 'lucide-react';

export type FileAttachmentProps = {
  id: string;
  filename: string;
  size?: number;
  isImage?: boolean;
  url?: string;
  display?: 'default' | 'image-only';
  enableImagePreview?: boolean;
  onRemove?: () => void;
};

export function FileAttachment({
  filename,
  size,
  isImage,
  url,
  display = 'default',
  onRemove,
}: FileAttachmentProps) {
  const formatSize = (bytes?: number) => {
    if (!bytes) return '';
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (display === 'image-only' && isImage && url) {
    return (
      <div className="relative group size-14 rounded-lg border border-[var(--color-border-strong)] overflow-hidden bg-[var(--color-surface-subtle)]">
        <img src={url} alt={filename} className="size-full object-cover" />
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="absolute top-1 right-1 size-5 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            aria-label="Remove image"
          >
            <X className="size-3" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-2.5 py-1.5 text-[12.5px] text-[var(--color-text-primary)]">
      {isImage ? (
        <ImageIcon className="size-4 text-[var(--color-accent)]" />
      ) : (
        <FileText className="size-4 text-[var(--color-text-muted)]" />
      )}
      <span className="max-w-[140px] truncate">{filename}</span>
      {size ? <span className="text-[11px] text-[var(--color-text-muted)]">({formatSize(size)})</span> : null}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="size-4 rounded hover:bg-[var(--color-surface-hover)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] cursor-pointer"
          aria-label="Remove attachment"
        >
          <X className="size-3" />
        </button>
      )}
    </div>
  );
}
