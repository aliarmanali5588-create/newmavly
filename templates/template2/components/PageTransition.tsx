import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { FormaFlowPageKey } from '../data/formaflowData';

interface PageTransitionProps {
  pageKey: FormaFlowPageKey;
  children: React.ReactNode;
}

const EASE_TECH = [0.16, 1, 0.3, 1] as const;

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
        transition={{ duration: 0.2, ease: EASE_TECH }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
