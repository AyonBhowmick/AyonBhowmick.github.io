'use client';

// Motion (Framer Motion) setup and small helpers used across the page.
// LazyMotion loads only the animation features we use, and MotionConfig
// turns movement off for visitors who ask their system for reduced motion.
import { LazyMotion, MotionConfig, domMax, m, useReducedMotion, type Variants } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** Fades and lifts its content when it scrolls into view (once). */
export function Reveal({ children, className, delay = 0, y = 26 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.7, ease: EASE, delay }}>
      {children}
    </m.div>
  );
}

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** A list whose items appear one after another when it scrolls into view. */
export function StaggerList({ children, className, as = 'ul' }: { children: ReactNode; className?: string; as?: 'ul' | 'ol' | 'dl' | 'div' }) {
  const Tag = as === 'ol' ? m.ol : as === 'dl' ? m.dl : as === 'div' ? m.div : m.ul;
  return (
    <Tag className={className} variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -8% 0px' }}>
      {children}
    </Tag>
  );
}

/** One item of a StaggerList; lifts a little on hover when `hover` is set. */
export function StaggerItem({ children, className, as = 'li', hover = false }: { children: ReactNode; className?: string; as?: 'li' | 'div'; hover?: boolean }) {
  const Tag = as === 'div' ? m.div : m.li;
  return (
    <Tag className={className} variants={staggerChild} whileHover={hover ? { y: -6 } : undefined}>
      {children}
    </Tag>
  );
}

/** Plays once on page load: fades and lifts (or scales, for the photo) after `delay` seconds. */
export function Entrance({ children, className, delay = 0, scale = false, style }: { children: ReactNode; className?: string; delay?: number; scale?: boolean; style?: CSSProperties }) {
  return (
    <m.div className={className} style={style}
           initial={scale ? { opacity: 0, scale: 0.82 } : { opacity: 0, y: 28 }}
           animate={scale ? { opacity: 1, scale: 1 } : { opacity: 1, y: 0 }}
           transition={scale ? { type: 'spring', stiffness: 120, damping: 16, delay } : { duration: 0.8, ease: EASE, delay }}>
      {children}
    </m.div>
  );
}

/** Hero photo entrance: spins in from small, overshoots a little and lands (plays once). */
export function SpinIn({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div className={className}
           initial={{ opacity: 0, rotate: -140, scale: 0.3 }}
           animate={{ opacity: 1, rotate: 0, scale: 1 }}
           transition={{ type: 'spring', stiffness: 120, damping: 11, mass: 0.9, delay: 0.1 }}>
      {children}
    </m.div>
  );
}

/** Fades an element in after `delay` seconds (plays once). Keeps the element's own classes. */
export function FadeIn({ children, className, delay = 0 }: { children?: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div className={className} aria-hidden="true"
           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, ease: EASE, delay }}>
      {children}
    </m.div>
  );
}

/** Hero photo entrance: bounces in from nothing (plays once). */
export function PopIn({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div className={className}
           initial={{ opacity: 0, scale: 0 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ type: 'spring', stiffness: 260, damping: 13, delay: 0.1 }}>
      {children}
    </m.div>
  );
}

/** A skill chip that shoots out from the centre of its orbit to its place (plays once). */
export function BurstChip({ children, left, top, delay = 0 }: { children: ReactNode; left: string; top: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <m.span className="orbit-chip"
            initial={reduced ? false : { left: '50%', top: '50%', opacity: 0 }}
            animate={{ left, top, opacity: 1 }}
            style={{ left, top }}
            transition={{ type: 'spring', stiffness: 170, damping: 15, delay }}>
      {children}
    </m.span>
  );
}
