'use client';

import { useEffect, useState } from 'react';

/**
 * Returns flags about the current device so heavy desktop-only effects
 * (mouse tracking, parallax, infinite animations) can opt out cleanly.
 *
 *   - isTouch   : true on phones / tablets (no fine pointer)
 *   - isMobile  : true under 768px viewport
 *   - prefersReducedMotion : OS-level "reduce motion" toggle
 *
 * Single matchMedia listener per flag, no per-frame work.
 */
export default function useDeviceCapabilities() {
  const [flags, setFlags] = useState({
    isTouch: false,
    isMobile: false,
    prefersReducedMotion: false,
  });

  useEffect(() => {
    const touchQuery = window.matchMedia('(hover: none), (pointer: coarse)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () =>
      setFlags({
        isTouch: touchQuery.matches,
        isMobile: mobileQuery.matches,
        prefersReducedMotion: reducedQuery.matches,
      });

    update();
    touchQuery.addEventListener('change', update);
    mobileQuery.addEventListener('change', update);
    reducedQuery.addEventListener('change', update);
    return () => {
      touchQuery.removeEventListener('change', update);
      mobileQuery.removeEventListener('change', update);
      reducedQuery.removeEventListener('change', update);
    };
  }, []);

  return flags;
}
