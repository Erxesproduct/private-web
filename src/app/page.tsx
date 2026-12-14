'use client';

import Link from 'next/link';
import { ArrowRight, MapPin, Megaphone, Scissors, Tag } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { BROADCASTS, DISCOUNTED_PRODUCTS, PRODUCTS } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

export default function HomePage() {
  const { addToCart } = useStore();
  const heroFeatured = PRODUCTS[0];

  return (
    <div>
      {/* Hero */}
      <section className="border-b gold-hairline">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <h1 className="font-display text-5xl font-semibold leading-[1.06] text-[#f6f1ea] sm:text-6xl lg:text-7xl">
              Стилистүүдийн сонголт — өдөр тутмын төгс хэв маяг.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#a3998d]">
              Улаанбаатар хотын Private салоны мэргэжлийн үс хэлбэржүүлэлт, арчилгааны албан ёсны онлайн дэлгүүр.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#c8a97e] px-7 py-3.5 text-sm font-semibold text-[#0c0b0a] transition-colors hover:bg-[#e2c8a0]"
              >
                <span>Бүх бүтээгдэхүүн</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?discount=true"
                className="inline-flex items-center gap-2 rounded-full border gold-hairline bg-[#151311] px-6 py-3.5 text-sm font-medium text-[#e2c8a0] transition-colors hover:border-[#c8a97e]/50"
              >
                <Tag className="h-4 w-4" />
                <span>Хямдралтай бараа</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border gold-hairline bg-[#151311] p-4 shadow-2xl">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#1c1916]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroFeatured.images[0]}
                  alt={heroFeatured.name}
                  className="h-full w-full object-cover"
                />
                {heroFeatured.discountPercent && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#c8a97e] px-3 py-1 text-xs font-bold text-[#0c0b0a]">
                    -{heroFeatured.discountPercent}%
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 px-2 pb-1">
                <div>
                  <p className="font-display text-2xl font-semibold text-[#f6f1ea]">
                    {heroFeatured.name}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#e2c8a0]">
                      {formatMNT(heroFeatured.priceMnt)}
                    </span>
                    {heroFeatured.originalPriceMnt && (
                      <span className="text-xs text-[#7d746a] line-through">
                        {formatMNT(heroFeatured.originalPriceMnt)}
                      </span>
                    )}
                  </div>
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

      {/* Broadcast / Announcements */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Megaphone className="h-5 w-5 text-[#c8a97e]" />
            <h2 className="font-display text-3xl font-semibold text-[#f6f1ea] sm:text-4xl">
              Мэдэгдэл &amp; Урамшуулал
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {BROADCASTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-2xl border gold-hairline bg-[#151311] p-6 transition-colors hover:border-[#c8a97e]/45"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-[#c8a97e]/15 px-3 py-1 font-semibold text-[#e2c8a0]">
                  {item.tag}
                </span>
                <span className="text-[#7d746a]">{item.date}</span>
              </div>
              <h3 className="mt-4 text-base font-semibold leading-snug text-[#f6f1ea]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#a3998d]">
                {item.summary}
              </p>
              <Link
                href={item.href}
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold text-[#e2c8a0] hover:text-[#f6f1ea]"
              >
                <span>{item.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Discounted Items */}
      <section className="border-y gold-hairline bg-[#110f0d]/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#f6f1ea] sm:text-4xl">
                Хямдралтай бүтээгдэхүүнүүд
              </h2>
              <p className="mt-1.5 text-sm text-[#a3998d]">
                Онлайн захиалгад үйлчлэх онцгой үнийн санал.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e2c8a0] hover:text-[#f6f1ea]"
            >
              <span>Бүх бүтээгдэхүүн үзэх ({PRODUCTS.length})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DISCOUNTED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border gold-hairline bg-[#151311] p-8 md:grid-cols-2 md:p-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a97e]">
              <Scissors className="h-4 w-4" />
              <span>Бидний тухай</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#f6f1ea] sm:text-4xl">
              PRIVATE Barber &amp; Stylist Studio
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#a3998d]">
              Private салон нь Улаанбаатар хотын Кинг Товер болон Энхтайваны өргөн чөлөөнд үйл ажиллагаа явуулдаг мэргэжлийн барбер, стилистийн студи юм. Бид салоны өдөр тутмын ажилд шалгарсан, үсэнд ээлтэй хэлбэржүүлэлт ба арчилгааны бүтээгдэхүүнүүдийг хэрэглэгчдэдээ шууд хүргэдэг.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 rounded-full border gold-hairline px-5 py-2.5 text-xs font-semibold text-[#e2c8a0] transition-colors hover:border-[#c8a97e] hover:bg-[#c8a97e]/10"
            >
              <span>Дэлгэрэнгүй унших</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {BRAND.locations.map((loc) => (
              <div
                key={loc.id}
                className="flex items-start gap-3 rounded-2xl border gold-hairline bg-[#0c0b0a]/75 p-5"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a97e]" />
                <div>
                  <p className="text-sm font-semibold text-[#f6f1ea]">{loc.name}</p>
                  <p className="mt-1 text-xs text-[#a3998d]">{loc.address}</p>
                  <p className="mt-1 text-xs text-[#c8a97e]">{loc.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
