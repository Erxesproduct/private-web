import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductModal } from '@/components/ProductModal';
import { CartCheckoutDrawer } from '@/components/CartCheckoutDrawer';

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
    <html lang="mn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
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
