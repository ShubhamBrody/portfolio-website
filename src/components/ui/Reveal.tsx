'use client';

import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from 'framer-motion';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'blur' | 'flip' | 'fade';

const VARIANTS: Record<RevealVariant, Variants> = {
  up: { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -52 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 52 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } },
  blur: {
    hidden: { opacity: 0, y: 18, filter: 'blur(10px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)' },
  },
  flip: { hidden: { opacity: 0, rotateX: -70 }, show: { opacity: 1, rotateX: 0 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
};

type RevealProps = {
  delay?: number;
  variant?: RevealVariant;
  duration?: number;
} & HTMLMotionProps<'div'>;

/** Animates children into view with a selectable motion style. */
export function Reveal({
  children,
  delay = 0,
  variant = 'up',
  duration = 0.6,
  style,
  ...rest
}: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : 'hidden'}
      whileInView={reduce ? undefined : 'show'}
      animate={reduce ? 'show' : undefined}
      viewport={reduce ? undefined : { once: false, margin: '-80px' }}
      variants={VARIANTS[variant]}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      style={variant === 'flip' ? { transformPerspective: 900, ...style } : style}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
