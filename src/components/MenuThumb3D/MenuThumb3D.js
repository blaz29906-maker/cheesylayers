'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

import useDeviceCapabilities from '@/hooks/useDeviceCapabilities';
import s from './MenuThumb3D.module.css';

/**
 * Subtle 3D-popup thumb wrapper.
 * - Desktop: tilts toward cursor + lifts on hover, gentle idle float.
 * - Touch / reduced-motion: static (saves battery and avoids layout thrash).
 */
export default function MenuThumb3D({ children, className = '' }) {
  const ref = useRef(null);
  const rectRef = useRef(null);
  const { isTouch, prefersReducedMotion } = useDeviceCapabilities();
  const enableTilt = !isTouch && !prefersReducedMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), {
    stiffness: 220,
    damping: 20,
  });

  const handleEnter = () => {
    if (!enableTilt || !ref.current) return;
    rectRef.current = ref.current.getBoundingClientRect();
  };

  const handleMove = (event) => {
    if (!enableTilt) return;
    const rect = rectRef.current;
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleLeave = () => {
    if (!enableTilt) return;
    x.set(0);
    y.set(0);
  };

  if (!enableTilt) {
    return <div className={`${s.tilt} ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={`${s.tilt} ${className}`}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={{ y: -5, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <motion.div
        className={s.float}
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transform: 'translateZ(20px)' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
