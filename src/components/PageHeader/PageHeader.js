'use client';

import { motion } from 'framer-motion';
import s from './PageHeader.module.css';

export default function PageHeader({ title, eyebrow = 'Delicious Food' }) {
  return (
    <section className={s.header}>
      {/* Decorative sketches (left) */}
      <span className={`${s.sketch} ${s.sketchBurger}`} aria-hidden="true" />
      <span className={`${s.sketch} ${s.sketchChili}`} aria-hidden="true" />
      <span className={`${s.sketch} ${s.sketchTomato}`} aria-hidden="true" />
      <span className={`${s.sketch} ${s.sketchHerb}`} aria-hidden="true" />

      {/* Decorative sketches (right) */}
      <span className={`${s.sketch} ${s.sketchLeaf}`} aria-hidden="true" />
      <span className={`${s.sketch} ${s.sketchOnion}`} aria-hidden="true" />
      <span className={`${s.sketch} ${s.sketchParsley}`} aria-hidden="true" />

      <div className="container">
        <motion.div
          className={s.inner}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className={s.title}>{title}</h1>
          <span className={s.eyebrow}>
            <span className={s.eyebrowDash} aria-hidden="true">-</span>
            {eyebrow}
            <span className={s.eyebrowDash} aria-hidden="true">-</span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
