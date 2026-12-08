import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, Box, FileText, Image as ImageIcon, Mic, Paperclip, X } from 'lucide-react';

export const COMPOSER_ACCEPTED_FILES =
  'image/*,.pdf,.txt,.md,.json,.csv,.html,.css,.tsx,.ts';
const MAX_ATTACHMENT_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_ATTACHMENTS = 4;

const ALLOWED_EXTENSIONS = new Set([
  'png',
  'jpg',
  'jpeg',
  'webp',
  'avif',
  'gif',
  'svg',
  'pdf',
  'txt',
  'md',
  'json',
  'csv',
  'html',
  'css',
  'tsx',
  'ts',
]);

export interface ComposerAttachment {
  id: string;
  name: string;
  sizeLabel: string;
  kind: 'image' | 'document';
  previewUrl?: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isSupportedFile(file: File): boolean {
  if (file.type.startsWith('image/')) return true;
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  return ALLOWED_EXTENSIONS.has(ext);
}

/* -------------------------------------------------------------------------- */
/* Browser Speech-to-Text Hook                                                */
/* -------------------------------------------------------------------------- */
interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstanceLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort?: () => void;
}

type SpeechRecognitionConstructorLike = new () => SpeechRecognitionInstanceLike;

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructorLike | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructorLike;
    webkitSpeechRecognition?: SpeechRecognitionConstructorLike;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function useComposerAttachments() {
  const [attachments, setAttachments] = useState<ComposerAttachment[]>([]);
  const [attachmentError, setAttachmentError] = useState<string | null>(null);
  const attachmentsRef = useRef<ComposerAttachment[]>([]);
  attachmentsRef.current = attachments;

  useEffect(() => {
    return () => {
      for (const item of attachmentsRef.current) {
        if (item.previewUrl) {
          URL.revokeObjectURL(item.previewUrl);
        }
      }
    };
  }, []);

  const addFiles = useCallback((fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const incoming = Array.from(fileList);
    const errors: string[] = [];
    const added: ComposerAttachment[] = [];

    const remainingSlots = MAX_ATTACHMENTS - attachmentsRef.current.length;
    if (remainingSlots <= 0) {
      setAttachmentError(
        `Maximum of ${MAX_ATTACHMENTS} attachments reached. Remove one before adding another.`
      );
      return;
    }

    for (const file of incoming.slice(0, remainingSlots)) {
      if (!isSupportedFile(file)) {
        errors.push(`"${file.name}" is not a supported file type.`);
        continue;
      }
      if (file.size > MAX_ATTACHMENT_SIZE_BYTES) {
        errors.push(`"${file.name}" exceeds the 5 MB file limit.`);
        continue;
      }

      const isImage = file.type.startsWith('image/');
      added.push({
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        sizeLabel: formatFileSize(file.size),
        kind: isImage ? 'image' : 'document',
        previewUrl: isImage ? URL.createObjectURL(file) : undefined,
      });
    }

    if (incoming.length > remainingSlots) {
      errors.push(`Only the first ${remainingSlots} file(s) were added (max ${MAX_ATTACHMENTS}).`);
    }

    if (added.length > 0) {
      setAttachments((prev) => [...prev, ...added]);
    }
    setAttachmentError(errors.length > 0 ? errors[0] : null);
  }, []);

  const removeAttachment = useCallback((id: string) => {
    setAttachments((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.previewUrl) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
    setAttachmentError(null);
  }, []);

  const clearAttachments = useCallback(() => {
    setAttachments((prev) => {
      for (const item of prev) {
        if (item.previewUrl) {
          URL.revokeObjectURL(item.previewUrl);
        }
      }
      return [];
    });
    setAttachmentError(null);
  }, []);

  return {
    attachments,
    attachmentError,
    setAttachmentError,
    addFiles,
    removeAttachment,
    clearAttachments,
  };
}

export function useComposerVoiceInput(onAppendTranscript: (chunk: string) => void) {
  const [isListening, setIsListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);
  const onAppendRef = useRef(onAppendTranscript);
  onAppendRef.current = onAppendTranscript;

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if recognition already ended
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort?.();
        } catch {
          // Ignore cleanup errors
        }
        recognitionRef.current = null;
      }
    };
  }, []);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
      return;
    }

    const RecognitionCtor = getSpeechRecognitionConstructor();
    if (!RecognitionCtor) {
      setVoiceMessage(
        'Speech recognition is unavailable in this browser. Type your prompt directly or use Chrome/Edge.'
      );
      return;
    }

    try {
      const recognition = new RecognitionCtor();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        let finalChunk = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          if (result.isFinal && result[0]?.transcript) {
            finalChunk += result[0].transcript;
          }
        }
        const cleaned = finalChunk.trim();
        if (cleaned) {
          onAppendRef.current(cleaned);
        }
      };

      recognition.onerror = (event) => {
        if (
          event.error === 'not-allowed' ||
          event.error === 'service-not-allowed'
        ) {
          setVoiceMessage(
            'Microphone permission denied. Allow microphone access in browser settings to dictate.'
          );
        } else if (event.error === 'no-speech') {
          setVoiceMessage('No speech detected. Try speaking closer to the mic.');
        } else if (event.error === 'audio-capture') {
          setVoiceMessage('No microphone input device detected.');
        } else if (event.error !== 'aborted') {
          setVoiceMessage(
            'Voice transcription could not continue. You can keep editing your prompt manually.'
          );
        }
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      setVoiceMessage(null);
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      recognitionRef.current = null;
      setVoiceMessage(
        'Unable to start browser speech recognition. Please check microphone permissions.'
      );
    }
  }, [isListening, stopListening]);

  return {
    isListening,
    voiceMessage,
    setVoiceMessage,
    toggleListening,
    stopListening,
  };
}

