import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import mainLogoUrl from '../../Mainlogo.png';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

export const FooterBrandSignature: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Mavly brand signature"
      className="footer-logo-section select-none border-t border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-2 py-1.5 sm:px-3 sm:py-2 lg:px-4 lg:py-[11px]"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: easeMinimal }}
        className="pointer-events-none flex w-full items-center justify-center select-none"
      >
        <img
          src={mainLogoUrl}
          alt="Mavly"
          width={1476}
          height={713}
          draggable={false}
          onDragStart={(event) => event.preventDefault()}
          decoding="async"
          className="footer-brand-logo -mt-[6.7%] -mb-[4.6%]"
        />
      </motion.div>
    </section>
  );
};
