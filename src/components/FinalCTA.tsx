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
      className="w-full border-t border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[780px] text-center">
        {/* Subtle Sage Mist geometric divider accent */}
        <motion.div
          aria-hidden="true"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: easeMinimal }}
          className="mx-auto mb-7 flex items-center justify-center gap-1.5"
        >
          <span className="h-[2px] w-8 bg-[#DEE5DD]" />
          <span className="h-[2px] w-4 bg-[#576A5A]/55" />
          <span className="h-[2px] w-8 bg-[#DEE5DD]" />
        </motion.div>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, ease: easeMinimal }}
          className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#576A5A]"
        >
          YOUR NEXT IDEA STARTS HERE
        </motion.p>

        <motion.h2
          id="final-cta-heading"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.05, ease: easeMinimal }}
          className="mx-auto mt-3.5 max-w-[16ch] text-[clamp(2.15rem,4.3vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#181C19]"
        >
          Your idea deserves a website.
        </motion.h2>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.12, ease: easeMinimal }}
          className="mx-auto mt-5 max-w-[46ch] text-[16px] leading-[1.65] text-[#424A43] sm:text-[17.5px]"
        >
          Start with a simple idea. Let Mavly help you turn it into something
          real.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.48, delay: 0.18, ease: easeMinimal }}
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
