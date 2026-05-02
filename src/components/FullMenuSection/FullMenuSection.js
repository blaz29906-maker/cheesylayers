'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';

import SectionReveal from '@/components/SectionReveal';
import { useCart } from '@/context/CartContext';
import { MENU_CATEGORIES, MENU_DATA } from '@/data/menu';
import menuStyles from '@/app/menu/menu.module.css';
import pageStyles from '@/app/page.module.css';

const defaultCategory = MENU_CATEGORIES[0].key;

const CATEGORY_DETAILS = {
  traditional: {
    collection: 'Core pizza line',
    audience: 'Classic pizza nights',
    note: 'House classics with four size tiers.',
  },
  signature: {
    collection: 'Signature selection',
    audience: 'Premium cravings',
    note: 'The high-ticket crusts and house specialties.',
  },
  appetizer: {
    collection: 'Starter bar',
    audience: 'Snack and side orders',
    note: 'Crunch, dips, wings, fries, and shareable bites.',
  },
  burgers: {
    collection: 'Stacked line',
    audience: 'Fast comfort picks',
    note: 'Sauced, stacked, and easy to pair with fries.',
  },
  pasta: {
    collection: 'Oven-baked corner',
    audience: 'Creamy comfort orders',
    note: 'Warm baked comfort with a rich cheese finish.',
  },
  drinks: {
    collection: 'Cold pairings',
    audience: 'Full meal pairing',
    note: 'Chilled add-ons for solo and family orders.',
  },
};

const TOTAL_MENU_ITEMS = Object.values(MENU_DATA).reduce(
  (total, category) => total + category.items.length,
  0,
);

const LOWEST_MENU_PRICE = Math.min(
  ...Object.values(MENU_DATA)
    .flatMap((category) => category.items)
    .flatMap((item) => item.sizes.map((size) => size.price))
    .filter((price) => typeof price === 'number'),
);

const boardVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
    },
  },
};

const ticketVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
};

function formatCurrency(value) {
  return typeof value === 'number' ? `Rs ${value.toLocaleString()}` : 'Ask us';
}

function getPrices(items) {
  return items
    .flatMap((item) => item.sizes.map((size) => size.price))
    .filter((price) => typeof price === 'number');
}

function getItemStartPrice(item) {
  const prices = item.sizes.map((size) => size.price).filter((price) => typeof price === 'number');
  return prices.length ? Math.min(...prices) : null;
}

function getShortName(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

function MenuArtwork({ item, categoryMeta, large = false }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className={`${menuStyles.artwork} ${large ? menuStyles.artworkLarge : ''}`}>
      {item.image && !imageFailed ? (
        // Menu images are optional and come from public assets.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt={item.name}
          className={menuStyles.artworkImage}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className={menuStyles.artworkFallback}>
          <span className={menuStyles.artworkEmoji} aria-hidden="true">
            {categoryMeta.icon}
          </span>
          <span className={menuStyles.artworkInitials}>{getShortName(item.name)}</span>
        </div>
      )}
    </div>
  );
}

