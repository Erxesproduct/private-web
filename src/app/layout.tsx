import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductModal } from '@/components/ProductModal';
import { CartCheckoutDrawer } from '@/components/CartCheckoutDrawer';

const displayFont = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ['latin', 'cyrillic-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'PRIVATE — Барбер, Стилист & Үс арчилгааны дэлгүүр',
  description:
    'Private салоны албан ёсны онлайн дэлгүүр: Clay Wax, Texture Powder, SeaSalt Spray, Pomade, Curling Cream, Leave-in Conditioner, Hair Diffuser. QPay & eBarimt.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body className="antialiased">
        <StoreProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <ProductModal />
          <CartCheckoutDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
