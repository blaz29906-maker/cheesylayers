'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

import SectionReveal from '@/components/SectionReveal';
import { useCart } from '@/context/CartContext';
import { SITE_INFO } from '@/data/site';
import s from '../pages.module.css';

const paymentOptions = [
  'Cash on delivery',
  'Cash on pickup',
  'EasyPaisa on delivery',
];

function formatCurrency(value) {
  return `Rs ${value.toLocaleString()}`;
}

function buildOrderMessage({ items, subtotal, form }) {
  const lines = [
    'Hello Cheesy Layers Pizza,',
    '',
    'I would like to place this order:',
    '',
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.size || 'Standard'}) x${item.quantity} - ${formatCurrency(
          item.price * item.quantity
        )}`
    ),
    '',
    `Subtotal: ${formatCurrency(subtotal)}`,
    '',
    `Name: ${form.name || '-'}`,
    `Phone: ${form.phone || '-'}`,
    `Address: ${form.address || '-'}`,
    `Payment: ${form.payment || '-'}`,
    `Notes: ${form.notes || '-'}`,
  ];

  return lines.join('\n');
}

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    payment: paymentOptions[0],
    notes: '',
  });

  const whatsappLink = useMemo(() => {
    const message = buildOrderMessage({ items, subtotal, form });
    return `${SITE_INFO.whatsappHref}?text=${encodeURIComponent(message)}`;
  }, [form, items, subtotal]);

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  return (
    <div className={s.page}>
      <section className={s.hero}>
        <div className="container">
          <div className={s.heroShell}>
            <SectionReveal className={s.heroCopy}>
              <span className={s.eyebrow}>Checkout</span>
              <h1 className={s.heroTitle}>Send the order details and confirm in one step.</h1>
              <p className={s.heroText}>
                This checkout flow prepares your order summary, then hands it off through
                WhatsApp or a direct phone call for final confirmation.
              </p>
            </SectionReveal>

            <SectionReveal index={1} className={s.heroPanel}>
              <p className={s.panelLabel}>How it works</p>
              <div className={s.list}>
                <div>
                  <div className={s.listHeading}>1. Review the cart</div>
                  <p className={s.muted}>Make sure quantities and sizes are correct.</p>
                </div>
                <div>
                  <div className={s.listHeading}>2. Add contact details</div>
                  <p className={s.muted}>Include phone, address, and any order notes.</p>
                </div>
                <div>
                  <div className={s.listHeading}>3. Confirm on WhatsApp or call</div>
                  <p className={s.muted}>The restaurant confirms before preparing the order.</p>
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
              <h2 className={s.emptyTitle}>There is nothing to check out yet.</h2>
              <p className={s.emptyText}>
                Add items to the cart first, then come back here to send the order details.
              </p>
              <div className={s.cardActions} style={{ justifyContent: 'center' }}>
                <Link href="/#full-menu" className="btn btn--primary">
                  Browse Menu
                </Link>
                <Link href="/cart" className="btn btn--secondary">
                  View Cart
                </Link>
              </div>
            </SectionReveal>
          ) : (
            <div className={s.cartLayout}>
              <SectionReveal className={s.card}>
                <h2 className={s.cardTitle}>Customer details</h2>
                <p className={s.muted} style={{ marginBottom: 20 }}>
                  Fill in whatever is helpful. The details will be copied into the WhatsApp order message.
                </p>

                <div className={s.formGrid}>
                  <div className={s.field}>
                    <label className={s.label} htmlFor="name">
                      Name
                    </label>
                    <input
                      id="name"
                      className={s.input}
                      value={form.name}
                      onChange={updateField('name')}
                      placeholder="Your name"
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.label} htmlFor="phone">
                      Phone
                    </label>
                    <input
                      id="phone"
                      className={s.input}
                      value={form.phone}
                      onChange={updateField('phone')}
                      placeholder="03XX XXXXXXX"
                    />
                  </div>

                  <div className={s.fieldWide}>
                    <label className={s.label} htmlFor="address">
                      Delivery or pickup details
                    </label>
                    <input
                      id="address"
                      className={s.input}
                      value={form.address}
                      onChange={updateField('address')}
                      placeholder="House, street, area, landmarks, or pickup note"
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.label} htmlFor="payment">
                      Payment method
                    </label>
                    <select
                      id="payment"
                      className={s.select}
                      value={form.payment}
                      onChange={updateField('payment')}
                    >
                      {paymentOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={s.fieldWide}>
                    <label className={s.label} htmlFor="notes">
                      Order notes
                    </label>
                    <textarea
                      id="notes"
                      className={s.textarea}
                      value={form.notes}
                      onChange={updateField('notes')}
                      placeholder="Extra cheese, less spice, no onions, delivery instructions, and so on"
                    />
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal index={1} className={`${s.card} ${s.summaryBox}`}>
                <h2 className={s.cardTitle}>Order summary</h2>
                <div className={s.stack}>
                  {items.map((item) => (
                    <div key={item.cartId} className={s.summaryLine}>
                      <span>
                        {item.name} x{item.quantity}
                      </span>
                      <span>{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className={s.summaryTotal}>
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>

                <div className={s.summaryActions}>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--primary"
                  >
                    Send Order on WhatsApp
                  </a>
                  <a href={SITE_INFO.phoneHref} className="btn btn--secondary">
                    Confirm by Call
                  </a>
                  <Link href="/cart" className="btn btn--outline">
                    Back to Cart
                  </Link>
                </div>

                <div className={s.note} style={{ marginTop: 20 }}>
                  <div className={s.listHeading}>Heads up</div>
                  <p className={s.muted}>
                    Delivery charges, exact timing, and any unavailable items should be
                    confirmed in the WhatsApp chat or over the phone.
                  </p>
                </div>
              </SectionReveal>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
