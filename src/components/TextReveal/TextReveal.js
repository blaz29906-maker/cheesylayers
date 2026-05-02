'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import s from './TextReveal.module.css';

const wordVariants = {
  hidden: { y: '110%', opacity: 0, rotateX: 45 },
  visible: (i) => ({
    y: '0%',
    opacity: 1,
    rotateX: 0,
    transition: {
      delay: i * 0.045,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const lineVariants = {
  hidden: { y: '100%', opacity: 0 },
  visible: (i) => ({
    y: '0%',
    opacity: 1,
    transition: {
      delay: i * 0.12,
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export function TextRevealWords({
  children,
  as: Tag = 'h2',
  className = '',
  delay = 0,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const text = typeof children === 'string' ? children : '';
  const words = text.split(' ');

  return (
    <Tag ref={ref} className={`${s.textReveal} ${className}`}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className={s.wordWrap}>
          <motion.span
            className={s.word}
            custom={i + delay}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={wordVariants}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function TextRevealLines({
  lines = [],
  as: Tag = 'h2',
  className = '',
  accentIndex = -1,
  accentClass = '',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <Tag ref={ref} className={`${s.textReveal} ${s.lineReveal} ${className}`}>
      {lines.map((line, i) => (
        <span
          key={`${line}-${i}`}
          className={`${s.lineWrap} ${i === accentIndex ? accentClass : ''}`}
        >
          <motion.span
            className={s.line}
            custom={i}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={lineVariants}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function ParagraphReveal({
  children,
  className = '',
  delay = 0,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.p
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y: 24, filter: 'blur(6px)' }
      }
      transition={{ duration: 0.7, delay: delay * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.p>
  );
}
