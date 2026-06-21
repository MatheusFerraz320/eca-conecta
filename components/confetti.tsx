'use client';

import { useEffect, useState } from 'react';

const COLORS = ['#3b82f6', '#f59e0b', '#059669', '#7c3aed', '#e11d48', '#06b6d4'];
const PIECES = 30;

function randomBetween(a: number, b: number) {
  return Math.random() * (b - a) + a;
}

export function Confetti({ active }: { active: boolean }) {
  const [particles, setParticles] = useState<
    Array<{ x: number; delay: number; color: string; size: number; rotation: number }>
  >([]);

  useEffect(() => {
    if (!active) return;
    const p = Array.from({ length: PIECES }, () => ({
      x: randomBetween(0, 100),
      delay: randomBetween(0, 0.8),
      color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
      size: randomBetween(6, 12),
      rotation: randomBetween(0, 360),
    }));
    setParticles(p);
    const timer = setTimeout(() => setParticles([]), 2500);
    return () => clearTimeout(timer);
  }, [active]);

  if (particles.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {particles.map((p, i) => (
        <div
          key={i}
          className="animate-confetti absolute"
          style={{
            left: `${p.x}%`,
            top: '-10px',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}
