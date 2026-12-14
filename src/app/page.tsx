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
      {/* Hero with distinct deep midnight-slate & warm bronze background */}
      <section className="relative overflow-hidden border-b border-[#c8a97e]/25 bg-gradient-to-br from-[#141720] via-[#1b202d] to-[#272019] text-[#f6f1ea]">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 22%, rgba(200, 169, 126, 0.22), transparent 46%), radial-gradient(circle at 86% 78%, rgba(99, 132, 185, 0.18), transparent 48%)',
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-14">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl font-semibold leading-[1.08] text-[#f8f5ef] sm:text-5xl lg:text-6xl">
              Стилистүүдийн сонголт — өдөр тутмын төгс хэв маяг.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#c6cbd6] sm:text-base">
              Улаанбаатар хотын Private салоны мэргэжлийн үс хэлбэржүүлэлт, арчилгааны албан ёсны онлайн дэлгүүр.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#c8a97e] px-6 py-3 text-sm font-semibold text-[#14161a] shadow-sm transition-colors hover:bg-[#e2c8a0]"
              >
                <span>Бүх бүтээгдэхүүн</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?discount=true"
                className="inline-flex items-center gap-2 rounded-full border border-[#c8a97e]/35 bg-white/10 px-5 py-3 text-sm font-medium text-[#f6f1ea] backdrop-blur-sm transition-colors hover:border-[#c8a97e] hover:bg-white/15"
              >
                <Tag className="h-4 w-4 text-[#e2c8a0]" />
                <span>Хямдралтай бараа</span>
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="w-full max-w-[235px] overflow-hidden rounded-2xl border border-white/15 bg-white/95 p-2.5 text-[#14161a] shadow-2xl shadow-black/35">
              <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#f8f9fc] to-[#eef0f5] p-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroFeatured.images[0]}
                  alt={heroFeatured.name}
                  className="h-full max-w-full rounded-lg object-contain"
                />
                {heroFeatured.discountPercent && (
                  <span className="absolute left-2 top-2 rounded-full bg-[#9c7442] px-2 py-0.5 text-[10px] font-bold text-white">
                    -{heroFeatured.discountPercent}%
                  </span>
                )}
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 px-1 pb-0.5">
                <div>
                  <p className="font-display text-lg font-semibold leading-tight text-[#14161a]">
                    {heroFeatured.name}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-[#9c7442]">
                      {formatMNT(heroFeatured.priceMnt)}
                    </span>
                    {heroFeatured.originalPriceMnt && (
                      <span className="text-[10px] text-[#8c93a0] line-through">
                        {formatMNT(heroFeatured.originalPriceMnt)}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(heroFeatured)}
                  className="rounded-full bg-[#14161a] px-3.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#9c7442]"
                >
                  Сагслах
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Broadcast / Announcements */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <Megaphone className="h-5 w-5 text-[#9c7442]" />
          <h2 className="font-display text-3xl font-semibold text-[#14161a] sm:text-4xl">
            Мэдэгдэл &amp; Урамшуулал
          </h2>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {BROADCASTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-2xl border gold-hairline bg-white/90 p-5 shadow-sm backdrop-blur-sm transition-all hover:border-[#9c7442]/50 hover:bg-white hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-[#f3eadc] px-3 py-0.5 font-semibold text-[#7d5b31]">
                  {item.tag}
                </span>
                <span className="text-[#7c8391]">{item.date}</span>
              </div>
              <h3 className="mt-3 text-base font-semibold leading-snug text-[#14161a]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5a606c]">
                {item.summary}
              </p>
              <Link
                href={item.href}
                className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-[#9c7442] hover:text-[#14161a]"
              >
                <span>{item.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Suggested Items */}
      <section className="border-y gold-hairline bg-white/45 py-12 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9c7442]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Стилистийн санал</span>
              </div>
              <h2 className="font-display mt-1 text-3xl font-semibold text-[#14161a] sm:text-4xl">
                Танд санал болгох бүтээгдэхүүнүүд
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7d5b31] hover:text-[#14161a]"
            >
              <span>Бүх бүтээгдэхүүн ({PRODUCTS.length})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SUGGESTED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Discounted Items */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#14161a] sm:text-4xl">
              Хямдралтай бүтээгдэхүүнүүд
            </h2>
            <p className="mt-1 text-sm text-[#5a606c]">
              Онлайн захиалгад үйлчлэх онцгой үнийн санал.
            </p>
          </div>
          <Link
            href="/products?discount=true"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7d5b31] hover:text-[#14161a]"
          >
            <span>Бүх хямдрал үзэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DISCOUNTED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* About Us */}
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-2 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border gold-hairline bg-white/90 p-7 shadow-sm backdrop-blur-sm md:grid-cols-2 md:p-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9c7442]">
              <Scissors className="h-4 w-4" />
              <span>Бидний тухай</span>
            </div>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#14161a] sm:text-4xl">
              PRIVATE Barber &amp; Stylist Studio
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4b5260]">
              Private салон нь Улаанбаатар хотын Кинг Товер болон Энхтайваны өргөн чөлөөнд үйл ажиллагаа явуулдаг мэргэжлийн барбер, стилистийн студи юм. Бид салоны өдөр тутмын ажилд шалгарсан, үсэнд ээлтэй хэлбэржүүлэлт ба арчилгааны бүтээгдэхүүнүүдийг хэрэглэгчдэдээ шууд хүргэдэг.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-2 rounded-full border gold-hairline bg-[#f4f6fa] px-5 py-2.5 text-xs font-semibold text-[#14161a] transition-colors hover:border-[#9c7442] hover:bg-[#14161a] hover:text-white"
            >
              <span>Дэлгэрэнгүй унших</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {BRAND.locations.map((loc) => (
              <div
                key={loc.id}
                className="flex items-start gap-3 rounded-2xl border gold-hairline bg-[#f7f8fb] p-4"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9c7442]" />
                <div>
                  <p className="text-sm font-semibold text-[#14161a]">{loc.name}</p>
                  <p className="mt-0.5 text-xs text-[#5a606c]">{loc.address}</p>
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
