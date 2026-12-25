import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data/navigation';
import { personalInfo } from '@/data/personal';
import { useActiveSection } from '@/hooks/useActiveSection';
import { MOTION_EASE } from '@/lib/animations';
import { cn, scrollToSection } from '@/lib/utils';

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    let rafId: number | null = null;
    const updateScrolled = () => {
      rafId = null;
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev !== next ? next : prev));
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(updateScrolled);
    };

    updateScrolled();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (
        menuOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header ref={headerRef} className={cn('site-navbar', scrolled && 'scrolled')}>
      <div className="container navbar-inner">
        <a
          href="#hero"
          className="navbar-brand"
          aria-label={`${personalInfo.displayName} — Home`}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
        >
          <span className="navbar-brand-mark" aria-hidden="true" />
          <span className="hidden sm:inline">{personalInfo.name}</span>
          <span className="sm:hidden">{personalInfo.monogram}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative inline-flex items-center py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-200',
                      isActive ? 'text-[#f3dfc0]' : 'text-[#a39684] hover:text-[#f4eee4]',
                    )}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-[#f3dfc0] via-[#c99d5d] to-[#8c6239]"
                        transition={{ duration: 0.35, ease: MOTION_EASE }}
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e4c590]/25 bg-[#090705]/60 text-[#f4eee4] backdrop-blur-md transition-colors hover:border-[#e4c590]/65 hover:text-[#f3dfc0] lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="fixed inset-x-0 top-[var(--nav-height)] bottom-0 flex flex-col justify-center bg-[#060403]/97 px-8 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-5">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.3, ease: MOTION_EASE }}
                  >
                    <a
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'flex items-baseline gap-4 font-[var(--font-display)] text-3xl font-semibold tracking-tight transition-colors',
                        isActive ? 'gradient-text' : 'text-[#b5a998] hover:text-[#f4eee4]',
                      )}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                    >
                      <span className="font-mono text-xs tracking-[0.2em] text-zinc-600">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
