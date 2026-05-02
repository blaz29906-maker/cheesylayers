'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import FullMenuSection from '@/components/FullMenuSection/FullMenuSection';
import HeroOrbitWheel from '@/components/HeroOrbitWheel/HeroOrbitWheel';
import SectionReveal from '@/components/SectionReveal';
import MenuShowcaseCard from '@/components/MenuShowcaseCard/MenuShowcaseCard';
import FeaturedPizzaShowcase from '@/components/FeaturedPizzaShowcase/FeaturedPizzaShowcase';
import { TextRevealWords, ParagraphReveal } from '@/components/TextReveal/TextReveal';
import MagneticWrap from '@/components/MagneticWrap/MagneticWrap';

import CraftoOurMenuSection from '@/components/CraftoOurMenuSection/CraftoOurMenuSection';
import CraftoOurStorySection from '@/components/CraftoOurStorySection/CraftoOurStorySection';
import CraftoAboutUsSection from '@/components/CraftoAboutUsSection/CraftoAboutUsSection';
import CraftoExperienceSection from '@/components/CraftoExperienceSection/CraftoExperienceSection';

import CraftoStaggeredDeals from '@/components/CraftoStaggeredDeals/CraftoStaggeredDeals';
import CraftoCuisineQuoteSection from '@/components/CraftoCuisineQuoteSection/CraftoCuisineQuoteSection';

import { FEATURED_COMBOS } from '@/data/featuredCombos';
import { SITE_INFO } from '@/data/site';
import s from './page.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const heroHeadlineSets = [
  ['STACKING', 'FLAVOR', 'THAT HITS'],
  ['SERVING', 'CHEESY', 'COMFORT'],
  ['MAKING', 'BOLDER', 'PIZZA NIGHTS'],
];

const heroTypedPhrases = [
  'Fresh dough, loaded crusts, and serious comfort food.',
  'Fast pickup, dine-in, and WhatsApp ordering all day.',
  'Built for family dinners, solo cravings, and late nights.',
];



const serviceItems = [
  {
    key: 'order',
    title: 'Easy online ordering',
    text: 'Call or message on WhatsApp and get a quick local confirmation.',
  },
  {
    key: 'pickup',
    title: 'Pickup that stays hot',
    text: 'Tight timing and fast handoff make pickup feel simple.',
  },
  {
    key: 'dinein',
    title: 'Dine-in comfort',
    text: 'Built for family tables, casual hangouts, and pizza nights.',
  },
  {
    key: 'delivery',
    title: 'Delivery ready',
    text: 'Combos, burgers, fries, and pizzas travel well for group orders.',
  },
];



const homepageReviews = [
  {
    name: 'Ahmed R.',
    text: 'Best pizza in Chak Jhumra. The cheesy layers are wild, and the family keeps asking for it again.',
    label: 'Regular customer',
    initial: 'A',
  },
  {
    name: 'Sara K.',
    text: 'Crown Crust is the standout for me. Fast delivery, hot food, and a very dependable order experience.',
    label: 'Repeat customer',
    initial: 'S',
  },
  {
    name: 'Mohsin T.',
    text: 'The combo deals are what sold us. Good portions, clear value, and everything arrived ready to share.',
    label: 'Family meal fan',
    initial: 'M',
  },
  {
    name: 'Fatima A.',
    text: 'The Xtreme pizza feels like a full event. Great flavor, strong presentation, and worth ordering with friends.',
    label: 'Weekend regular',
    initial: 'F',
  },
];


const locationCards = [
  {
    key: 'address',
    label: 'Address',
    value: (
      <>
        {SITE_INFO.addressLines[0]}
        <br />
        {SITE_INFO.addressLines[1]}
      </>
    ),
  },
  {
    key: 'phone',
    label: 'Phone',
    value: <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>,
  },
  {
    key: 'hours',
    label: 'Hours',
    value: (
      <>
        {SITE_INFO.hoursLabel}
        <br />
        {SITE_INFO.hoursValue}
      </>
    ),
  },
];

function ServiceIcon({ type }) {
  const icons = {
    order: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M8 8h8" />
        <path d="M8 12h8" />
        <path d="M8 16h5" />
      </>
    ),
    pickup: (
      <>
        <path d="M7 7h10" />
        <path d="M6 10h12l-1 8H7l-1-8Z" />
        <path d="M9 7a3 3 0 1 1 6 0" />
      </>
    ),
    dinein: (
      <>
        <path d="M7 4v7" />
        <path d="M10 4v7" />
        <path d="M7 8h3" />
        <path d="M8.5 11v9" />
        <path d="M15 4v16" />
        <path d="M15 4c1.7 1.2 2.5 3 2.5 5.5S16.7 13.8 15 15" />
      </>
    ),
    delivery: (
      <>
        <path d="M3 7h11v8H3Z" />
        <path d="M14 10h3l3 3v2h-6Z" />
        <circle cx="8" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
  };

  return (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      {icons[type]}
    </svg>
  );
}

