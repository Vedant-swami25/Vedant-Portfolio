import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Semantic wrapper for scroll-revealed blocks.
 * Scroll entrance choreography is driven centrally via GSAP ScrollTrigger
 * in src/lib/animations.ts to avoid conflicting motion engines.
 */
export function RevealOnScroll({ children, className }: RevealOnScrollProps) {
  return <div className={cn(className)}>{children}</div>;
}
