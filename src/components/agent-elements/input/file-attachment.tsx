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
      <div className="relative group size-14 rounded-lg border border-[rgba(24,28,25,0.15)] overflow-hidden bg-[#FAFAF8]">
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
    <div className="inline-flex items-center gap-2 rounded-lg border border-[rgba(24,28,25,0.12)] bg-[#FAFAF8] px-2.5 py-1.5 text-[12.5px] text-[#181C19]">
      {isImage ? (
        <ImageIcon className="size-4 text-[#576A5A]" />
      ) : (
        <FileText className="size-4 text-[#778078]" />
      )}
      <span className="max-w-[140px] truncate">{filename}</span>
      {size ? <span className="text-[11px] text-[#778078]">({formatSize(size)})</span> : null}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="size-4 rounded hover:bg-black/10 flex items-center justify-center text-[#778078] hover:text-[#181C19] cursor-pointer"
          aria-label="Remove attachment"
        >
          <X className="size-3" />
        </button>
      )}
    </div>
  );
}
