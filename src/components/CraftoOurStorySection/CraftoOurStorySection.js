'use client';

import { motion } from 'framer-motion';
import s from './CraftoOurStorySection.module.css';

const timelineImages = [
  { year: '1998', img: '/location-1.jpg' },
  { year: '2005', img: '/location-2.jpg' },
  { year: '2014', img: '/location-3.jpg' },
  { year: '2016', img: '/location-4.jpg' },
];

export default function CraftoOurStorySection() {
  return (
    <section className={s.section}>
      <div className="container">
        <div className={s.header}>
          <h2 className={s.title}>OUR STORY</h2>
          <span className={s.subtitle}>- RESTAURANT SUCCESS -</span>
        </div>

        <motion.div 
          className={s.videoBlock}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* We use a placeholder or hero video/image */}
          <div className={s.videoWrapper}>
            {/* The user has a pizza video in public folder, or we can use an image */}
            <img src="/restaurant-story.jpg" alt="Restaurant Story" className={s.videoBg} onError={(e) => { e.target.src = '/Truffle Mushroom Crown.png' }} />
            <div className={s.videoOverlay}>
              <div className={s.videoTextWrap}>
                <span className={s.videoText}>OUR</span>
                <button className={s.playBtn}>
                  <span className={s.playIcon}>▶</span>
                </button>
                <span className={s.videoText}>STORY</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className={s.timelineSection}>
        <div className={s.timelineLine}></div>
        <div className={s.timelineGrid}>
          {timelineImages.map((item, idx) => (
            <motion.div 
              key={idx} 
              className={s.timelineItem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className={s.timelineImgWrap}>
                <img src={item.img} alt={`Year ${item.year}`} className={s.timelineImg} onError={(e) => { e.target.src = '/Burger.png' }} />
                <span className={s.timelineYear}>{item.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className={s.awardsSection}>
          <span className={s.awardsSubtitle}>- AWARDS AND HONOURS -</span>
          <div className={s.awardsContent}>
             <p className={s.awardsText}>
               25,000+ <u>happy food lovers</u> visited our restaurant.
             </p>
             {/* Simple Tripadvisor mockup text/logo */}
             <div className={s.tripadvisor}>
                <span className={s.taIcon}>🦉</span>
                <span className={s.taText}>Tripadvisor</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
