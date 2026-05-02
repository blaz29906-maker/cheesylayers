'use client';

import Link from 'next/link';

import { SITE_INFO } from '@/data/site';
import s from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={s.footer}>
      {/* Food image hero band */}
      <div className={s.foodBand} aria-hidden="true">
        <img src="/footer-plate.png" alt="" className={s.foodImage} />
      </div>

      {/* 4 column info row */}
      <div className={s.infoBand}>
        <div className={`container ${s.infoInner}`}>
          <div className={s.infoCol}>
            <span className={s.infoIcon} aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </span>
            <h4 className={s.infoTitle}>About Restaurant</h4>
            <p className={s.infoLine}>Enjoy a wonderful cafe</p>
            <p className={s.infoLine}>dining experience</p>
          </div>

          <div className={s.infoCol}>
            <span className={s.infoIcon} aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
            </span>
            <h4 className={s.infoTitle}>Let&apos;s Talk</h4>
            <p className={s.infoLine}>Phone: {SITE_INFO.phoneDisplay}</p>
            <p className={s.infoLine}>Fax: 1-800-222-002</p>
          </div>

          <div className={s.infoCol}>
            <span className={s.infoIcon} aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </span>
            <h4 className={s.infoTitle}>Book a Table</h4>
            <p className={s.infoLine}>info@cheesylayers.com</p>
            <p className={s.infoLine}>hr@cheesylayers.com</p>
          </div>

          <div className={s.infoCol}>
            <span className={s.infoIcon} aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s7-6.16 7-11a7 7 0 1 0-14 0c0 4.84 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.6" />
              </svg>
            </span>
            <h4 className={s.infoTitle}>Contact Us</h4>
            <p className={s.infoLine}>{SITE_INFO.addressLines[0]}</p>
            <p className={s.infoLine}>{SITE_INFO.addressLines[1]}</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={s.bottom}>
        <div className={`container ${s.bottomInner}`}>
          <span className={s.copy}>
            © Copyright 2026 <Link href="/" className={s.copyLink}>{SITE_INFO.shortName}</Link>
          </span>

          <Link href="/" className={s.brandMark} aria-label={SITE_INFO.name}>
            <span className={s.brandLogo}>CL</span>
            <span className={s.brandText}>{SITE_INFO.shortName}</span>
          </Link>

          <div className={s.socials}>
            <a href={SITE_INFO.phoneHref} className={s.socialIcon} aria-label="Call">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </a>
            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className={s.socialIcon}
              aria-label="Instagram"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/></svg>
            </a>
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className={s.socialIcon}
              aria-label="WhatsApp"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.138.56 4.143 1.54 5.885L0 24l6.304-1.654A11.955 11.955 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.94 0-3.76-.556-5.305-1.517l-.38-.226-3.943 1.035 1.053-3.848-.248-.395A9.953 9.953 0 0 1 2 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
