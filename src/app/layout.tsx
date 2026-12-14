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
      <body className="relative min-h-screen overflow-x-hidden antialiased">
        <div
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#c89d66]/20 blur-3xl" />
          <div className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-[#3b82f6]/12 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#9c7442]/15 blur-3xl" />
        </div>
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