function MetaIcon({ type }) {
  const icons = {
    time: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l3 2" />
      </>
    ),
    location: (
      <>
        <path d="M12 20s6-4.35 6-10a6 6 0 1 0-12 0c0 5.65 6 10 6 10Z" />
        <circle cx="12" cy="10" r="2.4" />
      </>
    ),
    chat: (
      <>
        <path d="M6 7h12v8H10l-4 3v-3H6Z" />
        <path d="M9 10h6" />
        <path d="M9 13h4" />
      </>
    ),
  };

  return (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      {icons[type]}
    </svg>
  );
}

function ReviewStars() {
  return (
    <div className={s.reviewStars} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="m12 3.6 2.57 5.2 5.73.83-4.15 4.05.98 5.72L12 16.7l-5.13 2.7.98-5.72L3.7 9.63l5.73-.83L12 3.6Z" />
        </svg>
      ))}
    </div>
  );
}

function LocationIcon({ type }) {
  const icons = {
    address: (
      <>
        <path d="M12 20s6-4.35 6-10a6 6 0 1 0-12 0c0 5.65 6 10 6 10Z" />
        <circle cx="12" cy="10" r="2.4" />
      </>
    ),
    phone: (
      <>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.4 2.6a2 2 0 0 1-.6 1.8L7 9.9a16 16 0 0 0 7.1 7.1l1.8-1.9a2 2 0 0 1 1.8-.6l2.6.4A2 2 0 0 1 22 16.9Z" />
      </>
    ),
    hours: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l3 2" />
      </>
    ),
  };

  return (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      {icons[type]}
    </svg>
  );
}

