'use client';
import { motion } from 'framer-motion';

const variants = {
  hidden: { opacity: 0, y: 34, filter: 'blur(6px)' },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      delay: i * 0.09,
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function SectionReveal({ children, index = 0, className = '', style = {} }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-70px', amount: 0.18 }}
      custom={index}
      variants={variants}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
