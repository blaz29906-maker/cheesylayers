'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import s from './AwwwardsMenuCarousel.module.css';

/* ─── Marquee text repeated enough to fill any viewport ─── */
const MARQUEE_TEXT = 'CHEESY • CRUNCHY • CRAVINGS • DELICIOUS • ';
const MARQUEE_REPEAT = 6;

/* ─── Featured card data (images from /public) ─── */
const CARDS = [
  {
    id: 'aww-1',
    name: 'Crown Crust',
    category: 'Signature Flavor',
    description: 'Our premium stuffed crust, crowned with loaded toppings and molten mozzarella.',
    price: 1400,
    priceLabel: 'from Rs 1,400',
    badge: '👑 #1 Seller',
    badgeType: 'gold',
    image: '/Crown%20Crust%20Combo.png',
    sizes: [{ label: 'M', price: 1400 }, { label: 'L', price: 1800 }, { label: 'XL', price: 2300 }],
  },
  {
    id: 'aww-2',
    name: 'Supreme Pizza',
    category: 'Signature Flavor',
    description: 'Four legendary flavors fused into one massive pizza. The crowd-stopper.',
    price: 2500,
    priceLabel: 'Rs 2,500',
    badge: '⭐ Must Try',
    badgeType: 'orange',
    image: '/Supreme%20Pizza%20Combo.png',
    sizes: [{ label: 'One Size', price: 2500 }],
  },
  {
    id: 'aww-3',
    name: 'Cheesy Roll Snack',
    category: 'Appetizer',
    description: 'Crunchy rolls packed with layers of molten cheese — impossible to stop at one.',
    price: 500,
    priceLabel: 'Rs 500',
    badge: '🔥 Fan Fav',
    badgeType: 'red',
    image: '/Cheesy%20Roll%20Snack.png',
    sizes: [{ label: 'Standard', price: 500 }],
  },
  {
    id: 'aww-4',
    name: 'Zinger Crunch Combo',
    category: 'Burger',
    description: 'Crispy zinger fillet with fries and a chilled drink — the ultimate combo.',
    price: 650,
    priceLabel: 'Rs 650',
    badge: '🍔 Top Pick',
    badgeType: 'green',
    image: '/Zinger%20Crunch%20Combo.png',
    sizes: [{ label: 'Standard', price: 650 }],
  },
  {
    id: 'aww-5',
    name: 'Loaded Fries Box',
    category: 'Appetizer',
    description: 'Golden fries buried under shredded chicken and cascading cheese sauce.',
    price: 500,
    priceLabel: 'Rs 500',
    badge: '🍟 Crowd Fav',
    badgeType: 'orange',
    image: '/Loaded%20Fries%20Box.png',
    sizes: [{ label: 'Standard', price: 500 }],
  },
];

/* ─── Individual Card ─── */
function AwwwardsCard({ card, index }) {
  const [selectedSize, setSelectedSize] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const currentSize = card.sizes[selectedSize];
  const hasMultiple = card.sizes.length > 1;

  const handleAdd = () => {
    addItem(
      { id: card.id, name: card.name, category: card.category, image: card.image },
      currentSize,
      1,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1300);
  };

  return (
    <motion.div
      className={s.card}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -12, boxShadow: '0 40px 80px rgba(35,18,12,0.22), 0 0 0 1px rgba(244,166,33,0.18)' }}
    >
      {/* ── Glowing number watermark ── */}
      <span className={s.cardNum} aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* ── Badge ── */}
      <span className={`${s.badge} ${s[`badge--${card.badgeType}`]}`}>{card.badge}</span>

      {/* ── Image stage ── */}
      <div className={s.imageStage}>
        <motion.div
          className={s.imageWrap}
          whileHover={{ scale: 1.12, rotate: 3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={card.image}
            alt={card.name}
            className={s.image}
            draggable={false}
          />
        </motion.div>
      </div>

      {/* ── Content ── */}
      <div className={s.body}>
        <span className={s.category}>{card.category}</span>
        <h3 className={s.name}>{card.name}</h3>
        <p className={s.desc}>{card.description}</p>

        {/* Size pills */}
        {hasMultiple && (
          <div className={s.sizes}>
            {card.sizes.map((sz, i) => (
              <button
                key={`${sz.label}-${i}`}
                type="button"
                className={`${s.sizeBtn} ${selectedSize === i ? s.sizeBtnActive : ''}`}
                onClick={() => setSelectedSize(i)}
              >
                {sz.label}
              </button>
            ))}
          </div>
        )}

        {/* Footer: price + add btn */}
        <div className={s.footer}>
          <div className={s.priceBlock}>
            <span className={s.priceEyebrow}>Price</span>
            <span className={s.price}>
              Rs {currentSize?.price?.toLocaleString() ?? '—'}
            </span>
          </div>

          <motion.button
            type="button"
            className={`${s.addBtn} ${added ? s.addBtnDone : ''}`}
            onClick={handleAdd}
            whileTap={{ scale: 0.93 }}
            aria-label={`Add ${card.name} to cart`}
          >
            {added ? (
              <>
                <CheckIcon /> Added
              </>
            ) : (
              <>
                <PlusIcon /> Add to Cart
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Tiny inline icons ─── */
function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/* ─── Main Section ─── */
export default function AwwwardsMenuCarousel() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  /* Subtle parallax on the marquee text only */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const marqueeY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      ref={sectionRef}
      className={s.section}
      id="awwwards-menu"
      aria-label="Popular Dishes"
    >
      {/* ── Section header ── */}
      <div className={s.header}>
        <motion.span
          className={s.eyebrow}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Popular Dishes
        </motion.span>
        <motion.h2
          className={s.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          Menu — the crowd picks.
        </motion.h2>
        <motion.p
          className={s.subtitle}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.16 }}
        >
          Drag or swipe through the highlights. Every card is one tap away from your cart.
        </motion.p>
      </div>

      {/* ── Outer wrapper: relative + overflow-x hidden boundary ── */}
      <div className={s.outerWrap}>

        {/* Z-0: Infinite marquee background — ABSOLUTELY positioned inside outerWrap */}
        <div className={s.marqueeBg} aria-hidden="true">
          <motion.div className={s.marqueeTrack} style={{ y: marqueeY }}>
            {/* Two rows for richness */}
            {[0, 1].map((row) => (
              <div key={row} className={`${s.marqueeRow} ${row === 1 ? s.marqueeRowReverse : ''}`}>
                <div className={s.marqueeInner}>
                  {Array.from({ length: MARQUEE_REPEAT }, (_, i) => (
                    <span key={i} className={s.marqueeWord}>
                      {MARQUEE_TEXT}
                    </span>
                  ))}
                  {/* Duplicate for seamless loop */}
                  {Array.from({ length: MARQUEE_REPEAT }, (_, i) => (
                    <span key={`dup-${i}`} className={s.marqueeWord}>
                      {MARQUEE_TEXT}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Z-10: Horizontal snap card slider */}
        <div
          ref={trackRef}
          className={s.track}
          role="list"
        >
          {CARDS.map((card, i) => (
            <div key={card.id} className={s.slide} role="listitem">
              <AwwwardsCard card={card} index={i} />
            </div>
          ))}
        </div>

        {/* Fade edge masks for premium feel */}
        <div className={s.fadeLeft} aria-hidden="true" />
        <div className={s.fadeRight} aria-hidden="true" />
      </div>

      {/* Drag hint */}
      <motion.p
        className={s.hint}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.5 }}
        aria-hidden="true"
      >
        ← Drag to explore →
      </motion.p>
    </section>
  );
}
