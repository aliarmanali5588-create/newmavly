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
    <div className="p-4 space-y-3.5 bg-[#FFFFFF]">
      <div>
        <h4 className="text-[14.5px] font-semibold text-[#181C19]">
          {currentQ.title}
        </h4>
        {currentQ.description && (
          <p className="mt-1 text-[13px] text-[#778078] leading-relaxed">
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
                    ? 'border-[#576A5A] bg-[#DEE5DD]/25 text-[#181C19]'
                    : 'border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] hover:border-[#576A5A]/50 text-[#424A43]'
                }`}
              >
                <div
                  className={`mt-0.5 size-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                    isMulti ? 'rounded-[4px]' : 'rounded-full'
                  } ${
                    isSelected
                      ? 'border-[#576A5A] bg-[#576A5A] text-white'
                      : 'border-[rgba(24,28,25,0.2)] bg-white'
                  }`}
                >
                  {isSelected && <Check className="size-3" strokeWidth={2.5} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-medium text-[#181C19]">
                    {opt.label}
                  </div>
                  {opt.description && (
                    <div className="text-[12px] text-[#778078] mt-0.5">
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
            className="cursor-pointer text-[12.5px] text-[#778078] hover:text-[#181C19] px-2 py-1"
          >
            {skipLabel}
          </button>
        ) : (
          <div />
        )}
        <button
          type="button"
          onClick={handleSubmit}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#576A5A] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#4C5E4F] cursor-pointer"
        >
          <span>{questionIndex >= totalQuestions ? submitLabel : nextLabel}</span>
          <ArrowRight className="size-3.5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
