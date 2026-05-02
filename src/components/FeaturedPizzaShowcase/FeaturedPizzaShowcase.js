'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { DM_Serif_Display } from 'next/font/google';
import { motion, useScroll, useTransform } from 'framer-motion';

import SectionReveal from '@/components/SectionReveal';
import { TextRevealWords, ParagraphReveal } from '@/components/TextReveal/TextReveal';
import s from './FeaturedPizzaShowcase.module.css';

const dmSerif = DM_Serif_Display({ weight: '400', subsets: ['latin'] });

export default function FeaturedPizzaShowcase() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.02, 0.98]);

  return (
    <section className={s.showcase} ref={sectionRef}>
      <div className="container">
        <SectionReveal className={s.header}>
          <div className={s.eyebrowPill}>
            <span>Featured Visual</span>
          </div>
          <h2 className={`${s.title} ${dmSerif.className}`}>
            <span className={s.titleLine}>Three Signature Pizzas</span>
            <span className={s.titleLine}>One Showstopping Centerpiece.</span>
          </h2>
          <ParagraphReveal className={s.subtitle} delay={2}>
            A bold trio of Cheesy Layers favorites, built with rich cheese, golden crusts, and
            crave-worthy flavor in one unforgettable spread.
          </ParagraphReveal>
        </SectionReveal>
      </div>

      <div className={s.decorLayer} aria-hidden="true">
        <Image
          src="/menu-assets/pizza-section-decor.png"
          alt=""
          fill
          sizes="100vw"
          className={s.decorImage}
        />
      </div>

      <SectionReveal index={1} className={s.bandReveal}>
        <div className={s.visualBand}>
          <motion.div className={s.imageStage} style={{ y: imageY, scale: imageScale }}>
            <Image
              src="/menu-assets/featured-pizza-hero-v2.png"
              alt="Three Cheesy Layers signature pizzas with loaded toppings and melted cheese"
              fill
              sizes="100vw"
              className={`${s.showcaseImage} food-promo-image`}
              priority
            />
          </motion.div>
        </div>
      </SectionReveal>
    </section>
  );
}
