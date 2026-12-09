import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

interface AnimatedMetricProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  note?: string;
}

export const AnimatedMetric: React.FC<AnimatedMetricProps> = ({
  value,
  suffix = '',
  prefix = '',
  label,
  note,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduceMotion ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const duration = 650;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, shouldReduceMotion]);

  return (
    <div
      ref={ref}
      className="border-t border-white/10 pt-5"
    >
      <div className="t2-display text-[32px] font-semibold tracking-[-0.03em] text-[#F5F5F3] tabular-nums sm:text-[36px]">
        {prefix}
        {display}
        {suffix}
      </div>
      <div className="mt-1.5 text-[13.5px] font-medium text-[#F5F5F3]/90">
        {label}
      </div>
      {note && (
        <div className="mt-1 text-[11.5px] text-[#A2A5AE]">{note}</div>
      )}
    </div>
  );
};