export default function HomePage() {
  const heroVideoRef = useRef(null);
  const heroRef = useRef(null);
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [headlineChars, setHeadlineChars] = useState(0);
  const [headlineDeleting, setHeadlineDeleting] = useState(false);
  const activeHeadline = heroHeadlineSets[headlineIndex];

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroVideoY = useTransform(heroScrollProgress, [0, 1], ['0%', '20%']);
  const heroOverlayOpacity = useTransform(heroScrollProgress, [0, 0.6], [0.12, 0.7]);
  const urbanStripItems = [
    ...heroTypedPhrases,
    'Cheesy Layers / Fresh Daily',
    'Call, WhatsApp, pickup, or dine in.',
  ];
  const totalHeadlineChars = activeHeadline.join('').length;
  const heroLines = activeHeadline.map((line, index) => {
    const previousChars = activeHeadline
      .slice(0, index)
      .reduce((sum, item) => sum + item.length, 0);
    const visibleChars = Math.max(0, Math.min(line.length, headlineChars - previousChars));

    return {
      text: line.slice(0, visibleChars),
      accent: index === 1,
    };
  });
  const activeHeadlineCursorIndex = heroLines.findIndex(
    (line, index) => line.text.length < activeHeadline[index].length,
  );
  const headlineCursorIndex =
    activeHeadlineCursorIndex === -1 ? heroLines.length - 1 : activeHeadlineCursorIndex;

  useEffect(() => {
    let delay = 82;

    if (!headlineDeleting && headlineChars === totalHeadlineChars) {
      delay = 1500;
    } else if (headlineDeleting) {
      delay = headlineChars ? 36 : 260;
    }

    const timer = window.setTimeout(() => {
      if (!headlineDeleting && headlineChars < totalHeadlineChars) {
        setHeadlineChars((current) => current + 1);
        return;
      }

      if (!headlineDeleting && headlineChars === totalHeadlineChars) {
        setHeadlineDeleting(true);
        return;
      }

      if (headlineDeleting && headlineChars > 0) {
        setHeadlineChars((current) => current - 1);
        return;
      }

      setHeadlineDeleting(false);
      setHeadlineIndex((current) => (current + 1) % heroHeadlineSets.length);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [headlineDeleting, headlineChars, totalHeadlineChars]);

  useEffect(() => {
    const video = heroVideoRef.current;

    if (!video) {
      return undefined;
    }

    const ensurePlayback = () => {
      const playback = video.play();

      if (playback?.catch) {
        playback.catch(() => {});
      }
    };

    const limitHeroLoop = () => {
      if (video.currentTime >= 12) {
        video.currentTime = 0;
        ensurePlayback();
      }
    };

    ensurePlayback();
    video.addEventListener('loadeddata', ensurePlayback);
    video.addEventListener('timeupdate', limitHeroLoop);

    return () => {
      video.removeEventListener('loadeddata', ensurePlayback);
      video.removeEventListener('timeupdate', limitHeroLoop);
    };
  }, []);



  return (
    <div className={s.page}>
      <section className={s.hero} ref={heroRef}>
        <div className={s.heroMedia}>
          <motion.div style={{ y: heroVideoY }} className={s.heroVideoWrap}>
            <video
              ref={heroVideoRef}
              className={s.heroVideo}
              autoPlay
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
            >
              <source src="/Pippit_20260420_PizzaHero.mp4" type="video/mp4" />
            </video>
          </motion.div>
          <div className={s.heroOverlay} />
        </div>

        <div className={s.heroShell}>
          <div className={s.heroContent}>
            <motion.div
              className={s.heroKicker}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              <span className={s.heroKickerDot} />
              <span className={s.heroKickerText}>Fresh from Chak Jhumra</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.6 }}
            >
              <h1 className={s.heroTitle}>
                {heroLines.map((line, index) => (
                  <span
                    key={`${headlineIndex}-${index}`}
                    className={`${s.heroLine} ${line.accent ? s.heroLineAccent : ''}`}
                  >
                    {line.text}
                    {index === headlineCursorIndex && (
                      <span className={s.heroHeadlineCursor} aria-hidden="true" />
                    )}
                  </span>
                ))}
              </h1>
            </motion.div>

            <motion.p
              className={s.heroLead}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.55 }}
            >
              Fire-baked pizzas, loaded sides, and fast ordering built for late cravings,
              family tables, and comfort-food nights that actually feel worth it.
            </motion.p>

            <motion.div
              className={s.heroMeta}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.55 }}
            >
              <div className={s.heroMetaCard}>
                <span className={s.heroMetaIcon}>
                  <MetaIcon type="location" />
                </span>
                <div>
                  <div className={s.heroMetaLabel}>Location</div>
                  <div className={s.heroMetaValue}>Chak Jhumra</div>
                </div>
              </div>
              <div className={s.heroMetaCard}>
                <span className={s.heroMetaIcon}>
                  <MetaIcon type="time" />
                </span>
                <div>
                  <div className={s.heroMetaLabel}>Open Daily</div>
                  <div className={s.heroMetaValue}>{SITE_INFO.hoursValue}</div>
                </div>
              </div>
              <div className={s.heroMetaCard}>
                <span className={s.heroMetaIcon}>
                  <MetaIcon type="chat" />
                </span>
                <div>
                  <div className={s.heroMetaLabel}>Order Fast</div>
                  <div className={s.heroMetaValue}>Call or WhatsApp</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className={s.heroActions}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
            >
              <MagneticWrap strength={0.3}>
                <Link href="/contact" className={`${s.heroBtnGolden} ${s.heroBtnPrimary}`}>
                  <span className={s.heroBtnLabel}>Order Now</span>
                  <span className={s.heroBtnShimmer} aria-hidden="true" />
                </Link>
              </MagneticWrap>

              <MagneticWrap strength={0.3}>
                <Link href="/#full-menu" className={`${s.heroBtnGolden} ${s.heroBtnSecondary}`}>
                  <span className={s.heroBtnLabel}>See The Menu</span>
                  <span className={s.heroBtnShimmer} aria-hidden="true" />
                </Link>
              </MagneticWrap>
            </motion.div>
          </div>
        </div>

        <section className={s.urbanStripSection} aria-label="Flavor headlines">
          <div className={`${s.urbanStrip} ${s.urbanStripPrimary}`}>
            <div className={s.urbanStripTrack}>
              {[...urbanStripItems, ...urbanStripItems].map((item, index) => (
                <span key={`urban-primary-${index}`} className={s.urbanStripItem}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className={`${s.urbanStrip} ${s.urbanStripSecondary}`}>
            <div className={`${s.urbanStripTrack} ${s.urbanStripTrackReverse}`}>
              {[...urbanStripItems, ...urbanStripItems].map((item, index) => (
                <span key={`urban-secondary-${index}`} className={s.urbanStripItem}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      </section>

      <section className={`section ${s.menuPreview}`}>
        <div className="container">
          <SectionReveal>
            <div className={s.menuPreviewIntro}>
              <div className={s.menuPreviewHeaderBlock}>
                <span className={s.menuPreviewEyebrow}>Chef Selection</span>
                <TextRevealWords as="h2" className="section__title">
                  Favorite picks from the menu
                </TextRevealWords>
                <ParagraphReveal className="section__subtitle" delay={3}>
                  Curated mini-combo picks built from real menu items, easy to scan and ready
                  to order.
                </ParagraphReveal>
              </div>
            </div>
          </SectionReveal>

          <div className={s.menuPreviewShell}>
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={20}
              slidesPerView={1.15}
              loop
              grabCursor
              speed={950}
              autoplay={{
                delay: 2800,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{ clickable: true }}
              breakpoints={{
                520: { slidesPerView: 1.5 },
                700: { slidesPerView: 2.1 },
                960: { slidesPerView: 2.6 },
                1240: { slidesPerView: 3.05 },
                1480: { slidesPerView: 3.1 },
              }}
              className={s.menuSwiper}
            >
              {FEATURED_COMBOS.map((combo, index) => (
                <SwiperSlide key={combo.id}>
                  <MenuShowcaseCard combo={combo} index={index} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <SectionReveal index={2}>
            <div className={s.menuCta}>
              <Link href="/#full-menu" className="btn btn--secondary">
                Browse The Complete Menu
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      <FeaturedPizzaShowcase />
      <CraftoExperienceSection />

      <CraftoOurMenuSection />
      <CraftoStaggeredDeals />
      <CraftoCuisineQuoteSection />
      <CraftoOurStorySection />
      <CraftoAboutUsSection />
    </div>
  );
}
