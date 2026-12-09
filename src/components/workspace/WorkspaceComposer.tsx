import React, { useRef, useState } from 'react';
import { ArrowUp, Mic, Paperclip, X } from 'lucide-react';
import { FixedComposerTextarea } from '../ComposerControls';

interface WorkspaceComposerProps {
  onSendMessage: (content: string, attachmentName?: string) => void;
}

export const WorkspaceComposer: React.FC<WorkspaceComposerProps> = ({
  onSendMessage,
}) => {
  const [text, setText] = useState('');
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [voiceActive, setVoiceActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const canSubmit = text.trim().length > 0 || attachmentName !== null;

  const submitMessage = () => {
    const trimmed = text.trim();
    if (!trimmed && !attachmentName) return;

    onSendMessage(
      trimmed || `Attached ${attachmentName} for layout reference.`,
      attachmentName ?? undefined
    );
    setText('');
    setAttachmentName(null);
    setVoiceActive(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitMessage();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachmentName(file.name);
      textareaRef.current?.focus();
    }
    e.target.value = '';
  };

  return (
    <div className="shrink-0 border-t border-[var(--color-border)] bg-[var(--color-surface)] p-3 sm:p-3.5">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitMessage();
        }}
        className="rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] p-2.5 sm:p-3 transition-colors duration-150 focus-within:border-[var(--color-accent)] focus-within:bg-[var(--color-surface-elevated)]"
      >
        {attachmentName && (
          <div className="mb-2 flex items-center justify-between gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2.5 py-1.5 text-[12px] text-[var(--color-text-secondary)]">
            <span className="truncate font-medium">
              Attachment preview: {attachmentName}
            </span>
            <button
              type="button"
              onClick={() => setAttachmentName(null)}
              aria-label="Remove attachment"
              className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        {voiceActive && (
          <div className="mb-2 flex items-center justify-between gap-2 rounded-lg border border-[var(--color-accent)]/30 bg-[var(--color-accent-tint-soft)] px-2.5 py-1.5 text-[11.5px] text-[var(--color-text-secondary)]">
            <span>
              Voice input preview — live audio transcription is not connected in
              this prototype.
            </span>
            <button
              type="button"
              onClick={() => setVoiceActive(false)}
              aria-label="Dismiss voice preview"
              className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--color-accent)] hover:text-[var(--color-text-primary)]"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        <label htmlFor="workspace-ai-composer" className="sr-only">
          Ask Mavly
        </label>
        <FixedComposerTextarea
          ref={textareaRef}
          sizeVariant="workspace"
          id="workspace-ai-composer"
          value={text}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask Mavly..."
          className="bg-transparent text-[13.5px] leading-[1.55] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
        />

        <div className="mt-2 flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1">
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Attach reference file"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Attach file"
              title="Attach file (local preview)"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] transition-colors duration-150 hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              <Paperclip className="h-4 w-4" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              aria-pressed={voiceActive}
              onClick={() => setVoiceActive((prev) => !prev)}
              aria-label="Voice input preview"
              title="Voice input preview"
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                voiceActive
                  ? 'bg-[var(--color-accent-tint)] text-[var(--color-accent)]'
                  : 'text-[var(--color-text-muted)] hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              <Mic className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden text-[11px] text-[var(--color-text-muted)] sm:inline">
              Enter to send
            </span>
            <button
              type="submit"
              disabled={!canSubmit}
              aria-label="Send message"
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                canSubmit
                  ? 'cursor-pointer bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)]'
                  : 'cursor-not-allowed border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)] opacity-55'
              }`}
            >
              <ArrowUp className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
