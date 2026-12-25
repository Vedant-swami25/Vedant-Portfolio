import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      return;
    }

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    let rafId: number | null = null;
    let pointerX = 0;
    let pointerY = 0;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const paint = () => {
      rafId = null;
      dot.style.left = `${pointerX}px`;
      dot.style.top = `${pointerY}px`;
      ring.style.left = `${pointerX}px`;
      ring.style.top = `${pointerY}px`;
    };

    const handleMove = (event: MouseEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      dot.style.opacity = '1';
      ring.style.opacity = '1';

      const target = event.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, [role="button"]',
      );
      ring.classList.toggle('hovered', Boolean(interactive));

      if (rafId === null) {
        rafId = window.requestAnimationFrame(paint);
      }
    };

    const handleLeave = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        style={{ opacity: 0 }}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        style={{ opacity: 0 }}
        aria-hidden="true"
      />
    </>
  );
}
