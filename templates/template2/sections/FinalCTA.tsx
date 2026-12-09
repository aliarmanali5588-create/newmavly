import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { Button } from '../components/Button';
import type { FormaFlowPageKey } from '../data/formaflowData';

interface FinalCTAProps {
  onNavigatePage: (page: FormaFlowPageKey) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onNavigatePage }) => {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#101114] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[240px] w-[320px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9A8CFF]/12 blur-[120px] sm:h-[320px] sm:w-[540px]"
      />

      <ResponsiveContainer className="relative z-10 text-center">
        <p className="t2-eyebrow mb-4">GET STARTED WITH FORMAFLOW</p>
        <h2 className="mx-auto max-w-[18ch] t2-display text-[clamp(2.25rem,4.8vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F3]">
          Make room for better work.
        </h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-[16px] leading-[1.68] text-[#A2A5AE]">
          Bring your team&apos;s work into one connected workspace.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Button
            variant="primary"
            size="lg"
            onClick={() => onNavigatePage('contact')}
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => onNavigatePage('pricing')}
          >
            <span>Explore Plans</span>
          </Button>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
