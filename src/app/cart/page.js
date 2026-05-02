'use client';

import Link from 'next/link';

import SectionReveal from '@/components/SectionReveal';
import { useCart } from '@/context/CartContext';
import { SITE_INFO } from '@/data/site';
import s from '../pages.module.css';

function formatCurrency(value) {
  return `Rs ${value.toLocaleString()}`;
}

export default function CartPage() {
  const { items, subtotal, removeItem, updateQuantity } = useCart();

  return (
    <div className={s.page}>
      <section className={s.hero}>
        <div className="container">
          <div className={s.heroShell}>
            <SectionReveal className={s.heroCopy}>
              <span className={s.eyebrow}>Your Cart</span>
              <h1 className={s.heroTitle}>Review the order before you confirm it.</h1>
              <p className={s.heroText}>
                Adjust quantities here, keep the meal tight, and head to checkout when
                the order looks right. If you prefer, you can still call directly.
              </p>
              <div className={s.heroActions}>
                <Link href="/#full-menu" className="btn btn--primary">
                  Add More Items
                </Link>
                <a href={SITE_INFO.phoneHref} className="btn btn--outline-white">
                  Call Instead
                </a>
              </div>
            </SectionReveal>

            <SectionReveal index={1} className={s.heroPanel}>
              <p className={s.panelLabel}>Cart snapshot</p>
              <div className={s.miniStatGrid}>
                <div className={s.miniStat}>
                  <strong>{items.length}</strong>
                  <span>Unique items</span>
                </div>
                <div className={s.miniStat}>
                  <strong>{formatCurrency(subtotal)}</strong>
                  <span>Current subtotal</span>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className={`section ${s.section}`}>
        <div className="container">
          {items.length === 0 ? (
            <SectionReveal className={s.emptyState}>
              <h2 className={s.emptyTitle}>Your cart is empty right now.</h2>
              <p className={s.emptyText}>
                Add a pizza, combo, or side first, then come back here to review the order.
              </p>
              <div className={s.cardActions} style={{ justifyContent: 'center' }}>
                <Link href="/#full-menu" className="btn btn--primary">
                  Browse Menu
                </Link>
                <Link href="/#full-deals" className="btn btn--secondary">
                  See Deals
                </Link>
              </div>
            </SectionReveal>
          ) : (
            <div className={s.cartLayout}>
              <SectionReveal>
                <div className={s.lineItems}>
                  {items.map((item) => (
                    <div key={item.cartId} className={s.lineItem}>
                      <div className={s.itemTop}>
                        <div>
                          <div className={s.itemName}>{item.name}</div>
                          <div className={s.itemMeta}>
                            {item.size ? `Size: ${item.size}` : 'Standard'} | {item.category}
                          </div>
                        </div>
                        <div className={s.itemTotal}>
                          {formatCurrency(item.price * item.quantity)}
                        </div>
                      </div>

                      <div className={s.itemControls}>
                        <div className={s.qtyControl}>
                          <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)}>
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)}>
                            +
                          </button>
                        </div>

                        <button
                          className={s.inlineButton}
                          onClick={() => removeItem(item.cartId)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionReveal>

              <SectionReveal index={1} className={`${s.card} ${s.summaryBox}`}>
                <h2 className={s.cardTitle}>Order summary</h2>
                <div className={s.summaryLine}>
                  <span>Items total</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className={s.summaryLine}>
                  <span>Delivery</span>
                  <span>Confirmed at checkout</span>
                </div>
                <div className={s.summaryTotal}>
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <p className={s.muted} style={{ marginTop: 16 }}>
                  Final confirmation happens over phone or WhatsApp before the order is prepared.
                </p>
                <div className={s.summaryActions}>
                  <Link href="/checkout" className="btn btn--primary">
                    Proceed to Checkout
                  </Link>
                  <a href={SITE_INFO.phoneHref} className="btn btn--secondary">
                    Call to Confirm
                  </a>
                </div>
              </SectionReveal>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
