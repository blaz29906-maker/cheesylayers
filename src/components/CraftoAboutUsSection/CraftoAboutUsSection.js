'use client';

import { motion } from 'framer-motion';
import s from './CraftoAboutUsSection.module.css';

export default function CraftoAboutUsSection() {
  return (
    <section className={s.section}>
      <div className="container">
        <div className={s.header}>
          <h2 className={s.title}>ABOUT US</h2>
          <span className={s.subtitle}>- LUXURY RESTAURANT -</span>
        </div>

        <div className={s.contentGrid}>
          <motion.div 
            className={s.leftImages}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={s.badge16}>
              <span className={s.badgeNum}>16</span>
              <span className={s.badgeText}>Years</span>
            </div>
            {/* Main dish image */}
            <img src="/Truffle Mushroom Crown.png" alt="Dish" className={s.imgMain} />
            {/* Secondary dish image below it */}
            <img src="/Spicy Lava Smash Burger.png" alt="Dish" className={s.imgSub} />
          </motion.div>

          <motion.div 
            className={s.rightContent}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={s.quoteBlock}>
              <div className={s.quoteIconWrap}>
                <span className={s.quoteIcon}>❞</span>
              </div>
              <div className={s.quoteTextWrap}>
                <p className={s.quoteText}>
                  The food you eat can be either the safest and most powerful form of medicine or the slowest form of poison.
                </p>
                <span className={s.quoteAuthor}>- ANN WIGMORE</span>
              </div>
            </div>

            <div className={s.chefImages}>
              <div className={s.chefWrap}>
                 {/* Placeholder for chef */}
                 <div className={s.chefPlaceholder}></div>
              </div>
              <div className={s.chefRightImgs}>
                <img src="/Fries.png" alt="Small dish" className={s.smallImg} />
                <img src="/Loaded Brisket Fries.png" alt="Small dish" className={s.smallImg} />
              </div>
            </div>
            
            <div className={s.storyBoxes}>
               <div className={s.storyBox}>
                 <img src="/restaurant-story.jpg" alt="Dining" className={s.storyBoxImg} onError={(e) => { e.target.src = '/Burger.png' }} />
                 <h4 className={s.storyBoxTitle}>MAGICAL DINING</h4>
                 <p className={s.storyBoxDesc}>Lorem ipsum dolor sit amet consectetur adipiscing.</p>
               </div>
               <div className={s.storyBoxTextOnly}>
                 <h4 className={s.storyBoxTitle}>THE RESTAURANT</h4>
                 <p className={s.storyBoxDesc}>Lorem ipsum dolor sit amet consectetur adipiscing.</p>
               </div>
            </div>
          </motion.div>
        </div>
        
        {/* Large dining image at bottom of about us */}
        <motion.div 
          className={s.largeDiningImgWrap}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
           <img src="/restaurant-story.jpg" alt="People dining" className={s.largeDiningImg} onError={(e) => { e.target.src = '/Truffle Mushroom Crown.png' }} />
        </motion.div>
        
        <div className={s.achievements}>
           <h3 className={s.achieveTitle}>ACHIEVEMENTS</h3>
           <div className={s.achieveLogos}>
             <span className={s.mockLogo}>100% ORGANIC</span>
             <span className={s.mockLogo}>VEGAN APPROVED</span>
             <span className={s.mockLogo}>WINNER 2021</span>
           </div>
        </div>
      </div>
    </section>
  );
}
