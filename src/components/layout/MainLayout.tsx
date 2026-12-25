import type { ReactNode } from 'react';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';
import { ScrollProgress } from '@/components/common/ScrollProgress';
import { CustomCursor } from '@/components/common/CustomCursor';
import { BackgroundEffects } from '@/components/background/BackgroundEffects';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#e4c590] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#070504]"
      >
        Skip to main content
      </a>
      <BackgroundEffects />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
