'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { Bebas_Neue } from 'next/font/google';
import { motion, useScroll, useTransform } from 'framer-motion';

import useDeviceCapabilities from '@/hooks/useDeviceCapabilities';
import { SITE_INFO } from '@/data/site';
import s from './CraftoExperienceSection.module.css';

const bebas = Bebas_Neue({
  weight: ['400'],
  subsets: ['latin'],
});

const FEATURES = [
  {
    key: 'delivery',
    title: 'Fast Delivery',
    text: 'Hot food, tight handoff',
    icon: (
      <>
        <path d="M3 7h11v8H3Z" />
        <path d="M14 10h3l3 3v2h-6Z" />
        <circle cx="8" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
  },
  {
    key: 'dining',
    title: 'Fresh Dining',
    text: 'Built for family tables',
    icon: (
      <>
        <path d="M7 4v7" />
        <path d="M10 4v7" />
        <path d="M7 8h3" />
        <path d="M8.5 11v9" />
        <path d="M15 4v16" />
        <path d="M15 4c1.8 1.2 2.7 3 2.7 5.4 0 2.5-.9 4.3-2.7 5.6" />
      </>
    ),
  },
  {
    key: 'pickup',
    title: 'Pickup Ready',
    text: 'Grab your order fast',
    icon: (
      <>
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    ),
  },
];

export default function CraftoExperienceSection() {
  const sectionRef = useRef(null);
  const { isMobile, prefersReducedMotion } = useDeviceCapabilities();
  const enableParallax = !isMobile && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax transforms — kept tame on desktop and disabled on mobile/reduced-motion.
  const plateY = useTransform(scrollYProgress, [0, 1], enableParallax ? ['4%', '-4%'] : ['0%', '0%']);
  const plateRotate = useTransform(scrollYProgress, [0, 1], enableParallax ? [-5, 7] : [0, 0]);
  const platterY = useTransform(scrollYProgress, [0, 1], enableParallax ? ['4%', '-5%'] : ['0%', '0%']);
  const platterRotate = useTransform(scrollYProgress, [0, 1], enableParallax ? [-5, 6] : [0, 0]);
  const sliceRotate = useTransform(scrollYProgress, [0, 1], enableParallax ? [-12, 14] : [0, 0]);
  const sliceY = useTransform(scrollYProgress, [0, 1], enableParallax ? ['-5%', '6%'] : ['0%', '0%']);
  const garnishY = useTransform(scrollYProgress, [0, 1], enableParallax ? ['5%', '-4%'] : ['0%', '0%']);

  return (
    <section ref={sectionRef} className={s.section}>
      <div className={s.bgTextWrapper}>
        <span className={`${s.bgText} ${bebas.className}`}>EXPERIENCE</span>
      </div>

      <div className="container">
        <div className={s.diningGrid}>
          <motion.div
            className={s.diningLeft}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div className={s.plateWrap} style={{ y: plateY, rotate: plateRotate }}>
              <img
                src="/experience-pizza-plate.png"
                alt="Loaded Cheesy Layers pizza on a stone plate"
                className={s.plateImg}
                draggable={false}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </motion.div>
            <motion.img
              src="/experience-pizza-slice.png"
              alt=""
              className={s.sliceAccent}
              style={{ rotate: sliceRotate, y: sliceY }}
              initial={{ opacity: 0, y: -20, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              draggable={false}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
            />
            <motion.img
              src="/experience-garnish.png"
              alt=""
              className={s.garnishAccent}
              style={{ y: garnishY }}
              draggable={false}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
            />
            <img
              src="/experience-sauce-bowl.png"
              alt=""
              className={s.sauceBowl}
              draggable={false}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
            />
          </motion.div>

          <motion.div
            className={s.diningRight}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={s.subtitleWrap}>
              <div className={s.subtitleLine}></div>
              <span className={s.subtitleText}>Since 1988</span>
            </div>
            <h3 className={`${s.sectionHeading} ${bebas.className}`}>
              <span className={s.headingLine}>Wonderful dining</span>
              <span className={s.headingLine}>experience & food.</span>
            </h3>
            <p className={s.desc}>
              Lorem ipsum dolor sit amet consectetur adipiscing elit do eiusmod tempor incididunt ut
              labore et dolore magna minim veniam nostrud exercitation.
            </p>
            <div className={s.actionsWrap}>
              <Link href="/about" className={s.btnDark}>
                About Restaurant
              </Link>
              <a href={SITE_INFO.phoneHref} className={s.phoneWrapper}>
                <span className={s.phoneIcon} aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </span>
                <span className={s.phoneNumber}>1-800-222-000</span>
              </a>
            </div>
            <motion.img
              src="/experience-burger-platter.png"
              alt="Burger platter with fries and cheesy rolls"
              className={s.platterAccent}
              style={{ y: platterY, rotate: platterRotate }}
              initial={{ opacity: 0, scale: 0.86, x: 24 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              draggable={false}
              loading="lazy"
              decoding="async"
            />
          </motion.div>
        </div>

        <div className={s.infoCards}>
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.key}
              className={s.infoCard}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={s.infoIcon} aria-hidden="true">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  {feature.icon}
                </svg>
              </div>
              <div className={s.infoTextWrap}>
                <h4 className={s.infoTitle}>{feature.title}</h4>
                <p className={s.infoDesc}>{feature.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
