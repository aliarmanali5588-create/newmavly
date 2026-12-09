import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface PageTransitionProps {
  pageKey: string;
  children: React.ReactNode;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const PageTransition: React.FC<PageTransitionProps> = ({
  pageKey,
  children,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pageKey}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
