'use client';

import { motion } from 'framer-motion';
import { SITE_INFO } from '@/data/site';
import s from './CraftoSocialTicker.module.css';

/* Images from /public — real files with spaces encoded */
const TICKER_IMAGES = [
  { src: '/Crown%20Crust%20Combo.png', alt: 'Crown Crust Combo' },
  { src: '/Supreme%20Pizza%20Combo.png', alt: 'Supreme Pizza Combo' },
  { src: '/Loaded%20Fries%20Box.png', alt: 'Loaded Fries Box' },
  { src: '/Zinger%20Crunch%20Combo.png', alt: 'Zinger Crunch Combo' },
  { src: '/Cheesy%20Roll%20Snack.png', alt: 'Cheesy Roll Snack' },
  { src: '/Solo%20Burger%20Bite.png', alt: 'Solo Burger Bite' },
  { src: '/Pasta%20Comfort%20Combo.png', alt: 'Pasta Comfort Combo' },
  { src: '/house-special-combo-v2.png', alt: 'House Special Combo' },
];

function TickerRow({ images, reverse = false }) {
  const doubled = [...images, ...images];
  return (
    <div className={`${s.row} ${reverse ? s.rowReverse : ''}`}>
      <div className={s.rowInner}>
        {doubled.map((img, i) => (
          <div key={`${img.src}-${i}`} className={s.thumb}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt={img.alt} className={s.thumbImg} draggable={false} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CraftoSocialTicker() {
  const row1 = TICKER_IMAGES.slice(0, 4);
  const row2 = TICKER_IMAGES.slice(4);

  return (
    <section className={s.section} aria-label="Follow us on Instagram">
      {/* Two opposing ticker rows */}
      <div className={s.tickerWrap}>
        <TickerRow images={row1} />
        <TickerRow images={row2} reverse />
      </div>

      {/* Center overlay — glassmorphism hook */}
      <div className={s.overlay}>
        <motion.div
          className={s.glass}
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={s.glassEyebrow}>Daily Drops</span>
          <h3 className={s.glassTitle}>
            See what is coming out of the kitchen next.
          </h3>
          <p className={s.glassHandle}>{SITE_INFO.instagramHandle}</p>
          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className={s.igBtn}
          >
            <InstagramIcon />
            Follow on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
