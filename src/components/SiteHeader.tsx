import Link from 'next/link';
import { Phone, Sparkles } from 'lucide-react';
import { BRAND } from '@/data/brand';

export function SiteHeader() {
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
          <Link href="/about" className="transition-colors hover:text-[#f6f1ea]">
            Бидний тухай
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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c8a97e]/15 px-3 py-1.5 text-xs text-[#e2c8a0]">
            <Sparkles className="h-3.5 w-3.5" />
            erxes 3.0
          </span>
        </div>
      </div>
    </header>
  );
}
