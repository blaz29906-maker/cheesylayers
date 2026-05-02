'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import s from './CustomCursor.module.css';

const HOVER_SELECTOR =
  'a, button, [role="button"], .magnetic-target, input, textarea, select';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const enabledRef = useRef(false);

  const springConfig = { stiffness: 300, damping: 28, mass: 0.5 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    // Bail on touch devices, coarse pointers, or narrow screens.
    const hoverable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const wideEnough = window.matchMedia('(min-width: 1024px)').matches;
    if (!hoverable || !wideEnough) {
      return undefined;
    }
    enabledRef.current = true;

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);

    // Single delegated handler avoids attaching listeners to every node.
    const onPointerOver = (e) => {
      if (e.target?.closest?.(HOVER_SELECTOR)) setHovering(true);
    };
    const onPointerOut = (e) => {
      if (e.target?.closest?.(HOVER_SELECTOR)) setHovering(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
    };
  }, [cursorX, cursorY, visible]);

  if (typeof window !== 'undefined' && !enabledRef.current && !visible) {
    // Render nothing on touch / mobile to avoid extra DOM nodes.
    // (Visibility toggles on enable via the effect.)
  }

  return (
    <>
      <motion.div
        className={`${s.dot} ${hovering ? s.dotHover : ''}`}
        style={{
          x: cursorX,
          y: cursorY,
          opacity: visible ? 1 : 0,
        }}
        aria-hidden="true"
      />
      <motion.div
        className={`${s.ring} ${hovering ? s.ringHover : ''}`}
        style={{
          x: cursorX,
          y: cursorY,
          opacity: visible ? 1 : 0,
        }}
        aria-hidden="true"
      />
    </>
  );
}
