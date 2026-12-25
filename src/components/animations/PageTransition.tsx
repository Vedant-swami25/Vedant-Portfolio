import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { MOTION_EASE } from '@/lib/animations';

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: MOTION_EASE }}
    >
      {children}
    </motion.div>
  );
}
