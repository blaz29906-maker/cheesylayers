'use client';

import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { useCart } from '@/context/CartContext';
import s from './AddToCartButton.module.css';

const sparkColors = ['#f5a623', '#d8392b', '#ffd166', '#74c69d', '#f78da7'];

/**
 * Magical morphing add-to-cart button.
 * - Idle  : "+" plus icon
 * - Added : animated tick that stays until the user clicks again to uncart.
 * Uses the provided size, or falls back to the smallest size of the item.
 */
export default function AddToCartButton({ item, size, label = 'Add to cart' }) {
  const { items, addItem, removeItem } = useCart();

  const defaultSize = useMemo(() => {
    if (size) return size;
    if (!item?.sizes?.length) return { label: 'Std', price: 0 };
    return [...item.sizes].sort((a, b) => (a.price ?? 0) - (b.price ?? 0))[0];
  }, [item, size]);

  const cartId = `${item.id}-${defaultSize.label}`;
  const inCart = items.some((i) => i.cartId === cartId);

  const handleClick = () => {
    if (inCart) {
      removeItem(cartId);
    } else {
      addItem(item, defaultSize, 1);
    }
  };

  return (
    <motion.button
      type="button"
      className={`${s.btn} ${inCart ? s.btnActive : ''}`}
      onClick={handleClick}
      aria-pressed={inCart}
      aria-label={inCart ? 'Remove from cart' : label}
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {inCart ? (
          <motion.span
            key="check"
            className={s.iconWrap}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 90 }}
            transition={{ type: 'spring', stiffness: 380, damping: 18 }}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <motion.path
                d="M5 12.5l4.5 4.5L19 7.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </motion.span>
        ) : (
          <motion.span
            key="plus"
            className={s.iconWrap}
            initial={{ scale: 0, rotate: 90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: -90 }}
            transition={{ type: 'spring', stiffness: 380, damping: 18 }}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
              <path d="M5 8h14" />
              <path d="M5 12h14" />
              <path d="M5 16h10" />
              <circle cx="9" cy="20" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="17" cy="20" r="1.4" fill="currentColor" stroke="none" />
              <path d="M3 4h2l1 4" />
            </svg>
          </motion.span>
        )}
      </AnimatePresence>

      {/* Magical sparkle burst on add */}
      <AnimatePresence>
        {inCart && (
          <span className={s.sparkleField} aria-hidden="true">
            {sparkColors.map((color, i) => {
              const angle = (i / sparkColors.length) * Math.PI * 2;
              const distance = 26 + (i % 2) * 6;
              return (
                <motion.span
                  key={`spark-${i}`}
                  className={s.spark}
                  style={{ background: color }}
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                  animate={{
                    opacity: 0,
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance,
                    scale: 0,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              );
            })}
            <motion.span
              className={s.ring}
              initial={{ opacity: 0.55, scale: 0.4 }}
              animate={{ opacity: 0, scale: 2.2 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
