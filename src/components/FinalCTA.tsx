import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MavlyButton } from './MavlyButton';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface FinalCTAProps {
  onNavigateToLogin: () => void;
  onExploreFeatures: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({
  onNavigateToLogin,
  onExploreFeatures,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="w-full border-t border-[var(--color-border)] bg-[var(--color-background)] px-4 pt-16 pb-12 sm:px-10 sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto max-w-[840px] text-center">
        <motion.h2
          id="final-cta-heading"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: easeMinimal }}
          className="mx-auto max-w-[18ch] text-[clamp(1.85rem,4.8vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.032em] text-[var(--color-text-primary)]"
        >
          Build What People Actually Want.
        </motion.h2>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.48, delay: 0.12, ease: easeMinimal }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <MavlyButton
            variant="primary"
            size="lg"
            onClick={onNavigateToLogin}
          >
            <span>Start Building</span>
            <ArrowRight className="h-4 w-4" />
          </MavlyButton>

          <MavlyButton
            variant="secondary"
            size="lg"
            onClick={onExploreFeatures}
          >
            <span>Explore Features</span>
          </MavlyButton>
        </motion.div>
      </div>
    </section>
  );
};
