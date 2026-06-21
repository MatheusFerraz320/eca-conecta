'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

interface StatsCounterProps {
  value: number;
  label: string;
  suffix?: string;
  color?: 'blue' | 'amber' | 'emerald' | 'violet' | 'rose';
  icon: React.ReactNode;
}

const colorMap = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-600', bar: 'bg-blue-600' },
  amber: { bg: 'bg-amber-100', text: 'text-amber-600', bar: 'bg-amber-500' },
  emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600', bar: 'bg-emerald-500' },
  violet: { bg: 'bg-violet-100', text: 'text-violet-600', bar: 'bg-violet-600' },
  rose: { bg: 'bg-rose-100', text: 'text-rose-600', bar: 'bg-rose-500' },
};

export function StatsCounter({
  value,
  label,
  suffix = '',
  color = 'blue',
  icon,
}: StatsCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    stiffness: 50,
    damping: 20,
  });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const unsubscribe = springValue.on('change', (v: number) =>
      setDisplay(Math.round(v)),
    );
    motionValue.set(value);
    return unsubscribe;
  }, [isInView, value, motionValue, springValue]);

  const colors = colorMap[color];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center text-center"
    >
      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${colors.bg}`}>
        <div className={colors.text}>{icon}</div>
      </div>
      <div className="mt-4 flex items-baseline gap-0.5">
        <span className={`text-4xl font-bold tracking-tight ${colors.text}`}>
          {display}
        </span>
        {suffix && (
          <span className={`text-xl font-bold ${colors.text}`}>{suffix}</span>
        )}
      </div>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
      <div className="mt-3 h-1 w-16 rounded-full bg-slate-200">
        <motion.div
          className={`h-full rounded-full ${colors.bar}`}
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </div>
    </motion.div>
  );
}
