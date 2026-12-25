import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navItems } from '@/data/navigation';
import { personalInfo, type SocialLink } from '@/data/personal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION_EASE } from '@/lib/animations';
import { scrollToSection } from '@/lib/utils';

function SocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  switch (platform) {
    case 'github':
      return <Github size={16} />;
    case 'linkedin':
      return <Linkedin size={16} />;
    case 'email':
      return <Mail size={16} />;
  }
}

export function Footer() {
  const year = new Date().getFullYear();
  const reducedMotion = useReducedMotion();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;
    const checkScroll = () => {
      rafId = null;
      const next = window.scrollY > 480;
      setShowTop((prev) => (prev !== next ? next : prev));
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(checkScroll);
    };

    checkScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="flex flex-col justify-between gap-8 border-b border-[#e4c590]/12 pb-9 md:flex-row md:items-end">
            <div>
              <a
                href="#hero"
                className="navbar-brand"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('hero');
                }}
              >
                <span className="navbar-brand-mark" aria-hidden="true" />
                <span>{personalInfo.name}</span>
              </a>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8f816e]">
                {personalInfo.identityLine}
              </p>
            </div>

            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a39684] transition-colors hover:text-[#e4c590]"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer-inner pt-7">
            <p>
              &copy; {year} {personalInfo.displayName} &middot; {personalInfo.location}
            </p>

            <div className="footer-links">
              {personalInfo.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="footer-icon-link"
                  aria-label={social.label}
                  target={social.platform === 'email' ? undefined : '_blank'}
                  rel={social.platform === 'email' ? undefined : 'noopener noreferrer'}
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop ? (
          <motion.button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.92 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e4c590]/25 bg-[#090705]/90 text-[#f3dfc0] backdrop-blur-md transition-colors hover:border-[#e4c590]/70 hover:text-white sm:bottom-7 sm:right-7"
          >
            <ArrowUp size={17} />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  );
}
