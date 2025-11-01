'use client';

import { motion } from 'framer-motion';
import { useId, memo } from 'react';

const colors = [
  'hsl(var(--primary))',
  'hsl(var(--accent))',
  '#FFC700', // Gold
  '#4CAF50', // Green
  '#2196F3', // Blue
];

const ConfettiPiece = memo(({ idPrefix }: { idPrefix: string }) => {
  const x = (Math.random() - 0.5) * 600;
  const y = (Math.random() - 0.5) * 600;
  const rotate = Math.random() * 360 * 3;
  const scale = 0.5 + Math.random() * 0.5;
  const duration = 2 + Math.random() * 2;
  const delay = Math.random() * 1;
  const color = colors[Math.floor(Math.random() * colors.length)];

  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 top-1/2 h-2.5 w-2.5"
      style={{
        backgroundColor: color,
        opacity: 0,
      }}
      animate={{
        x,
        y,
        rotate,
        scale,
        opacity: [0, 1, 0],
      }}
      transition={{
        duration,
        ease: 'easeOut',
        delay,
      }}
    />
  );
});
ConfettiPiece.displayName = 'ConfettiPiece';

export const ConfettiCanon = ({ count = 50 }: { count?: number }) => {
  const id = useId();
  return (
    <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <ConfettiPiece key={`${id}-${i}`} idPrefix={`${id}-${i}`} />
      ))}
    </div>
  );
};
