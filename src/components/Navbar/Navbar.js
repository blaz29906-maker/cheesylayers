'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useCart } from '@/context/CartContext';
import s from './Navbar.module.css';

const NEW_NAV_LINKS = [
  { href: '/', label: 'HOME' },
  { href: '/about', label: 'ABOUT' },
  { href: '/menu', label: 'MENU' },
  { href: '/story', label: 'STORY' },
  { href: '/gallery', label: 'GALLERY' },
  { href: '/chefs', label: 'CHEFS' },
  { href: '/blog', label: 'BLOG' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const [hash, setHash] = useState('');
  const pathname = usePathname();
  const { toggleDrawer } = useCart();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const mobileOpen = mobileMenuPath === pathname;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const closeMobileMenu = () => setMobileMenuPath(null);
  const toggleMobileMenu = () =>
    setMobileMenuPath((current) => (current === pathname ? null : pathname));
    
  const isActiveLink = (href) => {
    const [basePath, rawHash] = href.split('#');
    const targetPath = basePath || '/';
    const targetHash = rawHash ? `#${rawHash}` : '';
    const homepageAnchors = ['#full-menu', '#full-deals'];

    if (!targetHash) {
      if (targetPath === '/') {
        return pathname === '/' && !homepageAnchors.includes(hash);
      }
      return pathname === targetPath;
    }
    return pathname === targetPath && hash === targetHash;
  };

  return (
    <header className={`${s.navbar} ${scrolled ? s.scrolled : ''}`}>
      <nav className={s.main}>

        <div className={s.inner}>
          
          <div className={`${s.rail} ${s.leftRail}`}>
            <Link href="/" className={s.logo} onClick={closeMobileMenu}>
              <div className={s.logoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/>
                  <line x1="6" y1="17" x2="18" y2="17"/>
                </svg>
              </div>
              <span className={s.logoText}>CHEESY LAYERS</span>
            </Link>
            <button className={s.dotBtn} aria-label="Toggle Side Menu">
              <span className={s.dotIcon}></span>
            </button>
          </div>

          <div className={s.centerNav}>
            <ul className={s.links}>
              {NEW_NAV_LINKS.map((link) => (
                <li key={link.href} className={s.linkItem}>
                  <Link
                    href={link.href}
                    className={`${s.link} ${isActiveLink(link.href) ? s.linkActive : ''}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${s.rail} ${s.rightRail}`}>
            <div className={s.actions}>
              <Link href="/menu" className={s.cta}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}>
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                ORDER NOW
              </Link>
              <button
                className={`${s.hamburger} ${mobileOpen ? s.active : ''}`}
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>

        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={s.mobileOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {NEW_NAV_LINKS.map((link, index) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
              >
                <Link href={link.href} className={s.mobileLink} onClick={closeMobileMenu}>
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
