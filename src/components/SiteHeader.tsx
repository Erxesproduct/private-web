'use client';

import Link from 'next/link';
import { Phone, ShoppingBag } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

export function SiteHeader() {
  const { totalItems, setCartOpen } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b gold-hairline glass-panel">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[#c8a97e]/40 bg-[#1c1916]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div>
            <span className="font-display block text-xl font-semibold tracking-[0.22em] text-[#f6f1ea]">
              {BRAND.name}
            </span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#c8a97e]">
              Barber &amp; Hair Studio
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-[#a3998d] md:flex">
          <Link href="/" className="transition-colors hover:text-[#f6f1ea]">
            Нүүр
          </Link>
          <Link href="/products" className="transition-colors hover:text-[#f6f1ea]">
            Бүтээгдэхүүн
          </Link>
          <Link href="/about" className="transition-colors hover:text-[#f6f1ea]">
            Салбар &amp; Холбоо
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="hidden items-center gap-2 rounded-full border gold-hairline px-3.5 py-2 text-xs text-[#e2c8a0] transition-colors hover:border-[#c8a97e]/50 hover:bg-[#c8a97e]/10 sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{BRAND.phone}</span>
          </a>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#c8a97e] px-4 py-2 text-xs font-semibold text-[#0c0b0a] transition-colors hover:bg-[#e2c8a0]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Сагс</span>
            {totalItems > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0c0b0a] px-1.5 text-[10px] font-bold text-[#e2c8a0]">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
