import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const EASE_TECH = [0.16, 1, 0.3, 1] as const;

export const FAQItem: React.FC<FAQItemProps> = ({
  question,
  answer,
  isOpen,
  onToggle,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors duration-150 hover:text-[#C4BAFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
      >
        <span className="t2-display text-[16.5px] font-medium text-[#F5F5F3] sm:text-[17.5px]">
          {question}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#A2A5AE] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#9A8CFF]' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE_TECH }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-8 text-[14.5px] leading-[1.7] text-[#A2A5AE]">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
