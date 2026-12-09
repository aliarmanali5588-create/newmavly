"use client";

import React, { memo, useState, useCallback, useRef, useEffect } from "react";
import type { ChatStatus } from "ai";
import { cn } from "./utils/cn";
import { SendButton } from "./input/send-button";
import { AttachmentButton } from "./input/attachment-button";
import { FileAttachment } from "./input/file-attachment";
import { Suggestions, type SuggestionItem } from "./input/suggestions";
import type { QuestionAnswer, QuestionConfig } from "./question/question-prompt";
import { QuestionPrompt } from "./question/question-prompt";
import { IconChevronDown, IconChevronUp, IconMessageCircleQuestion, IconX } from "@tabler/icons-react";

export type AttachedImage = {
  id: string;
  filename: string;
  url: string;
  size?: number;
};

export type AttachedFile = {
  id: string;
  filename: string;
  size?: number;
};

export type InputBarProps = {
  onSend: (message: { role: "user"; content: string }) => void;
  status: ChatStatus;
  onStop: () => void;
  placeholder?: string;
  className?: string;
  onAttach?: () => void;
  attachedImages?: AttachedImage[];
  attachedFiles?: AttachedFile[];
  onRemoveImage?: (id: string) => void;
  onRemoveFile?: (id: string) => void;
  onPaste?: (e: React.ClipboardEvent) => void;
  isDragOver?: boolean;
  enableImagePreview?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  suggestions?: SuggestionItem[] | { items: SuggestionItem[]; className?: string; itemClassName?: string };
  attachmentIcon?: "plus" | "paperclip";
  leftActions?: React.ReactNode;
  rightActions?: React.ReactNode;
};

export const InputBar = memo(function InputBar({
  onSend,
  status,
  onStop,
  placeholder = "Ask Mavly anything...",
  className,
  onAttach,
  attachedImages = [],
  attachedFiles = [],
  onRemoveImage,
  onRemoveFile,
  onPaste,
  isDragOver,
  value: controlledValue,
  onChange: controlledOnChange,
  disabled,
  autoFocus,
  suggestions = [],
  attachmentIcon = "paperclip",
  leftActions,
  rightActions,
}: InputBarProps) {
  const [internalInput, setInternalInput] = useState("");
  const isControlled = controlledValue !== undefined;
  const input = isControlled ? controlledValue : internalInput;
  const setInput = useCallback(
    (v: string) => {
      if (isControlled) {
        controlledOnChange?.(v);
      } else {
        setInternalInput(v);
      }
    },
    [isControlled, controlledOnChange]
  );
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isStreaming = status === "streaming" || status === "submitted";
  const hasContextItems = attachedImages.length > 0 || attachedFiles.length > 0;

  useEffect(() => {
    if (!autoFocus) return;
    textareaRef.current?.focus();
  }, [autoFocus]);

  const handleSubmit = useCallback(() => {
    const trimmed = input.trim();
    if ((!trimmed && !hasContextItems) || isStreaming || disabled) return;
    onSend({ role: "user", content: trimmed });
    setInput("");
  }, [input, hasContextItems, isStreaming, disabled, onSend, setInput]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.nativeEvent.isComposing) return;
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  const hasInput = input.trim().length > 0;
  const canSend = hasInput || hasContextItems;
  const showAttach = Boolean(onAttach);

  const handleContainerClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget || !(e.target as HTMLElement).closest("button, textarea")) {
      textareaRef.current?.focus();
    }
  }, []);

  const suggestionItems = Array.isArray(suggestions) ? suggestions : (suggestions?.items ?? []);

  return (
    <div className={cn("shrink-0 px-3 pb-3", className)}>
      <div className="mx-auto max-w-an">
        <div
          className={cn(
            "relative cursor-text rounded-2xl border bg-white shadow-[0_8px_28px_-20px_rgba(24,28,25,0.10)] transition-colors duration-150 focus-within:border-[#576A5A]",
            isDragOver
              ? "border-[#576A5A] bg-[#DEE5DD]/20"
              : "border-[rgba(24,28,25,0.12)] hover:border-[rgba(87,106,90,0.42)]"
          )}
          onClick={handleContainerClick}
        >
          {hasContextItems && (
            <div className="flex flex-wrap items-center gap-[6px] px-4 pt-3 pb-0.5">
              {attachedImages.map((img) => (
                <FileAttachment
                  key={img.id}
                  id={img.id}
                  filename={img.filename}
                  size={img.size}
                  isImage
                  url={img.url}
                  display="image-only"
                  onRemove={onRemoveImage ? () => onRemoveImage(img.id) : undefined}
                />
              ))}
              {attachedFiles.map((file) => (
                <FileAttachment
                  key={file.id}
                  id={file.id}
                  filename={file.filename}
                  size={file.size}
                  onRemove={onRemoveFile ? () => onRemoveFile(file.id) : undefined}
                />
              ))}
            </div>
          )}

          <div className="px-4 pt-3.5 pb-1">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onPaste={onPaste}
              placeholder={placeholder}
              disabled={disabled}
              aria-label={placeholder}
              className={cn(
                "peer mavly-composer-textarea mavly-composer-textarea--chat bg-transparent border-0 p-0 outline-none text-[15px] leading-[1.6] text-[#181C19] placeholder:text-[#778078]",
                disabled && "opacity-50 cursor-not-allowed"
              )}
            />
          </div>

          <div className="mx-4 mt-1 flex items-center justify-between gap-2 border-t border-[rgba(24,28,25,0.08)] pt-2.5 pb-2.5">
            <div className="flex items-center gap-1 min-w-0">
              {showAttach && onAttach && <AttachmentButton icon={attachmentIcon} onClick={onAttach} />}
              {leftActions}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {rightActions}
              <button
                type="button"
                onClick={() => {
                  if (isStreaming) {
                    onStop();
                  } else if (canSend && !disabled) {
                    handleSubmit();
                  }
                }}
                disabled={!isStreaming && (!canSend || Boolean(disabled))}
                aria-label={isStreaming ? "Stop response" : "Send message"}
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] rounded-lg cursor-pointer"
              >
                <SendButton
                  state={
                    isStreaming
                      ? "streaming"
                      : canSend && !disabled
                        ? "typing"
                        : "idle"
                  }
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
