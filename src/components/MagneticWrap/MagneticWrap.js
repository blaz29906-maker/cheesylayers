'use client';

import { useRef, useCallback } from 'react';
import { motion, useSpring } from 'framer-motion';

import useDeviceCapabilities from '@/hooks/useDeviceCapabilities';

const springConfig = { stiffness: 180, damping: 16, mass: 0.6 };

export default function MagneticWrap({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null);
  const rectRef = useRef(null);
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);
  const { isTouch, prefersReducedMotion } = useDeviceCapabilities();
  const enabled = !isTouch && !prefersReducedMotion;

  const handleMouseEnter = useCallback(() => {
    if (!enabled || !ref.current) return;
    rectRef.current = ref.current.getBoundingClientRect();
  }, [enabled]);

  const handleMouseMove = useCallback(
    (e) => {
      if (!enabled) return;
      const rect = rectRef.current;
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((e.clientX - cx) * strength);
      y.set((e.clientY - cy) * strength);
    },
    [enabled, strength, x, y],
  );

  const handleMouseLeave = useCallback(() => {
    if (!enabled) return;
    x.set(0);
    y.set(0);
  }, [enabled, x, y]);

  if (!enabled) {
    return <span className={className} style={{ display: 'inline-block' }}>{children}</span>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y, display: 'inline-block' }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}
