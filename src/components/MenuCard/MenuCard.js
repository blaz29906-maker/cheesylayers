'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

import { useCart } from '@/context/CartContext';
import s from './MenuCard.module.css';

export default function MenuCard({
  item,
  index = 0,
  large = false,
  compact = false,
  featured = false,
}) {
  const [selectedSize, setSelectedSize] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const currentSize = item.sizes[selectedSize];
  const priceDisplay = currentSize?.price ? `Rs ${currentSize.price.toLocaleString()}` : 'TBD';
  const hasMultipleSizes = item.sizes.length > 1;
  const isUnavailable = !currentSize?.price;
  const placeholderLabel = item.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
  const visibleSizes = hasMultipleSizes
    ? item.sizes
    : [
        {
          ...item.sizes[0],
          label: item.sizes[0]?.label || 'Standard',
        },
      ];

  const handleAdd = () => {
    if (!currentSize?.price) {
      return;
    }

    addItem(item, currentSize, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  const badgeText = item.tags?.includes('bestseller')
    ? 'Bestseller'
    : item.tags?.includes('new')
      ? 'New'
      : item.tags?.includes('popular')
        ? 'Popular'
        : null;

  const badgeClass = item.tags?.includes('new')
    ? s.badgeGreen
    : item.tags?.includes('bestseller')
      ? s.badgeGold
      : s.badgeOrange;

  return (
    <motion.div
      className={`${s.card} ${large ? s.cardLarge : ''} ${compact ? s.cardCompact : ''} ${featured ? s.cardFeatured : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -10 }}
    >
      <div className={s.imageWrap}>
        {badgeText && <span className={`${s.badge} ${badgeClass}`}>{badgeText}</span>}
        {item.image ? (
          // Menu images are optional and may come from mixed local/runtime sources.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.image} alt={item.name} className={s.image} />
        ) : (
          <div className={`img-placeholder ${s.placeholder}`}>
            <span className={s.placeholderMark}>{placeholderLabel}</span>
            <span className={s.placeholderText}>{item.category}</span>
          </div>
        )}
      </div>

      <div className={s.body}>
        <span className={s.category}>{item.category}</span>
        <h3 className={s.name}>{item.name}</h3>
        <p className={s.desc}>{item.description}</p>

        <div className={s.sizes}>
          {visibleSizes.map((sz, sizeIndex) => (
            <button
              key={`${sz.label || 'size'}-${sizeIndex}`}
              type="button"
              className={`${s.sizeBtn} ${selectedSize === sizeIndex ? s.sizeBtnActive : ''} ${!hasMultipleSizes ? s.sizeBtnSingle : ''}`}
              onClick={() => hasMultipleSizes && setSelectedSize(sizeIndex)}
              disabled={!hasMultipleSizes}
              aria-pressed={selectedSize === sizeIndex}
            >
              {sz.label}
            </button>
          ))}
        </div>

        <div className={s.footer}>
          <div className={s.priceBlock}>
            <span className={s.priceLabel}>Price</span>
            <span className={s.price}>{priceDisplay}</span>
          </div>
          <motion.button
            className={`${s.addBtn} ${added ? s.addBtnAdded : ''} ${isUnavailable ? s.addBtnDisabled : ''}`}
            type="button"
            onClick={handleAdd}
            disabled={isUnavailable}
            whileTap={{ scale: 0.95 }}
            aria-label={`Add ${item.name} to cart`}
          >
            {isUnavailable ? 'Ask' : added ? 'Added' : 'Add'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
