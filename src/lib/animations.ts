import { gsap, ScrollTrigger } from './gsap';

export const DEFAULT_EASE = 'power3.out';
export const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function fadeInUp(target: gsap.TweenTarget, delay = 0): gsap.core.Tween {
  return gsap.fromTo(
    target,
    { opacity: 0, y: 26 },
    {
      opacity: 1,
      y: 0,
      duration: 0.72,
      delay,
      ease: DEFAULT_EASE,
      clearProps: 'transform,opacity',
    },
  );
}

export function staggerReveal(
  targets: gsap.TweenTarget,
  trigger: Element | string,
  stagger = 0.08,
): gsap.core.Tween {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 26 },
    {
      opacity: 1,
      y: 0,
      duration: 0.68,
      stagger,
      ease: DEFAULT_EASE,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger,
        start: 'top 84%',
        once: true,
      },
    },
  );
}

export function refreshScrollTriggers(): void {
  ScrollTrigger.refresh();
}

export function initPortfolioScrollAnimations(
  scope: HTMLElement | null,
  reducedMotion: boolean,
): () => void {
  if (!scope || reducedMotion) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    // 1. Subtle hero sculpture scrub on scroll
    const heroStage = scope.querySelector('.hero-sculpture-stage');
    if (heroStage) {
      gsap.to(heroStage, {
        y: 44,
        scale: 0.94,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.9,
        },
      });
    }

    // 2. Editorial section headings
    gsap.utils.toArray<HTMLElement>('.section-heading', scope).forEach((heading) => {
      if (heading.children.length === 0) return;
      gsap.fromTo(
        heading.children,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: DEFAULT_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: heading,
            start: 'top 86%',
            once: true,
          },
        },
      );
    });

    // 3. About editorial narrative & education ledger
    const aboutCopy = scope.querySelectorAll('#about .about-copy-column > *');
    if (aboutCopy.length > 0) staggerReveal(aboutCopy, '#about .about-top-grid', 0.08);

    const ledgerRows = scope.querySelectorAll('#about .about-ledger-row');
    if (ledgerRows.length > 0) staggerReveal(ledgerRows, '#about .about-education-ledger', 0.07);

    // 4. Skills orbital constellation reveal
    const orbitStage = scope.querySelector('#skills .orbit-stage');
    if (orbitStage) {
      gsap.fromTo(
        orbitStage,
        { opacity: 0, scale: 0.97 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: DEFAULT_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: orbitStage,
            start: 'top 84%',
            once: true,
          },
        },
      );
    }

    // 5. Staircase 3D platforms staggered ascending entrance
    const stairSlots = scope.querySelectorAll('#projects .staircase-slot');
    if (stairSlots.length > 0) {
      gsap.fromTo(
        stairSlots,
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: DEFAULT_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#projects .staircase-scene',
            start: 'top 82%',
            once: true,
          },
        },
      );
    }

    // 6. Experience timeline spine scrub + entries
    const spineFill = scope.querySelector('#experience .timeline-spine-fill');
    if (spineFill) {
      gsap.fromTo(
        spineFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#experience .timeline-track',
            start: 'top 76%',
            end: 'bottom 68%',
            scrub: 0.6,
          },
        },
      );
    }

    const timelineEntries = scope.querySelectorAll('#experience .timeline-entry');
    if (timelineEntries.length > 0) {
      staggerReveal(timelineEntries, '#experience .timeline-track', 0.12);
    }

    // 7. Achievements gallery rows
    const achRows = scope.querySelectorAll('#achievements .achievement-row');
    if (achRows.length > 0) staggerReveal(achRows, '#achievements .achievement-rows', 0.09);

    // 8. Certifications visual gallery
    const certRows = scope.querySelectorAll('#certifications .cert-row');
    if (certRows.length > 0) staggerReveal(certRows, '#certifications .cert-gallery', 0.09);

    // 9. Cinematic contact closing reveal
    const contactHeadline = scope.querySelector('#contact .contact-headline');
    if (contactHeadline) {
      gsap.fromTo(
        contactHeadline,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: DEFAULT_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: contactHeadline,
            start: 'top 86%',
            once: true,
          },
        },
      );
    }

    const contactLower = scope.querySelectorAll('#contact .contact-lower-grid > *');
    if (contactLower.length > 0) staggerReveal(contactLower, '#contact .contact-lower-grid', 0.12);
  }, scope);

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  return () => {
    ctx.revert();
  };
}
