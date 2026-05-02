'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import s from './CraftoMenuCarousel.module.css';

const MARQUEE_TEXT = "CHEF'S SPECIALS • LIMITED TIME • ";
const MARQUEE_REPEAT = 6;

const SPECIALS_CARDS = [
  {
    id: 'chef-1',
    name: 'Truffle Mushroom Crown',
    category: "Chef's Special",
    description:
      'Wild mushroom medley kissed with black truffle oil, draped over our signature crown crust with fontina and gruyère.',
    badge: '🍄 Chef Pick',
    badgeType: 'gold',
    image: '/Truffle%20Mushroom%20Crown.png',
    sizes: [
      { label: 'M', price: 2200 },
      { label: 'L', price: 2800 },
      { label: 'XL', price: 3400 },
    ],
  },
  {
    id: 'chef-2',
    name: 'Spicy Lava Smash Burger',
    category: "Chef's Special",
    description:
      'Double-smashed wagyu patties, habanero lava cheese, charred jalapeños, and smoky chipotle aioli on a brioche bun.',
    badge: '🌶️ Heat Level 5',
    badgeType: 'red',
    image: '/Spicy%20Lava%20Smash%20Burger.png',
    sizes: [
      { label: 'Single', price: 1600 },
      { label: 'Double', price: 2200 },
    ],
  },
  {
    id: 'chef-3',
    name: 'Loaded Brisket Fries',
    category: "Chef's Special",
    description:
      '12-hour smoked brisket shredded over truffle-parmesan fries, drizzled with bourbon glaze and micro herbs.',
    badge: '🔥 New Drop',
    badgeType: 'orange',
    image: '/Loaded%20Brisket%20Fries.png',
    sizes: [{ label: 'Box', price: 1400 }],
  },
  {
    id: 'chef-4',
    name: 'Smoked BBQ Wings',
    category: "Chef's Special",
    description:
      'Hickory-smoked jumbo wings glazed with our house bourbon-maple BBQ sauce, finished with toasted sesame.',
    badge: '🏆 Premium',
    badgeType: 'green',
    image: '/Smoked%20BBQ%20Wings.png',
    sizes: [
      { label: '6 Pcs', price: 1200 },
      { label: '12 Pcs', price: 2100 },
    ],
  },
];

function formatPrice(value) {
  return `Rs ${value.toLocaleString()}`;
}

function CraftoCard({ card, index }) {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const resetTimerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { addItem } = useCart();
  const size = card.sizes[sizeIdx];
  const multi = card.sizes.length > 1;

  useEffect(() => () => window.clearTimeout(resetTimerRef.current), []);

  const handleAdd = () => {
    addItem(
      { id: card.id, name: card.name, category: card.category, image: card.image },
      size,
      1,
    );
    setAdded(true);
    window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.article
      className={s.card}
      initial={{ opacity: 0, y: 54 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={s.imageBreakout}>
        <motion.div
          className={s.imageFloat}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.12, rotate: 4, y: -10 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={card.image} alt={card.name} className={s.image} draggable={false} />
        </motion.div>
      </div>

      <span className={`${s.badge} ${s[`badge--${card.badgeType}`]}`}>{card.badge}</span>

      <div className={s.body}>
        <span className={s.cat}>{card.category}</span>
        <h3 className={s.name}>{card.name}</h3>
        <p className={s.desc}>{card.description}</p>

        {multi && (
          <div className={s.sizes}>
            {card.sizes.map((sz, i) => (
              <button
                key={sz.label}
                type="button"
                className={`${s.sizeBtn} ${sizeIdx === i ? s.sizeBtnOn : ''}`}
                onClick={() => setSizeIdx(i)}
                aria-pressed={sizeIdx === i}
              >
                {sz.label}
              </button>
            ))}
          </div>
        )}

        <div className={s.foot}>
          <div className={s.priceWrap}>
            <span className={s.priceLbl}>Price</span>
            <span className={s.price}>{formatPrice(size.price)}</span>
          </div>

          <motion.button
            type="button"
            className={`${s.cartBtn} ${added ? s.cartBtnDone : ''}`}
            onClick={handleAdd}
            whileTap={{ scale: 0.92 }}
            aria-label={`Add ${card.name} to cart`}
          >
            {added ? '✓ Added' : '+ Add to Cart'}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export default function CraftoMenuCarousel() {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const trackRef = useRef(null);
  const [dragLimit, setDragLimit] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const marqueeY = useTransform(scrollYProgress, [0, 1], ['-2%', '2%']);
  const canDrag = dragLimit < 0;

  useEffect(() => {
    const slider = sliderRef.current;
    const track = trackRef.current;

    if (!slider || !track) {
      return undefined;
    }

    const updateDragLimit = () => {
      setDragLimit(-Math.max(track.scrollWidth - slider.clientWidth, 0));
    };

    updateDragLimit();

    const resizeObserver = new ResizeObserver(updateDragLimit);
    resizeObserver.observe(slider);
    resizeObserver.observe(track);
    window.addEventListener('resize', updateDragLimit);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateDragLimit);
    };
  }, []);

  return (
    <section ref={sectionRef} className={s.section} id="crafto-chef-specials" aria-label="Chef's Specials">
      <div className={s.header}>
        <motion.span
          className={s.eyebrow}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Chef&apos;s Specials
        </motion.span>
        <motion.h2
          className={s.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.06 }}
        >
          Limited drops. Bold flavors. No compromises.
        </motion.h2>
        <motion.p
          className={s.subtitle}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
        >
          Drag through the chef&apos;s handpicked creations — premium cuts, rare ingredients, unforgettable taste.
        </motion.p>
      </div>

      <div className={s.marqueeSection} aria-hidden="true">
        <motion.div style={{ y: marqueeY }} className={s.marqueeTrack}>
          <motion.div
            className={s.marqueeInner}
            animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
            transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
          >
            {Array.from({ length: MARQUEE_REPEAT * 2 }, (_, i) => (
              <span key={i} className={s.marqueeWord}>
                {MARQUEE_TEXT}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div ref={sliderRef} className={s.sliderOuter}>
        <motion.div
          ref={trackRef}
          className={s.dragTrack}
          drag={canDrag ? 'x' : false}
          dragConstraints={{ right: 0, left: dragLimit }}
          dragElastic={0.08}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
          whileTap={{ cursor: 'grabbing' }}
          role="list"
        >
          {SPECIALS_CARDS.map((c, i) => (
            <div key={c.id} className={s.slide} role="listitem">
              <CraftoCard card={c} index={i} />
            </div>
          ))}
        </motion.div>

        <div className={s.fadeL} aria-hidden="true" />
        <div className={s.fadeR} aria-hidden="true" />
      </div>

      <motion.p
        className={s.hint}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.5 }}
        aria-hidden="true"
      >
        ← Drag to explore →
      </motion.p>
    </section>
  );
}
