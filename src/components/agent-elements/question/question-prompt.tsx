import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';

export type QuestionConfig = {
  title: string;
  description?: string;
  kind?: string;
  allowCustom?: boolean;
  minSelections?: number;
  placeholder?: string;
  customPlaceholder?: string;
  options?: Array<{
    id: string;
    label: string;
    description?: string;
  }>;
  isMultiSelect?: boolean;
};

export type QuestionAnswer = {
  kind: 'select' | 'text' | 'skip';
  selectedIds?: string[];
  text?: string;
};

export type QuestionPromptProps = {
  questions: QuestionConfig[];
  questionIndex: number;
  totalQuestions: number;
  initialAnswer?: QuestionAnswer;
  submitLabel?: string;
  nextLabel?: string;
  skipLabel?: string;
  allowSkip?: boolean;
  onSubmit: (answer: QuestionAnswer) => void;
};

export function QuestionPrompt({
  questions,
  questionIndex,
  totalQuestions,
  initialAnswer,
  submitLabel = 'Submit',
  nextLabel = 'Next',
  skipLabel = 'Skip',
  allowSkip = true,
  onSubmit,
}: QuestionPromptProps) {
  const currentQ = questions[questionIndex - 1] ?? questions[0];
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialAnswer?.selectedIds ?? []
  );
  const [textVal] = useState<string>(initialAnswer?.text ?? '');

  if (!currentQ) return null;

  const isMulti = currentQ.isMultiSelect ?? false;

  const handleToggleOption = (id: string) => {
    if (isMulti) {
      setSelectedIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    } else {
      setSelectedIds([id]);
    }
  };

  const handleSubmit = () => {
    onSubmit({
      kind: 'select',
      selectedIds,
      text: textVal ? textVal.trim() : undefined,
    });
  };

  const handleSkip = () => {
    onSubmit({
      kind: 'skip',
    });
  };

  return (
    <div className="p-4 space-y-3.5 bg-[var(--color-surface-elevated)]">
      <div>
        <h4 className="text-[14.5px] font-semibold text-[var(--color-text-primary)]">
          {currentQ.title}
        </h4>
        {currentQ.description && (
          <p className="mt-1 text-[13px] text-[var(--color-text-muted)] leading-relaxed">
            {currentQ.description}
          </p>
        )}
      </div>

      {currentQ.options && currentQ.options.length > 0 && (
        <div className="space-y-2">
          {currentQ.options.map((opt) => {
            const isSelected = selectedIds.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleToggleOption(opt.id)}
                className={`w-full text-left flex items-start gap-3 rounded-xl border p-3 transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-tint-soft)] text-[var(--color-text-primary)]'
                    : 'border-[var(--color-border)] bg-[var(--color-surface-subtle)] hover:border-[var(--color-accent)]/50 text-[var(--color-text-secondary)]'
                }`}
              >
                <div
                  className={`mt-0.5 size-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                    isMulti ? 'rounded-[4px]' : 'rounded-full'
                  } ${
                    isSelected
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-contrast)]'
                      : 'border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)]'
                  }`}
                >
                  {isSelected && <Check className="size-3" strokeWidth={2.5} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-medium text-[var(--color-text-primary)]">
                    {opt.label}
                  </div>
                  {opt.description && (
                    <div className="text-[12px] text-[var(--color-text-muted)] mt-0.5">
                      {opt.description}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between gap-3 pt-1">
        {allowSkip ? (
          <button
            type="button"
            onClick={handleSkip}
            className="cursor-pointer text-[12.5px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] px-2 py-1"
          >
            {skipLabel}
          </button>
        ) : (
          <div />
        )}
        <button
          type="button"
          onClick={handleSubmit}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-4 py-2 text-[13px] font-medium text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
        >
          <span>{questionIndex >= totalQuestions ? submitLabel : nextLabel}</span>
          <ArrowRight className="size-3.5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
