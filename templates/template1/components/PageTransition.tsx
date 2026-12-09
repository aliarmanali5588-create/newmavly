import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { AtelierPageKey } from '../data/atelierData';

interface PageTransitionProps {
  pageKey: AtelierPageKey;
  children: React.ReactNode;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const PageTransition: React.FC<PageTransitionProps> = ({
  pageKey,
  children,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pageKey}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
