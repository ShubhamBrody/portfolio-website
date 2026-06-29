'use client';

import { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  /** The display string, e.g. "12K+", "40/min", "975+", "70%". */
  value: string;
  /** Animation length in ms. */
  duration?: number;
  className?: string;
}

/**
 * Dramatic ease-out: velocity is high early and decays exponentially, so the
 * value races toward the target and then "creeps" the final stretch — the
 * slow-down barely registers at first but becomes pronounced very near the end.
 */
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

function parseValue(value: string) {
  // optional non-digit prefix, the number (with commas/decimal), the rest as suffix
  const match = value.match(/^(\D*?)(\d[\d,]*\.?\d*)(.*)$/s);
  if (!match) return { prefix: '', target: NaN, suffix: value, decimals: 0 };
  const prefix = match[1];
  const raw = match[2].replace(/,/g, '');
  const suffix = match[3];
  const target = parseFloat(raw);
  const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
  return { prefix, target, suffix, decimals };
}

const format = (n: number, decimals: number) =>
  decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();

/**
 * Animates a numeric stat from 0 to its target when it scrolls into view.
 * Re-runs each time it re-enters the viewport (reversible, matching the rest of
 * the page). Non-numeric or tiny values render unchanged.
 */
export function CountUp({ value, duration = 1800, className }: CountUpProps) {
  const { prefix, target, suffix, decimals } = parseValue(value);
  const animatable = Number.isFinite(target) && target >= 2;
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(animatable ? `${prefix}0${suffix}` : value);

  useEffect(() => {
    if (!animatable) {
      setDisplay(value);
      return;
    }
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(`${prefix}${format(target, decimals)}${suffix}`);
      return;
    }

    let raf = 0;
    let active = false;

    const animate = () => {
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        setDisplay(`${prefix}${format(target * easeOutExpo(t), decimals)}${suffix}`);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!active) {
            active = true;
            animate();
          }
        } else {
          active = false;
          cancelAnimationFrame(raf);
          setDisplay(`${prefix}0${suffix}`);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration, prefix, suffix, target, decimals, animatable]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