/* -------------------------------------------------------------------------- */
/* Shared Attachment Preview & Voice Feedback Strip                           */
/* -------------------------------------------------------------------------- */
interface ComposerStatusBarsProps {
  attachments: ComposerAttachment[];
  onRemoveAttachment: (id: string) => void;
  attachmentError: string | null;
  onDismissAttachmentError: () => void;
  isListening: boolean;
  onStopListening: () => void;
  voiceMessage: string | null;
  onDismissVoiceMessage: () => void;
}

export const ComposerStatusBars: React.FC<ComposerStatusBarsProps> = ({
  attachments,
  onRemoveAttachment,
  attachmentError,
  onDismissAttachmentError,
  isListening,
  onStopListening,
  voiceMessage,
  onDismissVoiceMessage,
}) => {
  if (
    attachments.length === 0 &&
    !attachmentError &&
    !isListening &&
    !voiceMessage
  ) {
    return null;
  }

  return (
    <div className="mb-2.5 space-y-2 text-left">
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {attachments.map((file) => (
            <div
              key={file.id}
              className="inline-flex max-w-full items-center gap-2 rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-2.5 py-1.5 text-[12px] text-[#181C19]"
            >
              {file.previewUrl ? (
                <img
                  src={file.previewUrl}
                  alt={file.name}
                  className="h-5 w-5 shrink-0 rounded object-cover"
                />
              ) : file.kind === 'image' ? (
                <ImageIcon className="h-3.5 w-3.5 shrink-0 text-[#576A5A]" />
              ) : (
                <FileText className="h-3.5 w-3.5 shrink-0 text-[#576A5A]" />
              )}
              <span className="max-w-[160px] truncate font-medium">
                {file.name}
              </span>
              <span className="shrink-0 text-[11px] text-[#778078] tabular-nums">
                {file.sizeLabel}
              </span>
              <button
                type="button"
                onClick={() => onRemoveAttachment(file.id)}
                aria-label={`Remove ${file.name}`}
                className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded text-[#778078] transition-colors hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {attachmentError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-2 rounded-lg border border-[#B91C1C]/25 bg-[#DC2626]/5 px-2.5 py-1.5 text-[12px] text-[#B91C1C]"
        >
          <span>{attachmentError}</span>
          <button
            type="button"
            onClick={onDismissAttachmentError}
            aria-label="Dismiss attachment error"
            className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded text-[#B91C1C] hover:opacity-75"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {isListening && (
        <div
          role="status"
          className="flex items-center justify-between gap-2 rounded-lg border border-[#576A5A]/30 bg-[#DEE5DD]/55 px-2.5 py-1.5 text-[12px] text-[#181C19]"
        >
          <span className="inline-flex items-center gap-2 font-medium text-[#576A5A]">
            <Mic className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
            <span>
              Listening… speak to dictate into your prompt (click mic to stop).
            </span>
          </span>
          <button
            type="button"
            onClick={onStopListening}
            className="shrink-0 cursor-pointer rounded px-1.5 py-0.5 text-[11.5px] font-medium text-[#576A5A] hover:bg-[#FFFFFF]/60 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
          >
            Stop
          </button>
        </div>
      )}

      {voiceMessage && !isListening && (
        <div
          role="status"
          className="flex items-center justify-between gap-2 rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-2.5 py-1.5 text-[12px] text-[#424A43]"
        >
          <span>{voiceMessage}</span>
          <button
            type="button"
            onClick={onDismissVoiceMessage}
            aria-label="Dismiss voice message"
            className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded text-[#778078] hover:text-[#181C19]"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Exact Reference Bottom Toolbar (Matches WorkspaceComposer.tsx)             */
/* -------------------------------------------------------------------------- */
interface ComposerBottomToolbarProps {
  onFilesSelected: (files: FileList | null) => void;
  isListening: boolean;
  onToggleListening: () => void;
  is3DMode: boolean;
  onToggle3DMode: () => void;
  canSubmit: boolean;
  submitLabel?: string;
}

export const ComposerBottomToolbar: React.FC<ComposerBottomToolbarProps> = ({
  onFilesSelected,
  isListening,
  onToggleListening,
  is3DMode,
  onToggle3DMode,
  canSubmit,
  submitLabel = 'Send prompt',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[rgba(24,28,25,0.08)] pt-2.5">
      {/* LEFT SIDE: Paperclip, Microphone, 3D Mode */}
      <div className="flex min-w-0 items-center gap-1">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={COMPOSER_ACCEPTED_FILES}
          onChange={(e) => {
            onFilesSelected(e.target.files);
            e.target.value = '';
          }}
          className="sr-only"
          aria-label="Attach reference files"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Attach file"
          title="Attach reference file"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#778078] transition-colors duration-150 hover:bg-[#DEE5DD]/50 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
        >
          <Paperclip className="h-4 w-4" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          aria-pressed={isListening}
          onClick={onToggleListening}
          aria-label={isListening ? 'Stop voice dictation' : 'Start voice dictation'}
          title={isListening ? 'Stop listening' : 'Voice dictation'}
          className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
            isListening
              ? 'bg-[#DEE5DD] text-[#576A5A]'
              : 'text-[#778078] hover:bg-[#DEE5DD]/50 hover:text-[#181C19]'
          }`}
        >
          <Mic className="h-4 w-4" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          aria-pressed={is3DMode}
          onClick={onToggle3DMode}
          aria-label="Toggle 3D Mode"
          title="Toggle 3D Mode"
          className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
            is3DMode
              ? 'border-[#576A5A]/40 bg-[#DEE5DD] text-[#576A5A]'
              : 'border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] text-[#181C19] hover:border-[#576A5A]/45 hover:bg-[#FFFFFF]'
          }`}
        >
          <Box
            className={`h-3.5 w-3.5 shrink-0 transition-colors duration-150 ${
              is3DMode ? 'text-[#576A5A]' : 'text-[#778078]'
            }`}
            strokeWidth={1.85}
          />
          <span>3D Mode</span>
        </button>
      </div>

      {/* RIGHT SIDE: Enter to send hint + Forest Green ArrowUp Submit Button */}
      <div className="flex shrink-0 items-center gap-2">
        <span className="hidden text-[11px] text-[#778078] whitespace-nowrap sm:inline">
          Enter to send
        </span>

        <button
          type="submit"
          disabled={!canSubmit}
          aria-label={submitLabel}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
            canSubmit
              ? 'cursor-pointer bg-[#576A5A] text-[#FFFFFF] hover:bg-[#4C5E4F]'
              : 'cursor-not-allowed border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#778078] opacity-55'
          }`}
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Global Fixed-Size Scrollable Composer Textarea                             */
/* -------------------------------------------------------------------------- */
export type ComposerSizeVariant = 'hero' | 'dashboard' | 'workspace';

const COMPOSER_SIZE_CLASS_MAP: Record<ComposerSizeVariant, string> = {
  hero: 'mavly-composer-textarea--hero',
  dashboard: 'mavly-composer-textarea--dashboard',
  workspace: 'mavly-composer-textarea--workspace',
};

export interface FixedComposerTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  sizeVariant: ComposerSizeVariant;
}

export const FixedComposerTextarea = React.forwardRef<
  HTMLTextAreaElement,
  FixedComposerTextareaProps
>(({ sizeVariant, className = '', ...rest }, ref) => (
  <textarea
    ref={ref}
    {...rest}
    className={`mavly-composer-textarea ${COMPOSER_SIZE_CLASS_MAP[sizeVariant]} ${className}`.trim()}
  />
));

FixedComposerTextarea.displayName = 'FixedComposerTextarea';
