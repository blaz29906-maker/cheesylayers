'use client';

import Link from 'next/link';

import SectionReveal from '@/components/SectionReveal';
import { useCart } from '@/context/CartContext';
import { DEALS_DATA } from '@/data/menu';
import { SITE_INFO } from '@/data/site';
import homeStyles from '@/app/page.module.css';
import pageStyles from '@/app/pages.module.css';

function formatCurrency(value) {
  return `Rs ${value.toLocaleString()}`;
}

export default function FullDealsSection() {
  const { addItem } = useCart();

  const handleAddDeal = (deal) => {
    addItem(
      {
        id: deal.id,
        name: deal.name,
        category: 'Deal',
        description: deal.description,
        sizes: [{ label: 'Deal', price: deal.price }],
        image: deal.image,
        tags: [],
      },
      { label: 'Deal', price: deal.price },
      1,
    );
  };

  return (
    <section id="full-deals" className={`section ${homeStyles.fullDeals}`}>
      <div className="container">
        <SectionReveal className={homeStyles.fullDealsHeader}>
          <span className={homeStyles.fullDealsEyebrow}>Deals Section</span>
          <h2 className={homeStyles.fullDealsTitle}>Loaded combos, right on the front page.</h2>
          <p className={homeStyles.fullDealsDesc}>
            Family bundles, snackable add-ons, and quick order picks now live on the homepage,
            so nobody has to jump to a separate deals page just to place a combo order.
          </p>
        </SectionReveal>

        <div className={pageStyles.dealGrid}>
          {DEALS_DATA.map((deal, index) => (
            <SectionReveal key={deal.id} index={index} className={`${pageStyles.card} ${pageStyles.dealCard}`}>
              <div className={pageStyles.dealHeader}>
                <span className={pageStyles.dealTag}>{deal.tag}</span>
                <span className={pageStyles.dealPrice}>{formatCurrency(deal.price)}</span>
              </div>

              <div>
                <h3 className={pageStyles.cardTitle}>{deal.name}</h3>
                <p className={pageStyles.muted}>{deal.description}</p>
              </div>

              <ul className={pageStyles.bulletList}>
                {deal.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className={pageStyles.cardActions}>
                <button type="button" className="btn btn--primary" onClick={() => handleAddDeal(deal)}>
                  Add Deal to Cart
                </button>
                <a href={SITE_INFO.phoneHref} className="btn btn--secondary">
                  Call Instead
                </a>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal index={DEALS_DATA.length}>
          <div className={homeStyles.fullDealsFooter}>
            <Link href="/#full-menu" className="btn btn--outline">
              Pair With Full Menu
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
