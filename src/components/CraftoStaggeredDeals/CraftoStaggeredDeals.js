'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { DEALS_DATA } from '@/data/menu';
import { SITE_INFO } from '@/data/site';
import s from './CraftoStaggeredDeals.module.css';

const DEAL_DECORATIONS = {
  'deal-1': '/menu-assets/deal-decor-deal-1.png',
  'deal-2': '/menu-assets/deal-decor-deal-2.png',
  'deal-3': '/menu-assets/deal-decor-deal-3.png',
  'deal-4': '/menu-assets/deal-decor-deal-4.png',
  'deal-5': '/menu-assets/deal-decor-deal-5.png',
};

function formatCurrency(v) {
  return `Rs ${v.toLocaleString()}`;
}

export default function CraftoStaggeredDeals() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const activeDeal = DEALS_DATA[activeIndex] ?? DEALS_DATA[0];
  const activeDecor = DEAL_DECORATIONS[activeDeal.id] ?? DEAL_DECORATIONS['deal-1'];
  const comparePrice = activeDeal.price + (activeDeal.price >= 2000 ? 1000 : 300);
  const saving = comparePrice - activeDeal.price;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % DEALS_DATA.length);
      setAdded(false);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  const selectDeal = (index) => {
    setActiveIndex(index);
    setAdded(false);
  };

  const handleAdd = () => {
    addItem(
      {
        id: activeDeal.id,
        name: activeDeal.name,
        category: 'Deal',
        image: activeDeal.image,
        sizes: [{ label: 'Deal', price: activeDeal.price }],
        tags: [],
      },
      { label: 'Deal', price: activeDeal.price },
      1,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <section
      ref={sectionRef}
      className={s.section}
      id="crafto-deals"
      aria-label="Loaded Combos"
    >
      <div className={s.shell}>
        <motion.div
          className={s.showcase}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={s.copyPanel}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDeal.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.32 }}
              >
                <p className={s.overline}>Limited Time Deal</p>
                <h2 className={s.heading}>Cheesy</h2>
                <h3 className={s.dealName}>{activeDeal.name}</h3>
                <div className={s.priceRow}>
                  <span className={s.currency}>PKR</span>
                  <strong>{activeDeal.price}</strong>
                  <span className={s.compare}>{formatCurrency(comparePrice)}</span>
                  <span className={s.savePill}>Save {saving} PKR</span>
                </div>
                <p className={s.dealDesc}>{activeDeal.description}</p>
              </motion.div>
            </AnimatePresence>

            <div className={s.actions}>
              <motion.button
                type="button"
                className={`${s.addBtn} ${added ? s.addBtnDone : ''}`}
                onClick={handleAdd}
                whileTap={{ scale: 0.94 }}
              >
                {added ? 'Added' : 'Add Deal'}
              </motion.button>
              <a href={SITE_INFO.phoneHref} className={s.callBtn}>
                WhatsApp Order
              </a>
            </div>

            <div className={s.items}>
              {activeDeal.items.map((item) => (
                <span key={item} className={s.itemChip}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className={s.orbitRail} aria-label="Select a deal">
            <svg className={s.curve} viewBox="0 0 150 420" aria-hidden="true">
              <path d="M112 8C36 88 33 166 88 224c52 55 39 126-48 188" />
            </svg>
            {DEALS_DATA.map((deal, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={deal.id}
                  type="button"
                  className={`${s.selector} ${selected ? s.selectorActive : ''}`}
                  onClick={() => selectDeal(index)}
                  aria-pressed={selected}
                  style={{ '--index': index }}
                >
                  <span className={s.selectorThumb}>
                    <Image
                      src={deal.image}
                      alt=""
                      width={92}
                      height={92}
                      sizes="68px"
                      className={s.selectorImage}
                    />
                  </span>
                  <span className={s.selectorText}>{deal.tag}</span>
                </button>
              );
            })}
          </div>

          <div className={s.media}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDeal.image}
                className={s.imageWrap}
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.92, rotate: 2 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={activeDecor}
                  alt=""
                  width={760}
                  height={520}
                  sizes="(max-width: 760px) 92vw, 760px"
                  className={s.heroDecor}
                  aria-hidden="true"
                />
                <Image
                  src={activeDeal.image}
                  alt={activeDeal.name}
                  width={560}
                  height={560}
                  sizes="(max-width: 760px) 76vw, 500px"
                  className={s.dealImage}
                  priority={activeIndex === 0}
                />
              </motion.div>
            </AnimatePresence>

            <div className={s.statCard}>
              <span>{activeDeal.tag}</span>
              <strong>{formatCurrency(activeDeal.price)}</strong>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
