import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';

export interface ContactCTAProps {
  onStartConversation: () => void;
  onExploreWork: () => void;
}

export const ContactCTA: React.FC<ContactCTAProps> = ({
  onStartConversation,
  onExploreWork,
}) => {
  return (
    <section className="bg-[#191C20] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#969A9E]">
          <span className="inline-block h-[2px] w-4 bg-[#FF613F]" aria-hidden="true" />
          <span>NEXT COMMISSION</span>
        </p>

        <h2 className="t5-display mt-5 text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F4F2ED] sm:text-6xl">
          Have something worth making <span className="text-[#FF613F]">different?</span>
        </h2>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#969A9E] sm:text-lg">
          Let&apos;s create an experience people remember.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Button variant="accent" size="lg" onClick={onStartConversation}>
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="secondary" size="lg" onClick={onExploreWork}>
            Review Selected Work
          </Button>
        </div>
      </div>
    </section>
  );
};
