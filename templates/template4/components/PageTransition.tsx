import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export interface PageTransitionProps {
  pageKey: string;
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({
  pageKey,
  children,
}) => {
  const shouldReduce = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pageKey}
        initial={shouldReduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={shouldReduce ? undefined : { opacity: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
