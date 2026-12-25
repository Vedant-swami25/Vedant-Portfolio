import type { ReactNode } from 'react';
import { PageTransition } from '@/components/animations/PageTransition';

interface PageWrapperProps {
  children: ReactNode;
}

export function PageWrapper({ children }: PageWrapperProps) {
  return <PageTransition>{children}</PageTransition>;
}
