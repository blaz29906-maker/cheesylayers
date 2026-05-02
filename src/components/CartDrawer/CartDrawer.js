'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';

import { useCart } from '@/context/CartContext';
import s from './CartDrawer.module.css';

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    setDrawer,
    itemCount,
    subtotal,
    removeItem,
    updateQuantity,
  } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            className={s.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawer(false)}
          />

          <motion.aside
            className={s.drawer}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            aria-label="Shopping cart"
          >
            <div className={s.header}>
              <div>
                <p className={s.eyebrow}>Order Review</p>
                <h2 className={s.title}>
                  Your Cart <span className={s.count}>({itemCount})</span>
                </h2>
              </div>

              <button
                type="button"
                className={s.close}
                onClick={() => setDrawer(false)}
                aria-label="Close cart"
              >
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {items.length === 0 ? (
              <div className={s.empty}>
                <div className={s.emptyBadge}>CL</div>
                <p className={s.emptyText}>Your cart is still empty.</p>
                <p className={s.emptyHint}>
                  Add a pizza, burger, or combo and it will appear here instantly.
                </p>
                <Link
                  href="/#full-menu"
                  className="btn btn--primary"
                  onClick={() => setDrawer(false)}
                >
                  Browse Menu
                </Link>
              </div>
            ) : (
              <>
                <div className={s.items}>
                  {items.map((item) => (
                    <motion.div
                      key={item.cartId}
                      className={s.item}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <div className={s.itemInfo}>
                        <div className={s.itemCategory}>{item.category}</div>
                        <h4 className={s.itemName}>{item.name}</h4>
                        <span className={s.itemMeta}>
                          {item.size ? `Size: ${item.size}` : 'Standard'} | Rs{' '}
                          {item.price.toLocaleString()}
                        </span>
                      </div>

                      <div className={s.itemActions}>
                        <div className={s.qty}>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                            className={s.qtyBtn}
                            aria-label={`Decrease quantity for ${item.name}`}
                          >
                            -
                          </button>
                          <span className={s.qtyNum}>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                            className={s.qtyBtn}
                            aria-label={`Increase quantity for ${item.name}`}
                          >
                            +
                          </button>
                        </div>

                        <span className={s.itemTotal}>
                          Rs {(item.price * item.quantity).toLocaleString()}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeItem(item.cartId)}
                          className={s.removeBtn}
                          aria-label={`Remove ${item.name}`}
                        >
                          Remove
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className={s.footer}>
                  <div className={s.subtotal}>
                    <span>Subtotal</span>
                    <span className={s.subtotalPrice}>Rs {subtotal.toLocaleString()}</span>
                  </div>

                  <p className={s.summaryNote}>
                    Final confirmation and delivery details are handled on checkout.
                  </p>

                  <Link
                    href="/cart"
                    className="btn btn--secondary"
                    onClick={() => setDrawer(false)}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    View Full Cart
                  </Link>
                  <Link
                    href="/checkout"
                    className="btn btn--primary"
                    onClick={() => setDrawer(false)}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    Proceed to Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
