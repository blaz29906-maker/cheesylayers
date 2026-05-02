'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import s from './CraftoCuisineQuoteSection.module.css';

const tasteMarkers = [
  { label: 'Fresh dough', image: '/menu-assets/12_cheesy_tikka_pizza.png' },
  { label: 'Loaded sides', image: '/menu-assets/Loaded%20Fries.png' },
  { label: 'Crown crust', image: '/menu-assets/18_crown_crust_pizza.png' },
];

export default function CraftoCuisineQuoteSection() {
  const marqueeWords = [
    { text: 'Experience', outline: true },
    { text: 'Cheesy', outline: false },
    { text: 'Layers', outline: true },
    { text: 'Delicious', outline: false },
    { text: 'Flavour', outline: true },
  ];

  return (
    <section className={s.section} aria-label="Cheesy Layers experience quote">
      <div className={s.marquee} aria-hidden="true">
        <div className={s.marqueeTrack}>
          {[...marqueeWords, ...marqueeWords].map((word, index) =>
            word.outline ? (
              <span key={`${word.text}-${index}`}>{word.text}</span>
            ) : (
              <strong key={`${word.text}-${index}`}>{word.text}</strong>
            ),
          )}
        </div>
      </div>

      <div className={s.shell}>
        <motion.div
          className={`${s.foodPlate} ${s.foodPlateLeft}`}
          initial={{ opacity: 0, x: -42, rotate: -4 }}
          whileInView={{ opacity: 1, x: 0, rotate: -3 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <Image
            src="/experience-pizza-plate.png"
            alt=""
            width={430}
            height={430}
            sizes="(max-width: 900px) 54vw, 330px"
            className={s.plateImage}
          />
          <span className={`${s.note} ${s.noteLeft}`}>cheesy comfort</span>
        </motion.div>

        <motion.div
          className={s.quoteWrap}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={s.quoteIcon} aria-hidden="true">
            &ldquo;
          </span>
          <p className={s.quote}>
            Food for us is made for family tables, late cravings, and the
            moments where a hot cheesy slice turns a regular day into a story.
          </p>
          <p className={s.author}>Cheesy Layers kitchen</p>

          <div className={s.markerRow} aria-label="Cheesy Layers highlights">
            {tasteMarkers.map((marker) => (
              <div className={s.marker} key={marker.label}>
                <span className={s.markerImageWrap}>
                  <Image
                    src={marker.image}
                    alt=""
                    width={86}
                    height={86}
                    sizes="72px"
                    className={s.markerImage}
                  />
                </span>
                <span>{marker.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className={`${s.foodPlate} ${s.foodPlateRight}`}
          initial={{ opacity: 0, x: 42, rotate: 4 }}
          whileInView={{ opacity: 1, x: 0, rotate: 3 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <Image
            src="/menu-assets/quote-platter-leafy-pepperoni.png"
            alt=""
            width={470}
            height={310}
            sizes="(max-width: 900px) 44vw, 360px"
            className={s.rightGarnish}
            aria-hidden="true"
          />
          <Image
            src="/experience-burger-platter.png"
            alt=""
            width={440}
            height={440}
            sizes="(max-width: 900px) 54vw, 340px"
            className={s.plateImage}
          />
          <span className={`${s.note} ${s.noteRight}`}>hot from the oven</span>
        </motion.div>
      </div>

      <div className={s.scrollHint} aria-hidden="true">
        <span>Scroll</span>
      </div>
    </section>
  );
}