function PremiumMenuTicket({ item, index, categoryMeta }) {
  const [selectedSize, setSelectedSize] = useState(0);
  const { addItem, items, removeItem } = useCart();
  const currentSize = item.sizes[selectedSize];
  const hasMultipleSizes = item.sizes.length > 1;
  const startPrice = getItemStartPrice(item);
  const isUnavailable = !currentSize?.price;
  const cartId = currentSize ? `${item.id}-${currentSize.label}` : null;
  const isInCart = Boolean(cartId && items.some((cartItem) => cartItem.cartId === cartId));
  const visibleSizes = hasMultipleSizes
    ? item.sizes
    : [
        {
          ...item.sizes[0],
          label: item.sizes[0]?.label || 'Standard',
        },
      ];

  const handleCartToggle = () => {
    if (!currentSize?.price) {
      return;
    }

    if (isInCart) {
      removeItem(cartId);
      return;
    }

    addItem(item, currentSize, 1);
  };

  const badge = item.tags?.includes('bestseller')
    ? 'Bestseller'
    : item.tags?.includes('new')
      ? 'New'
      : item.tags?.includes('popular')
        ? 'Popular'
        : `${String(index + 1).padStart(2, '0')}`;

  return (
    <motion.article
      className={menuStyles.ticket}
      variants={ticketVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <MenuArtwork item={item} categoryMeta={categoryMeta} />

      <div className={menuStyles.ticketCopy}>
        <div className={menuStyles.ticketTopline}>
          <span className={menuStyles.ticketBadge}>{badge}</span>
          <span className={menuStyles.ticketCategory}>{item.category}</span>
        </div>
        <h4 className={menuStyles.ticketName}>{item.name}</h4>
        <p className={menuStyles.ticketDesc}>{item.description}</p>
      </div>

      <div className={menuStyles.ticketSizes} aria-label={`${item.name} sizes`}>
        {visibleSizes.map((size, sizeIndex) => (
          <button
            key={`${item.id}-${size.label || 'standard'}-${sizeIndex}`}
            type="button"
            className={`${menuStyles.sizeChoice} ${
              selectedSize === sizeIndex ? menuStyles.sizeChoiceActive : ''
            } ${!hasMultipleSizes ? menuStyles.sizeChoiceLocked : ''}`}
            onClick={() => hasMultipleSizes && setSelectedSize(sizeIndex)}
            disabled={!hasMultipleSizes}
            aria-pressed={selectedSize === sizeIndex}
          >
            <span>{size.label || 'Standard'}</span>
            <strong>{formatCurrency(size.price)}</strong>
          </button>
        ))}
      </div>

      <div className={menuStyles.ticketAction}>
        <span className={menuStyles.ticketPrice}>
          <small>From</small>
          {formatCurrency(startPrice)}
        </span>
        <motion.button
          type="button"
          className={`${menuStyles.ticketButton} ${
            isInCart ? menuStyles.ticketButtonDone : ''
          } ${isUnavailable ? menuStyles.ticketButtonDisabled : ''}`}
          onClick={handleCartToggle}
          disabled={isUnavailable}
          whileTap={{ scale: 0.96 }}
          aria-label={`${isInCart ? 'Remove' : 'Add'} ${item.name} ${currentSize?.label || ''} ${isInCart ? 'from' : 'to'} cart`}
          aria-pressed={isInCart}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isUnavailable ? 'ask' : isInCart ? 'added' : 'add'}
              className={menuStyles.ticketButtonInner}
              initial={{ opacity: 0, y: 6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.92 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {isInCart && (
                <svg
                  className={menuStyles.ticketCheck}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              )}
              {isUnavailable ? 'Ask' : isInCart ? 'Done' : 'Add'}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.article>
  );
}

export default function FullMenuSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get('cat');
  const activeTab = MENU_DATA[requestedCategory] ? requestedCategory : defaultCategory;
  const currentCategory = MENU_DATA[activeTab];
  const currentDetails = CATEGORY_DETAILS[activeTab];
  const activeCategoryMeta = MENU_CATEGORIES.find((category) => category.key === activeTab);

  const categoryPrices = getPrices(currentCategory.items);
  const startingPrice = categoryPrices.length ? Math.min(...categoryPrices) : null;
  const premiumPrice = categoryPrices.length ? Math.max(...categoryPrices) : null;
  const multiSizeItems = useMemo(
    () => currentCategory.items.filter((item) => item.sizes.length > 1).length,
    [currentCategory.items],
  );

  const handleTabChange = (key) => {
    const href = key === defaultCategory ? '/#full-menu' : `/?cat=${key}#full-menu`;
    router.replace(href, { scroll: false });
  };

  return (
    <section id="full-menu" className={`section ${pageStyles.fullMenu}`}>
      <div className={pageStyles.fullMenuGlow} aria-hidden="true" />

      <div className="container">
        <SectionReveal className={pageStyles.fullMenuHeader}>
          <div className={pageStyles.fullMenuHeaderCopy}>
            <span className={pageStyles.fullMenuEyebrow}>Main Menu</span>
            <h2 className={pageStyles.fullMenuTitle}>Fresh favorites, served your way.</h2>
            <p className={pageStyles.fullMenuDesc}>
              Choose a category, pick a size, and build the order from the full Cheesy Layers
              lineup.
            </p>
          </div>

          <div className={pageStyles.fullMenuHeaderStats} aria-label="Menu highlights">
            <span className={pageStyles.fullMenuMetric}>
              <strong>{MENU_CATEGORIES.length}</strong>
              <span>Collections</span>
            </span>
            <span className={pageStyles.fullMenuMetric}>
              <strong>{TOTAL_MENU_ITEMS}</strong>
              <span>Items</span>
            </span>
            <span className={pageStyles.fullMenuMetric}>
              <strong>{formatCurrency(LOWEST_MENU_PRICE)}</strong>
              <span>Starts From</span>
            </span>
          </div>
        </SectionReveal>

        <SectionReveal className={menuStyles.menuStage}>
          <nav className={menuStyles.collectionRail} aria-label="Menu categories">
            {MENU_CATEGORIES.map((category) => {
              const categoryPricePoints = getPrices(MENU_DATA[category.key].items);
              const categoryStart = categoryPricePoints.length
                ? Math.min(...categoryPricePoints)
                : null;

              return (
                <button
                  key={category.key}
                  type="button"
                  className={`${menuStyles.collectionTab} ${
                    activeTab === category.key ? menuStyles.collectionTabActive : ''
                  }`}
                  onClick={() => handleTabChange(category.key)}
                >
                  <span className={menuStyles.collectionIcon} aria-hidden="true">
                    {category.icon}
                  </span>
                  <span className={menuStyles.collectionCopy}>
                    <strong>{category.label}</strong>
                    <span>{MENU_DATA[category.key].items.length} items</span>
                  </span>
                  <span className={menuStyles.collectionPrice}>{formatCurrency(categoryStart)}</span>
                  {activeTab === category.key && (
                    <motion.span
                      className={menuStyles.collectionGlow}
                      layoutId="premium-menu-active-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className={menuStyles.board}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={menuStyles.boardHeader}>
                <div className={menuStyles.boardHeaderCopy}>
                  <span className={menuStyles.boardEyebrow}>
                    {activeCategoryMeta.icon} {currentDetails.collection}
                  </span>
                  <h3 className={menuStyles.boardTitle}>{currentCategory.title}</h3>
                  <p className={menuStyles.boardDesc}>{currentDetails.note}</p>
                </div>

                <div className={menuStyles.boardStats} aria-label={`${currentCategory.title} summary`}>
                  <span>
                    <small>Starts</small>
                    <strong>{formatCurrency(startingPrice)}</strong>
                  </span>
                  <span>
                    <small>Top</small>
                    <strong>{formatCurrency(premiumPrice)}</strong>
                  </span>
                  <span>
                    <small>Sizes</small>
                    <strong>{multiSizeItems || 'Single'}</strong>
                  </span>
                </div>
              </div>

              <motion.div
                className={menuStyles.ticketBoard}
                variants={boardVariants}
                initial="hidden"
                animate="visible"
              >
                {currentCategory.items.map((item, index) => (
                  <PremiumMenuTicket
                    key={item.id}
                    item={item}
                    index={index}
                    categoryMeta={activeCategoryMeta}
                  />
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </SectionReveal>
      </div>
    </section>
  );
}
