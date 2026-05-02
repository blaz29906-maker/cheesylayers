import PageHeader from '@/components/PageHeader/PageHeader';
import SectionReveal from '@/components/SectionReveal';
import { SITE_INFO } from '@/data/site';
import s from '../pages.module.css';

export default function ContactPage() {
  return (
    <div className={s.page}>
      <PageHeader title="Contact Us" eyebrow="Delicious Food" />

      <section className={`section ${s.section}`}>
        <div className="container">
          <div className={s.contactGrid}>
            <SectionReveal className={s.card}>
              <h2 className={s.cardTitle}>Call us</h2>
              <p className={s.muted}>For quick confirmation, toppings, or combo guidance.</p>
              <a href={SITE_INFO.phoneHref} className={s.contactValue}>
                {SITE_INFO.phoneDisplay}
              </a>
            </SectionReveal>

            <SectionReveal index={1} className={s.card}>
              <h2 className={s.cardTitle}>WhatsApp</h2>
              <p className={s.muted}>Best for sending your order details in one message.</p>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className={s.contactValue}
              >
                Start WhatsApp Order
              </a>
            </SectionReveal>

            <SectionReveal index={2} className={s.card}>
              <h2 className={s.cardTitle}>Visit us</h2>
              <p className={s.muted}>Dine in, pick up, or confirm directions before you leave.</p>
              <span className={s.contactValue}>{SITE_INFO.addressLines.join(', ')}</span>
            </SectionReveal>

            <SectionReveal index={3} className={s.card}>
              <h2 className={s.cardTitle}>Hours</h2>
              <p className={s.muted}>Open throughout the week for lunch, dinner, and late cravings.</p>
              <span className={s.contactValue}>
                {SITE_INFO.hoursLabel}
                <br />
                {SITE_INFO.hoursValue}
              </span>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className={`section ${s.section}`}>
        <div className="container">
          <div className={s.split}>
            <SectionReveal className={s.card}>
              <h2 className={s.subTitle}>Need directions?</h2>
              <p className={s.text}>
                Use the map to find the shop, then call once you are nearby if you want
                to confirm pickup timing. It helps keep handoff smooth during busy hours.
              </p>
              <div className={s.cardActions}>
                <a
                  href={SITE_INFO.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary"
                >
                  Open in Maps
                </a>
                <a href={SITE_INFO.phoneHref} className="btn btn--secondary">
                  Call Before Pickup
                </a>
              </div>
            </SectionReveal>

            <SectionReveal index={1} className={s.card}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13545.456!2d72.968!3d31.573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDM0JzIyLjgiTiA3MsKwNTgnMDQuOCJF!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s"
                className={s.mapFrame}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                title="Cheesy Layers Pizza location"
              />
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
