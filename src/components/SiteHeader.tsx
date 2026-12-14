'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Menu, ShoppingBag, Tag, X } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { href: '/', label: 'Нүүр', isHome: true },
  { href: '/products', label: 'Бүх бараа' },
  { href: '/products?category=styling', label: 'Хэлбэржүүлэлт' },
  { href: '/products?category=hair-care', label: 'Үс арчилгаа' },
  { href: '/products?category=tools', label: 'Хэрэгсэл' },
  { href: '/products?discount=true', label: 'Хямдрал', isDiscount: true },
  { href: '/about', label: 'Бидний тухай' },
];

export function SiteHeader() {
  const { totalItems, setCartOpen } = useStore();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b gold-hairline glass-panel">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <div className="relative h-9 w-9 overflow-hidden rounded-full border border-[#9c7442]/45 bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <span className="font-display text-2xl font-semibold tracking-[0.22em] text-[#1a1715]">
            {BRAND.name}
          </span>
        </Link>

        <nav
          aria-label="Үндсэн цэс"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : item.href === '/about'
                  ? pathname === '/about'
                  : false;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                  item.isDiscount
                    ? 'bg-[#9c7442]/15 text-[#7d5b31] hover:bg-[#9c7442]/25'
                    : active
                      ? 'bg-[#1a1715] text-white'
                      : 'text-[#5c544b] hover:bg-white hover:text-[#1a1715]'
                }`}
              >
                {item.isHome && (
                  <Home
                    className={`h-3.5 w-3.5 ${active ? 'text-[#e2c8a0]' : 'text-[#9c7442]'}`}
                  />
                )}
                {item.isDiscount && <Tag className="h-3.5 w-3.5 text-[#9c7442]" />}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#1a1715] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9c7442]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Сагс</span>
            {totalItems > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e2c8a0] px-1.5 text-[10px] font-bold text-[#1a1715]">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex rounded-full border gold-hairline bg-white p-2 text-[#1a1715] lg:hidden"
            aria-label="Цэс нээх"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t gold-hairline bg-[#efe9df] px-4 py-3 lg:hidden">
          <div className="flex flex-wrap gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium ${
                  item.isDiscount
                    ? 'bg-[#9c7442]/15 text-[#7d5b31]'
                    : 'border gold-hairline bg-white text-[#1a1715]'
                }`}
              >
                {item.isHome && <Home className="h-3.5 w-3.5 text-[#9c7442]" />}
                {item.isDiscount && <Tag className="h-3.5 w-3.5 text-[#9c7442]" />}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
