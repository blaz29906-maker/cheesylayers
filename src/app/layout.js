import { Bebas_Neue, Fraunces, Sora } from 'next/font/google';

import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import CartDrawer from '@/components/CartDrawer/CartDrawer';
import PagePreloader from '@/components/PagePreloader/PagePreloader';
import CustomCursor from '@/components/CustomCursor/CustomCursor';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  variable: '--font-accent-face',
  weight: '400',
  display: 'swap',
});

export const metadata = {
  title: 'Cheesy Layers Pizza | Bold pizza and comfort food in Chak Jhumra',
  description:
    'Cheesy Layers Pizza serves loaded crusts, rich sauces, burgers, fries, and family deals in Chak Jhumra.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${fraunces.variable} ${bebasNeue.variable}`}
    >
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        <CartProvider>
          <PagePreloader />
          <CustomCursor />
          <Navbar />
          <CartDrawer />
          <main style={{ paddingTop: 'var(--nav-height)' }}>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
