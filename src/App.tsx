import { useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from '@/components/animations/Preloader';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Hero } from '@/sections/Hero/Hero';
import { About } from '@/sections/About/About';
import { Skills } from '@/sections/Skills/Skills';
import { Projects } from '@/sections/Projects/Projects';
import { Experience } from '@/sections/Experience/Experience';
import { Achievements } from '@/sections/Achievements/Achievements';
import { Certifications } from '@/sections/Certifications/Certifications';
import { Contact } from '@/sections/Contact/Contact';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { initPortfolioScrollAnimations } from '@/lib/animations';

export default function App() {
  const appRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    return initPortfolioScrollAnimations(appRef.current, reducedMotion);
  }, [reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={appRef}>
        <Preloader />
        <MainLayout>
          <PageWrapper>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Achievements />
            <Certifications />
            <Contact />
          </PageWrapper>
        </MainLayout>
      </div>
    </MotionConfig>
  );
}
