import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  hue: string;
}

const GOLD_HUES = ['243, 223, 192', '209, 169, 108', '168, 122, 72'];

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    let paused = document.hidden;
    let resizeTimer = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(46, Math.floor((width * height) / 32000));
    const motes: DustMote[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -Math.random() * 0.12 - 0.03,
      size: Math.random() * 1.35 + 0.45,
      alpha: Math.random() * 0.42 + 0.12,
      hue: GOLD_HUES[idx % GOLD_HUES.length],
    }));

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 150);
    };

    const draw = () => {
      if (paused) return;
      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -8) m.y = height + 8;
        if (m.x < -8) m.x = width + 8;
        if (m.x > width + 8) m.x = -8;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${m.hue}, ${m.alpha})`;
        ctx.fill();
      }

      frameId = window.requestAnimationFrame(draw);
    };

    const handleVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        window.cancelAnimationFrame(frameId);
        frameId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    if (!paused) frameId = window.requestAnimationFrame(draw);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.cancelAnimationFrame(frameId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}
