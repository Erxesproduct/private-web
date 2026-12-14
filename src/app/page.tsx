'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const { addToCart } = useStore();

  const heroFeatured = PRODUCTS[0]; // Clay Wax Best Seller
  const visibleProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Editorial Hero */}
      <section className="relative border-b gold-hairline">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border gold-hairline bg-[#151311] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#e2c8a0]">
              <Sparkles className="h-3.5 w-3.5 text-[#c8a97e]" />
              <span>{BRAND.tagline}</span>
            </div>

            <h1 className="font-display mt-6 text-5xl font-semibold leading-[1.06] text-[#f6f1ea] sm:text-6xl lg:text-7xl">
              Стилистүүдийн сонголт — өдөр тутмын төгс хэв маяг.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#a3998d]">
              {BRAND.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#c8a97e] px-7 py-3.5 text-sm font-semibold text-[#0c0b0a] transition-colors hover:bg-[#e2c8a0]"
              >
                <span>Бүтээгдэхүүн үзэх</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border gold-hairline px-6 py-3.5 text-sm font-medium text-[#f6f1ea] transition-colors hover:border-[#c8a97e]/50 hover:bg-[#151311]"
              >
                <span>Салоны хаяг</span>
              </Link>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t gold-hairline pt-6 text-xs text-[#a3998d]">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#c8a97e]" />
                <span>24–48 цагт хүргэлт</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#c8a97e]" />
                <span>QPay &amp; eBarimt</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#c8a97e]" />
                <span>УБ 2 салбартай</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border gold-hairline bg-[#151311] p-4 shadow-2xl">
              <div className="aspect-[4/4] overflow-hidden rounded-2xl bg-[#1c1916]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroFeatured.images[0]}
                  alt={heroFeatured.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 px-2 pb-2">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#c8a97e]">
                    №1 Best Seller
                  </p>
                  <p className="font-display text-2xl font-semibold text-[#f6f1ea]">
                    {heroFeatured.name}
                  </p>
                  <p className="text-sm text-[#e2c8a0]">
                    {formatMNT(heroFeatured.priceMnt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(heroFeatured)}
                  className="rounded-full bg-[#c8a97e] px-5 py-2.5 text-xs font-semibold text-[#0c0b0a] transition-colors hover:bg-[#e2c8a0]"
                >
                  Сагслах
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#c8a97e]">
              Private Shop
            </p>
            <h2 className="font-display mt-2 text-4xl font-semibold text-[#f6f1ea]">
              Шилмэл бүтээгдэхүүнүүд
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[#c8a97e] text-[#0c0b0a]'
                    : 'border gold-hairline bg-[#151311] text-[#a3998d] hover:text-[#f6f1ea]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Studios Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-3xl border gold-hairline bg-[#151311] p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#c8a97e]">
              Салоноос очиж авах — 0₮
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#f6f1ea] sm:text-4xl">
              Улаанбаатар хотын 2 салбар
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#a3998d]">
              Захиалгаа онлайнаар баталгаажуулаад хүргэлтээр авах, эсвэл Кинг Товер ба Энхтайваны өргөн чөлөө салбаруудаас үнэгүй ирж авах боломжтой.
            </p>
          </div>
          <div className="space-y-4">
            {BRAND.locations.map((loc) => (
              <div
                key={loc.id}
                className="rounded-2xl border gold-hairline bg-[#0c0b0a]/70 p-4"
              >
                <p className="text-sm font-semibold text-[#f6f1ea]">{loc.name}</p>
                <p className="mt-1 text-xs text-[#a3998d]">{loc.address}</p>
                <p className="mt-1 text-[11px] text-[#c8a97e]">{loc.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
