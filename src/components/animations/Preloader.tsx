import { useEffect, useState } from 'react';
import { personalInfo } from '@/data/personal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [hidden, setHidden] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setTimeout(() => setHidden(true), 520);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      className={cn('preloader', hidden && 'hidden')}
      aria-hidden={hidden}
      role="status"
      aria-label="Loading portfolio"
    >
      <span className="preloader-monogram">{personalInfo.monogram}</span>
      <div className="preloader-track">
        <div className="preloader-bar" />
      </div>
    </div>
  );
}
