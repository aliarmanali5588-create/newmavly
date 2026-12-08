import React, { useRef, useState } from 'react';
import { ArrowUp, Mic, Paperclip, X } from 'lucide-react';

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

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitMessage();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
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
    <div className="shrink-0 border-t border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-3.5">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitMessage();
        }}
        className="rounded-xl border border-[rgba(24,28,25,0.12)] bg-[#FAFAF8] p-3 transition-colors duration-150 focus-within:border-[#576A5A] focus-within:bg-[#FFFFFF]"
      >
        {attachmentName && (
          <div className="mb-2 flex items-center justify-between gap-2 rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-2.5 py-1.5 text-[12px] text-[#424A43]">
            <span className="truncate font-medium">
              Attachment preview: {attachmentName}
            </span>
            <button
              type="button"
              onClick={() => setAttachmentName(null)}
              aria-label="Remove attachment"
              className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded text-[#778078] hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        {voiceActive && (
          <div className="mb-2 flex items-center justify-between gap-2 rounded-lg border border-[#576A5A]/30 bg-[#DEE5DD]/45 px-2.5 py-1.5 text-[11.5px] text-[#424A43]">
            <span>
              Voice input preview — live audio transcription is not connected in
              this prototype.
            </span>
            <button
              type="button"
              onClick={() => setVoiceActive(false)}
              aria-label="Dismiss voice preview"
              className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded text-[#576A5A] hover:text-[#181C19]"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        <label htmlFor="workspace-ai-composer" className="sr-only">
          Ask Mavly
        </label>
        <textarea
          ref={textareaRef}
          id="workspace-ai-composer"
          rows={2}
          value={text}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask Mavly..."
          className="block max-h-[128px] min-h-[44px] w-full resize-none bg-transparent text-[13.5px] leading-[1.55] text-[#181C19] placeholder:text-[#778078] focus:outline-none"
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
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#778078] transition-colors duration-150 hover:bg-[#DEE5DD]/50 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              <Paperclip className="h-4 w-4" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              aria-pressed={voiceActive}
              onClick={() => setVoiceActive((prev) => !prev)}
              aria-label="Voice input preview"
              title="Voice input preview"
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                voiceActive
                  ? 'bg-[#DEE5DD] text-[#576A5A]'
                  : 'text-[#778078] hover:bg-[#DEE5DD]/50 hover:text-[#181C19]'
              }`}
            >
              <Mic className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden text-[11px] text-[#778078] sm:inline">
              Enter to send
            </span>
            <button
              type="submit"
              disabled={!canSubmit}
              aria-label="Send message"
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                canSubmit
                  ? 'cursor-pointer bg-[#576A5A] text-[#FFFFFF] hover:bg-[#4C5E4F]'
                  : 'cursor-not-allowed border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#778078] opacity-55'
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
