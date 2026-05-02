'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Caveat_Brush, DM_Serif_Display } from 'next/font/google';
import { motion } from 'framer-motion';

import { useCart } from '@/context/CartContext';
import s from './MenuShowcaseCard.module.css';

const caveatBrush = Caveat_Brush({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const CARD_THEMES = {
  soft: {
    bg: '#FFF8EF',
    bgEnd: '#F5E8D8',
    ink: '#2F1B12',
    copy: 'rgba(67, 42, 31, 0.76)',
    line: 'rgba(106, 69, 46, 0.14)',
    slot: 'rgba(255, 255, 255, 0.46)',
    slotLine: 'rgba(106, 69, 46, 0.14)',
    button: 'linear-gradient(180deg, #FFF0CA 0%, #F3BE51 38%, #F4A621 76%, #CC6E0E 100%)',
    buttonInk: '#26170F',
    tilt: '0deg',
  },
  accent: {
    bg: '#F5BC52',
    bgEnd: '#E28B1A',
    ink: '#2E1B12',
    copy: 'rgba(66, 41, 28, 0.84)',
    line: 'rgba(102, 61, 28, 0.18)',
    slot: 'rgba(255, 246, 224, 0.22)',
    slotLine: 'rgba(86, 53, 26, 0.24)',
    button: 'linear-gradient(180deg, rgba(255,255,255,0.88) 0%, #FFF5E4 100%)',
    buttonInk: '#2A180F',
    tilt: '0deg',
  },
  cream: {
    bg: '#FFF9F1',
    bgEnd: '#F7EBDD',
    ink: '#2F1B12',
    copy: 'rgba(67, 42, 31, 0.75)',
    line: 'rgba(106, 69, 46, 0.12)',
    slot: 'rgba(255, 255, 255, 0.62)',
    slotLine: 'rgba(106, 69, 46, 0.12)',
    button: 'linear-gradient(180deg, #FFF0CA 0%, #F3BE51 38%, #F4A621 76%, #CC6E0E 100%)',
    buttonInk: '#26170F',
    tilt: '0deg',
  },
};

export default function MenuShowcaseCard({ combo, index = 0 }) {
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const theme = CARD_THEMES[combo.accentStyle] ?? CARD_THEMES.soft;
  const description = combo.description.replace(/\.$/, '');
  const cartItem = {
    id: combo.id,
    name: combo.title,
    category: 'Featured Combo',
    image: combo.placeholderImage,
  };

  const handleAdd = () => {
    addItem(cartItem, { label: 'Combo', price: combo.displayPrice }, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.article
      className={s.card}
      style={{
        '--card-bg': theme.bg,
        '--card-bg-end': theme.bgEnd,
        '--card-ink': theme.ink,
        '--card-copy': theme.copy,
        '--card-line': theme.line,
        '--card-slot': theme.slot,
        '--card-slot-line': theme.slotLine,
        '--card-button': theme.button,
        '--card-button-ink': theme.buttonInk,
        '--image-tilt': theme.tilt,
      }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
    >
      <div className={s.surface}>
        <div className={s.priceBubble}>
          <span className={s.priceBubbleLabel}>Price</span>
          <strong className={s.priceBubbleValue}>Rs {combo.displayPrice.toLocaleString()}/-</strong>
        </div>

        <div className={s.crumbs} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className={s.imageStage} aria-hidden="true">
          <span className={s.imageShadow} />
          <div className={s.imageSlot}>
            {combo.image ? (
              <Image 
                src={combo.image} 
                alt={combo.title} 
                fill
                sizes="170px"
                className={s.comboImage}
                style={{
                  '--img-scale': combo.imageStyle?.scale ?? 1.08,
                  '--img-x': `${combo.imageStyle?.x ?? 0}px`,
                  '--img-y': `${combo.imageStyle?.y ?? -8}px`,
                }}
              />
            ) : (
              <div className={s.imageSlotInner}></div>
            )}
          </div>
        </div>

        <div className={s.body}>
          <div className={s.headerGroup}>
            <span className={`${s.kicker} ${caveatBrush.className}`}>{combo.label}</span>
            <h3 className={`${s.name} ${dmSerif.className}`}>
              {combo.title}
            </h3>
            <p className={s.desc}>{description}</p>
          </div>

          <ul className={s.itemsList} aria-label={`${combo.title} includes`}>
            {combo.includedItems.slice(0, 3).map((includedItem) => (
              <li key={includedItem} className={s.itemsListItem}>
                {includedItem}
              </li>
            ))}
          </ul>

          <div className={s.metaRow}>
            <span>{combo.supportLine}</span>
          </div>

          <motion.button
            type="button"
            className={`${s.premiumAddBtn} ${added ? s.addBtnAdded : ''}`}
            onClick={handleAdd}
            whileTap={{ scale: 0.985 }}
            aria-label={`Add ${combo.title} to cart`}
          >
            {!added && (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1"/>
                <circle cx="19" cy="21" r="1"/>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
              </svg>
            )}
            {added ? 'Added To Cart' : combo.ctaLabel}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
