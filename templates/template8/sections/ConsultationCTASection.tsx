import React from 'react';
import { Button } from '../components/Button';

export interface ConsultationCTASectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  onConsult: () => void;
  onSecondaryAction?: () => void;
  secondaryLabel?: string;
}

export const ConsultationCTASection: React.FC<ConsultationCTASectionProps> = ({
  eyebrow = 'Executive Advisory Desk',
  title = 'Ready to align strategy, operations, and measurable growth?',
  description = 'Schedule a confidential introductory scoping discussion with our managing partners to assess strategic priorities and engagement structure.',
  onConsult,
  onSecondaryAction,
  secondaryLabel = 'Explore Case Studies',
}) => {
  return (
    <section className="bg-[#101E29] text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-8 border-t border-[#FFFFFF]/15 pt-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8EEF9]">
              {eyebrow}
            </p>
            <h2
              className="t8-display mt-3 text-3xl font-semibold leading-tight text-[#FFFFFF] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#E5E8EB]/80 sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Button variant="light" size="lg" onClick={onConsult}>
              Schedule a Consultation
            </Button>
            {onSecondaryAction && (
              <Button
                variant="navy"
                size="lg"
                onClick={onSecondaryAction}
                className="border-[#FFFFFF]/30 hover:border-[#FFFFFF]/65"
              >
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
