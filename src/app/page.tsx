'use client';

import Link from 'next/link';
import { ArrowRight, MapPin, Megaphone, Scissors, Sparkles, Tag } from 'lucide-react';
import { BRAND } from '@/data/brand';
import {
  BROADCASTS,
  DISCOUNTED_PRODUCTS,
  PRODUCTS,
  SUGGESTED_PRODUCTS,
} from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

export default function HomePage() {
  const { addToCart } = useStore();
  const heroFeatured = PRODUCTS[0];

  return (
    <div>
      {/* Hero with compact featured product image */}
      <section className="border-b gold-hairline bg-gradient-to-b from-[#efe9df] to-[#f5f1ea]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl font-semibold leading-[1.08] text-[#1a1715] sm:text-5xl lg:text-6xl">
              Стилистүүдийн сонголт — өдөр тутмын төгс хэв маяг.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5c544b] sm:text-base">
              Улаанбаатар хотын Private салоны мэргэжлийн үс хэлбэржүүлэлт, арчилгааны албан ёсны онлайн дэлгүүр.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#1a1715] px-6 py-3 text-sm font-semibold text-[#f5f1ea] transition-colors hover:bg-[#9c7442]"
              >
                <span>Бүх бүтээгдэхүүн</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?discount=true"
                className="inline-flex items-center gap-2 rounded-full border gold-hairline bg-white px-5 py-3 text-sm font-medium text-[#7d5b31] transition-colors hover:border-[#9c7442]"
              >
                <Tag className="h-4 w-4" />
                <span>Хямдралтай бараа</span>
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="w-full max-w-[280px] overflow-hidden rounded-2xl border gold-hairline bg-white p-3 shadow-lg shadow-[#9c7442]/10">
              <div className="relative h-48 overflow-hidden rounded-xl bg-[#f2ede4]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroFeatured.images[0]}
                  alt={heroFeatured.name}
                  className="h-full w-full object-cover"
                />
                {heroFeatured.discountPercent && (
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#9c7442] px-2.5 py-0.5 text-[10px] font-bold text-white">
                    -{heroFeatured.discountPercent}%
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 px-1 pb-1">
                <div>
                  <p className="font-display text-xl font-semibold text-[#1a1715]">
                    {heroFeatured.name}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-[#9c7442]">
                      {formatMNT(heroFeatured.priceMnt)}
                    </span>
                    {heroFeatured.originalPriceMnt && (
                      <span className="text-[11px] text-[#9b9186] line-through">
                        {formatMNT(heroFeatured.originalPriceMnt)}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(heroFeatured)}
                  className="rounded-full bg-[#1a1715] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9c7442]"
                >
                  Сагслах
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Broadcast / Announcements */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <Megaphone className="h-5 w-5 text-[#9c7442]" />
          <h2 className="font-display text-3xl font-semibold text-[#1a1715] sm:text-4xl">
            Мэдэгдэл &amp; Урамшуулал
          </h2>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {BROADCASTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-2xl border gold-hairline bg-white p-6 shadow-sm transition-all hover:border-[#9c7442]/50 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-[#f3eadc] px-3 py-1 font-semibold text-[#7d5b31]">
                  {item.tag}
                </span>
                <span className="text-[#8d8479]">{item.date}</span>
              </div>
              <h3 className="mt-3.5 text-base font-semibold leading-snug text-[#1a1715]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6b635a]">
                {item.summary}
              </p>
              <Link
                href={item.href}
                className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-[#9c7442] hover:text-[#1a1715]"
              >
                <span>{item.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Suggested Items */}
      <section className="border-y gold-hairline bg-[#ede6da]/75 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9c7442]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Стилистийн санал</span>
              </div>
              <h2 className="font-display mt-1 text-3xl font-semibold text-[#1a1715] sm:text-4xl">
                Танд санал болгох бүтээгдэхүүнүүд
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7d5b31] hover:text-[#1a1715]"
            >
              <span>Бүх бүтээгдэхүүн ({PRODUCTS.length})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SUGGESTED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Discounted Items */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#1a1715] sm:text-4xl">
              Хямдралтай бүтээгдэхүүнүүд
            </h2>
            <p className="mt-1 text-sm text-[#6b635a]">
              Онлайн захиалгад үйлчлэх онцгой үнийн санал.
            </p>
          </div>
          <Link
            href="/products?discount=true"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7d5b31] hover:text-[#1a1715]"
          >
            <span>Бүх хямдрал үзэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DISCOUNTED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* About Us */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border gold-hairline bg-white p-8 shadow-sm md:grid-cols-2 md:p-11">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9c7442]">
              <Scissors className="h-4 w-4" />
              <span>Бидний тухай</span>
            </div>
            <h2 className="font-display mt-2.5 text-3xl font-semibold text-[#1a1715] sm:text-4xl">
              PRIVATE Barber &amp; Stylist Studio
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#5c544b]">
              Private салон нь Улаанбаатар хотын Кинг Товер болон Энхтайваны өргөн чөлөөнд үйл ажиллагаа явуулдаг мэргэжлийн барбер, стилистийн студи юм. Бид салоны өдөр тутмын ажилд шалгарсан, үсэнд ээлтэй хэлбэржүүлэлт ба арчилгааны бүтээгдэхүүнүүдийг хэрэглэгчдэдээ шууд хүргэдэг.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 rounded-full border gold-hairline bg-[#f5f1ea] px-5 py-2.5 text-xs font-semibold text-[#1a1715] transition-colors hover:border-[#9c7442] hover:bg-[#9c7442] hover:text-white"
            >
              <span>Дэлгэрэнгүй унших</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-3.5">
            {BRAND.locations.map((loc) => (
              <div
                key={loc.id}
                className="flex items-start gap-3 rounded-2xl border gold-hairline bg-[#f8f5f0] p-4"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9c7442]" />
                <div>
                  <p className="text-sm font-semibold text-[#1a1715]">{loc.name}</p>
                  <p className="mt-0.5 text-xs text-[#6b635a]">{loc.address}</p>
                  <p className="mt-1 text-xs font-medium text-[#9c7442]">{loc.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
