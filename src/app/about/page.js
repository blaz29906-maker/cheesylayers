import PageHeader from '@/components/PageHeader/PageHeader';
import SectionReveal from '@/components/SectionReveal';
import {
  ABOUT_PILLARS,
  REVIEWS,
  SERVICE_FEATURES,
} from '@/data/site';
import s from '../pages.module.css';

export default function AboutPage() {
  return (
    <div className={s.page}>
      <PageHeader title="About Us" eyebrow="Welcome To Restaurant" />

      <section className={`section ${s.section}`}>
        <div className="container">
          <div className={s.split}>
            <SectionReveal className={s.card}>
              <h2 className={s.subTitle}>A neighborhood pizza spot with a little extra drama.</h2>
              <p className={s.text}>
                The brand leans into loaded toppings, layered cheese, and menu choices
                that feel more exciting than a standard quick-service order. That means
                stuffed crusts, signature pies, combo deals, and enough variety to cover
                burgers, wings, fries, pasta, and drinks in one order.
              </p>
              <p className={s.text}>
                It is designed for people who want strong flavor without a complicated
                experience. Whether the order comes through the counter, over the phone,
                or through WhatsApp, the goal stays the same: warm food, clear service,
                and a meal that feels satisfying.
              </p>
            </SectionReveal>

            <SectionReveal index={1} className={`${s.card} ${s.cardAccent}`}>
              <h2 className={s.cardTitle}>What the brand keeps prioritizing</h2>
              <div className={s.list}>
                {ABOUT_PILLARS.map((pillar, index) => (
                  <div key={pillar.title} className={s.listItem}>
                    <div className={s.listIcon}>{index + 1}</div>
                    <div>
                      <div className={s.listHeading}>{pillar.title}</div>
                      <p className={s.muted}>{pillar.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className={`section ${s.section}`}>
        <div className="container">
          <SectionReveal>
            <h2 className="section__title">What makes the menu feel different</h2>
            <p className="section__subtitle">
              The experience is built around range, comfort, and repeat-order energy.
            </p>
          </SectionReveal>

          <div className={s.cardGrid}>
            {SERVICE_FEATURES.map((feature, index) => (
              <SectionReveal key={feature.title} index={index} className={s.card}>
                <h3 className={s.cardTitle}>{feature.title}</h3>
                <p className={s.muted}>{feature.text}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${s.section}`}>
        <div className="container">
          <SectionReveal>
            <h2 className="section__title">Customer voice</h2>
            <p className="section__subtitle">
              The strongest brand signal is that people keep reordering and recommending it.
            </p>
          </SectionReveal>

          <div className={s.quoteGrid}>
            {REVIEWS.map((review, index) => (
              <SectionReveal key={review.name} index={index} className={s.quoteCard}>
                <p className={s.quoteText}>&ldquo;{review.text}&rdquo;</p>
                <div className={s.quoteName}>{review.name}</div>
                <div className={s.quoteLabel}>{review.label}</div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
