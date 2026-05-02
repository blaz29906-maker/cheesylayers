'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Oswald } from 'next/font/google';
import { AnimatePresence, motion } from 'framer-motion';
import { MENU_DATA } from '@/data/menu';
import AddToCartButton from '@/components/AddToCartButton/AddToCartButton';
import MenuThumb3D from '@/components/MenuThumb3D/MenuThumb3D';
import s from './CraftoOurMenuSection.module.css';

const condensed = Oswald({
  subsets: ['latin'],
  weight: ['700'],
});

const MENU_TABS = [
  { key: 'traditional', label: 'Traditional' },
  { key: 'signature', label: 'Signature' },
  { key: 'appetizer', label: 'Appetizers' },
  { key: 'burgers', label: 'Burgers' },
  { key: 'pasta', label: 'Pasta' },
  { key: 'drinks', label: 'Drinks' },
];

const FALLBACK_IMAGES = {
  traditional: '/Supreme%20Pizza%20Combo.png',
  signature: '/Crown%20Crust%20Combo.png',
  appetizer: '/Loaded%20Fries%20Box.png',
  burgers: '/Zinger%20Crunch%20Combo.png',
  pasta: '/Pasta%20Comfort%20Combo.png',
  drinks: '/experience-sauce-bowl.png',
};

function formatPrice(value) {
  return Number.isFinite(value) ? `Rs ${value.toLocaleString('en-PK')}` : 'Ask';
}

function MenuListItem({ item, index, activeKey }) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const selectedSize = item.sizes[selectedSizeIndex] || item.sizes[0];
  const itemImage = selectedSize?.image || item.image || FALLBACK_IMAGES[activeKey];
  const hasMultipleSizes = item.sizes.length > 1;

  return (
    <motion.article
      key={item.id}
      className={s.menuItem}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.48, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
    >
      <MenuThumb3D className={s.thumb}>
        <Image
          src={itemImage}
          alt={item.name}
          width={112}
          height={112}
          sizes="112px"
          className={s.thumbImg}
        />
      </MenuThumb3D>
      <div className={s.itemBody}>
        <div className={s.itemLine}>
          <h3 className={s.itemName}>{item.name}</h3>
          <span className={s.itemDots} aria-hidden="true" />
          <span className={s.itemPrice}>{formatPrice(selectedSize?.price)}</span>
        </div>
        <p className={s.itemDesc}>{item.description}</p>
        {hasMultipleSizes && (
          <div className={s.sizeRail} aria-label={`${item.name} sizes`}>
            {item.sizes.map((size, sizeIndex) => (
              <button
                key={`${item.id}-${size.label || 'standard'}-${sizeIndex}`}
                type="button"
                className={`${s.sizePill} ${
                  selectedSizeIndex === sizeIndex ? s.sizePillActive : ''
                }`}
                onClick={() => setSelectedSizeIndex(sizeIndex)}
                aria-pressed={selectedSizeIndex === sizeIndex}
              >
                {size.label || 'Std'}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className={s.itemCta}>
        <AddToCartButton item={item} size={selectedSize} />
      </div>
    </motion.article>
  );
}

function CategoryIcon({ type }) {
  const icons = {
    traditional: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 5v14" />
        <path d="M5 12h14" />
        <path d="M7 7.5c3.5 1.2 6.5 1.2 10 0" />
      </>
    ),
    signature: (
      <>
        <path d="m5 9 4-4 3 5 3-5 4 4-2 9H7L5 9Z" />
        <path d="M8 18h8" />
      </>
    ),
    appetizer: (
      <>
        <path d="M6 7h12" />
        <path d="M7 10h10l-1 8H8l-1-8Z" />
        <path d="M10 5h4" />
      </>
    ),
    burgers: (
      <>
        <path d="M5 10c.7-3 3.1-5 7-5s6.3 2 7 5H5Z" />
        <path d="M5 14h14" />
        <path d="M6 18h12" />
        <path d="M7 11h10" />
      </>
    ),
    pasta: (
      <>
        <path d="M5 13h14" />
        <path d="M7 13c0 4 2 6 5 6s5-2 5-6" />
        <path d="M9 9c1.5-1 4.5-1 6 0" />
        <path d="M12 4v8" />
      </>
    ),
    drinks: (
      <>
        <path d="M8 4h8l-1 16H9L8 4Z" />
        <path d="M9 8h6" />
        <path d="M13 4l3-2" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[type]}
    </svg>
  );
}

export default function CraftoOurMenuSection() {
  const [activeKey, setActiveKey] = useState('traditional');
  const activeCategory = MENU_DATA[activeKey];
  const activeItems = useMemo(() => activeCategory.items, [activeCategory]);

  return (
    <section id="full-menu" className={s.section}>
      <Image
        src="/menu-assets/111111.png"
        alt=""
        width={420}
        height={420}
        className={s.decorPlate}
        aria-hidden="true"
      />
      <Image
        src="/experience-garnish.png"
        alt=""
        width={360}
        height={140}
        className={s.decorGarnish}
        aria-hidden="true"
      />
      <Image
        src="/menu-assets/Untitled%20design.png"
        alt=""
        width={180}
        height={180}
        className={s.decorBowl}
        aria-hidden="true"
      />
      <Image
        src="/menu-assets/Untitled%20design%20(1).png"
        alt=""
        width={260}
        height={260}
        className={s.decorAccent}
        aria-hidden="true"
      />

      <span className={s.dotOne} aria-hidden="true" />
      <span className={s.dotTwo} aria-hidden="true" />

      <div className="container">
        <motion.div
          className={s.header}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={s.eyebrow}>Choose delicious</span>
          <h2 className={`${s.title} ${condensed.className}`}>Popular Menu</h2>
        </motion.div>

        <div className={s.tabs} role="tablist" aria-label="Menu categories">
          {MENU_TABS.map((tab) => {
            const isActive = tab.key === activeKey;

            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${s.tab} ${isActive ? s.tabActive : ''}`}
                onClick={() => setActiveKey(tab.key)}
              >
                <span className={s.tabIcon}>
                  <CategoryIcon type={tab.key} />
                </span>
                <span className={s.tabLabel}>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeKey}
            className={s.menuGrid}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeItems.map((item, index) => {
              return (
                <MenuListItem
                  key={item.id}
                  item={item}
                  index={index}
                  activeKey={activeKey}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>

        <motion.div
          className={s.footerNote}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={s.badge}>Chef Picks</span>
          <p>
            Complete Cheesy Layers menu from signature pizzas to loaded sides.
            <Link href="/menu"> View full menu</Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
