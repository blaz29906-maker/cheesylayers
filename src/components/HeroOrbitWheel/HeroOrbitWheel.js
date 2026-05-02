'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { SITE_INFO } from '@/data/site';
import s from './HeroOrbitWheel.module.css';

const ITEMS = [
  {
    id: 'lava',
    label: 'Cheesy Lava',
    title: 'Cheesy Lava Pizza',
    price: 'Rs 1,800',
    collection: 'Late-Night Favorite',
    description:
      'Molten cheese, smoky chicken, and a lava-soft center built for dramatic late-night cravings.',
    notes: ['Molten center', 'Smoky finish', 'Soft-baked edge'],
  },
  {
    id: 'crown',
    label: 'Crown Crust',
    title: 'Crown Crust Royale',
    price: 'Rs 2,200',
    collection: 'House Signature',
    description:
      'The signature crown edge, creamy drizzle, and loaded toppings that feel rich from every angle.',
    notes: ['Crown edge', 'Creamy drizzle', 'Signature build'],
  },
  {
    id: 'xtreme',
    label: 'Xtreme 4',
    title: 'Xtreme 4 in One',
    price: 'Rs 2,500',
    collection: 'Group Order Pick',
    description:
      'Four premium flavor zones orbiting one huge pie so every slice lands with a different hit.',
    notes: ['Four flavors', 'Large share pie', 'Weekend favorite'],
  },
  {
    id: 'deluxe',
    label: 'Deluxe Fire',
    title: 'Chicken Deluxe Fire',
    price: 'Rs 1,950',
    collection: 'Bold Chicken Line',
    description:
      'Bold chicken, black olives, and a glossy cheese top with enough attitude for the hero slot.',
    notes: ['Bold chicken', 'Olive finish', 'Glossy cheese top'],
  },
  {
    id: 'layers',
    label: 'Layers Supreme',
    title: 'Layers Supreme',
    price: 'Rs 2,100',
    collection: 'Loaded Comfort Pick',
    description:
      'A stacked house special with extra cheese pull, pepper accents, and premium baked comfort.',
    notes: ['Extra cheese pull', 'Pepper accents', 'Premium comfort'],
  },
];

const hoverLift = {
  y: -4,
  scale: 1.03,
  transition: {
    type: 'spring',
    stiffness: 240,
    damping: 18,
  },
};

function formatIndex(index) {
  return String(index + 1).padStart(2, '0');
}

export default function HeroOrbitWheel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = ITEMS[activeIndex];
  const radius = 255;
  const angleStep = 360 / ITEMS.length;
  const ringRotation = -activeIndex * angleStep;
  const activeDisplayIndex = formatIndex(activeIndex);

  const goPrev = () => {
    setActiveIndex((current) => (current - 1 + ITEMS.length) % ITEMS.length);
  };

  const goNext = () => {
    setActiveIndex((current) => (current + 1) % ITEMS.length);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Cheesy Layers, I want to order ${activeItem.title} for ${activeItem.price}.`,
  );
  const whatsappHref = `${SITE_INFO.whatsappHref}?text=${whatsappMessage}`;

  return (
    <section className={s.hero}>
      <div className={s.backgroundGlow} aria-hidden="true" />
      <div className={`container ${s.heroInner}`}>
        <div className={s.infoColumn}>
          <div className={s.infoAccent} />
          <span className={s.kicker}>Premium Rotation</span>

          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={activeItem.id}
              className={s.infoContent}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={s.price}>{activeItem.price}</div>
              <h2 className={s.title}>{activeItem.title}</h2>
              <p className={s.description}>{activeItem.description}</p>

              <div className={s.noteRow}>
                {activeItem.notes.map((note) => (
                  <span key={note} className={s.noteChip}>
                    {note}
                  </span>
                ))}
              </div>

              <div className={s.metaStrip}>
                <div className={s.metaCard}>
                  <span className={s.metaLabel}>Selection</span>
                  <span className={s.metaValue}>
                    {activeDisplayIndex} / {String(ITEMS.length).padStart(2, '0')}
                  </span>
                </div>
                <div className={s.metaCard}>
                  <span className={s.metaLabel}>Collection</span>
                  <span className={s.metaValue}>{activeItem.collection}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className={s.whatsappButton}
            whileHover={{ y: -3, scale: 1.01 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className={s.whatsappDot} />
            Order on WhatsApp
          </motion.a>
        </div>

        <div className={s.wheelColumn}>
          <div className={s.orbitStage}>
            <div className={s.stageAura} aria-hidden="true" />
            <svg
              className={s.trackSvg}
              viewBox="0 0 720 720"
              fill="none"
              aria-hidden="true"
            >
              <circle className={s.trackOuter} cx="360" cy="360" r="252" />
              <circle className={s.trackInner} cx="360" cy="360" r="186" />
            </svg>

            <motion.div
              className={s.orbitRing}
              animate={{ rotate: ringRotation }}
              transition={{ type: 'spring', stiffness: 92, damping: 18 }}
            >
              {ITEMS.map((item, index) => {
                const angle = index * angleStep;
                const isActive = index === activeIndex;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={s.orbitSlot}
                    style={{
                      transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px)`,
                    }}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show ${item.title}`}
                    aria-pressed={isActive}
                  >
                    <div
                      className={s.miniPlateCounter}
                      style={{ transform: `rotate(${-angle}deg)` }}
                    >
                      <motion.div
                        className={`${s.miniPlate} ${isActive ? s.miniPlateActive : ''}`}
                        animate={{ rotate: -ringRotation }}
                        transition={{ type: 'spring', stiffness: 92, damping: 18 }}
                        whileHover={hoverLift}
                      >
                        <span className={s.miniIndex}>{formatIndex(index)}</span>
                        <span className={s.miniLabel}>{item.label}</span>
                      </motion.div>
                    </div>
                  </button>
                );
              })}
            </motion.div>

            <div className={s.centerPlateWrap}>
              <div className={s.centerHalo} aria-hidden="true" />
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={activeItem.id}
                  className={s.centerPanel}
                  initial={{ rotate: -8, scale: 0.92, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 8, scale: 0.92, opacity: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 150,
                    damping: 18,
                    mass: 0.9,
                  }}
                >
                  <span className={s.centerGhost}>{activeDisplayIndex}</span>
                  <div className={s.centerTop}>
                    <span className={s.centerEyebrow}>Chef&apos;s Selection</span>
                    <span className={s.centerCounter}>{activeDisplayIndex}</span>
                  </div>

                  <div className={s.centerCore}>
                    <h3 className={s.centerTitle}>{activeItem.label}</h3>
                    <p className={s.centerText}>
                      Built to feel richer, heavier, and more signature than a standard order.
                    </p>
                  </div>

                  <div className={s.centerNotes}>
                    {activeItem.notes.map((note) => (
                      <span key={note} className={s.centerNote}>
                        {note}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className={s.controls}>
              <motion.button
                type="button"
                className={s.controlButton}
                onClick={goPrev}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Previous item"
              >
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </motion.button>

              <motion.button
                type="button"
                className={s.controlButton}
                onClick={goNext}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Next item"
              >
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
