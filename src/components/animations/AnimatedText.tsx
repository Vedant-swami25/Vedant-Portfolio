import { motion } from 'framer-motion';
import { MOTION_EASE } from '@/lib/animations';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delayOffset?: number;
}

export function AnimatedText({ text, className, delayOffset = 0 }: AnimatedTextProps) {
  const words = text.split(' ');

  return (
    <span className={cn('inline-flex flex-wrap gap-x-[0.26em]', className)}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.72,
              delay: delayOffset + index * 0.08,
              ease: MOTION_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
