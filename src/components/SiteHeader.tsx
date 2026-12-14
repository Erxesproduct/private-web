'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Home, Menu, ShoppingBag, Tag, X } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

interface NavItem {
  href: string;
  label: string;
  matchPath: string;
  matchCategory?: string;
  matchDiscount?: boolean;
  isHome?: boolean;
  isDiscount?: boolean;
}

const NAV_LINKS: NavItem[] = [
  { href: '/', label: 'Нүүр', matchPath: '/', isHome: true },
  { href: '/products', label: 'Бүх бараа', matchPath: '/products' },
  {
    href: '/products?category=styling',
    label: 'Хэлбэржүүлэлт',
    matchPath: '/products',
    matchCategory: 'styling',
  },
  {
    href: '/products?category=hair-care',
    label: 'Үс арчилгаа',
    matchPath: '/products',
    matchCategory: 'hair-care',
  },
  {
    href: '/products?category=tools',
    label: 'Хэрэгсэл',
    matchPath: '/products',
    matchCategory: 'tools',
  },
  {
    href: '/products?discount=true',
    label: 'Хямдрал',
    matchPath: '/products',
    matchDiscount: true,
    isDiscount: true,
  },
  { href: '/about', label: 'Бидний тухай', matchPath: '/about' },
];

function HeaderNav({ onLinkClick }: { onLinkClick?: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category');
  const currentDiscount = searchParams.get('discount') === 'true';

  const isItemActive = (item: NavItem) => {
    if (item.matchPath !== pathname) return false;
    if (pathname !== '/products') return true;
    if (item.matchDiscount) return currentDiscount;
    if (item.matchCategory) {
      return !currentDiscount && currentCategory === item.matchCategory;
    }
    return !currentCategory && !currentDiscount;
  };

  return (
    <>
      {NAV_LINKS.map((item) => {
        const active = isItemActive(item);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onLinkClick}
            aria-current={active ? 'page' : undefined}
            className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
              active
                ? 'bg-[#14161a] text-white shadow-sm ring-2 ring-[#9c7442]/45'
                : item.isDiscount
                  ? 'bg-[#9c7442]/15 text-[#7d5b31] hover:bg-[#9c7442]/25'
                  : 'text-[#474e5a] hover:bg-white/90 hover:text-[#14161a]'
            }`}
          >
            {item.isHome && (
              <Home
                className={`h-3.5 w-3.5 ${active ? 'text-[#e2c8a0]' : 'text-[#9c7442]'}`}
              />
            )}
            {item.isDiscount && (
              <Tag
                className={`h-3.5 w-3.5 ${active ? 'text-[#e2c8a0]' : 'text-[#9c7442]'}`}
              />
            )}
            <span>{item.label}</span>
            {active && (
              <span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-[#e2c8a0]" />
            )}
          </Link>
        );
      })}
    </>
  );
}

export function SiteHeader() {
  const { totalItems, setCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b gold-hairline glass-panel shadow-sm shadow-slate-900/5">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <div className="relative h-9 w-9 overflow-hidden rounded-full border border-[#9c7442]/45 bg-white shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <span className="font-display text-2xl font-semibold tracking-[0.22em] text-[#14161a]">
            {BRAND.name}
          </span>
        </Link>

        <nav
          aria-label="Үндсэн цэс"
          className="hidden items-center gap-1 lg:flex"
        >
          <Suspense fallback={null}>
            <HeaderNav />
          </Suspense>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#14161a] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#9c7442]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Сагс</span>
            {totalItems > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e2c8a0] px-1.5 text-[10px] font-bold text-[#14161a]">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex rounded-full border gold-hairline bg-white p-2 text-[#14161a] lg:hidden"
            aria-label="Цэс нээх"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t gold-hairline bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <div className="flex flex-wrap gap-2">
            <Suspense fallback={null}>
              <HeaderNav onLinkClick={() => setMobileOpen(false)} />
            </Suspense>
          </div>
        </nav>
      )}
    </header>
  );
}
