'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Plus, Search, ShieldCheck, Sparkles, Tag, Truck } from 'lucide-react';
import {
  CATEGORIES,
  DISCOUNTED_PRODUCTS,
  PRODUCTS,
  SUGGESTED_PRODUCTS,
  type CategoryId,
} from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addToCart, setSelectedProduct } = useStore();

  const paramCat = searchParams.get('category') as CategoryId | null;
  const activeCategory: CategoryId =
    paramCat && ['all', 'styling', 'hair-care', 'tools'].includes(paramCat)
      ? paramCat
      : 'all';
  const onlyDiscounted = searchParams.get('discount') === 'true';

  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const updateFilter = (nextCat: CategoryId, nextDiscount: boolean) => {
    const params = new URLSearchParams();
    if (nextCat !== 'all') params.set('category', nextCat);
    if (nextDiscount) params.set('discount', 'true');
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : '/products');
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catOk = activeCategory === 'all' || p.category === activeCategory;
      const discountOk =
        !onlyDiscounted ||
        (typeof p.originalPriceMnt === 'number' && p.originalPriceMnt > p.priceMnt);
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catOk && discountOk && qOk;
    });

    if (sort === 'price-asc') {
      return [...list].sort((a, b) => a.priceMnt - b.priceMnt);
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => b.priceMnt - a.priceMnt);
    }
    return list;
  }, [activeCategory, onlyDiscounted, query, sort]);

  const spotlight = SUGGESTED_PRODUCTS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header + Right-side Featured Suggested Pick & Store Perks (fills free space) */}
      <div className="grid items-center gap-6 border-b gold-hairline pb-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h1 className="font-display text-4xl font-semibold text-[#1a1715] sm:text-5xl">
            {onlyDiscounted ? 'Хямдралтай бүтээгдэхүүн' : 'Бүтээгдэхүүний каталог'}
          </h1>
          <p className="mt-1.5 text-sm text-[#6b635a]">
            Нийт <span className="font-semibold text-[#1a1715]">{filtered.length}</span> бүтээгдэхүүн ·{' '}
            <span className="text-[#9c7442]">{DISCOUNTED_PRODUCTS.length} хямдралтай</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border gold-hairline bg-white px-3 py-1.5 text-[#5c544b]">
              <Truck className="h-3.5 w-3.5 text-[#9c7442]" />
              Хотын төв 5,000₮ · 24–48ц
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border gold-hairline bg-white px-3 py-1.5 text-[#5c544b]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#9c7442]" />
              Салоноос авах 0₮ · QPay &amp; eBarimt
            </span>
          </div>
        </div>

        {/* Right-side Suggested Item Spotlight */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-4 rounded-2xl border gold-hairline bg-white p-3.5 shadow-sm">
            <button
              type="button"
              onClick={() => setSelectedProduct(spotlight)}
              className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f2ede4]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={spotlight.images[0]}
                alt={spotlight.name}
                className="h-full w-full object-cover"
              />
            </button>
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9c7442]">
                <Sparkles className="h-3 w-3" />
                <span>Танд санал болгох</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(spotlight)}
                className="block truncate text-left font-display text-xl font-semibold text-[#1a1715] hover:text-[#9c7442]"
              >
                {spotlight.name}
              </button>
              <p className="truncate text-xs text-[#6b635a]">{spotlight.subtitle}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1.5">
              <span className="text-sm font-bold text-[#1a1715]">
                {formatMNT(spotlight.priceMnt)}
              </span>
              <button
                type="button"
                onClick={() => addToCart(spotlight)}
                className="inline-flex items-center gap-1 rounded-full bg-[#1a1715] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#9c7442]"
              >
                <Plus className="h-3 w-3" />
                <span>Сагслах</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-6 flex flex-col gap-4 rounded-2xl border gold-hairline bg-white/80 p-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateFilter(cat.id, onlyDiscounted)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                activeCategory === cat.id
                  ? 'bg-[#1a1715] text-white'
                  : 'border gold-hairline bg-[#f5f1ea] text-[#5c544b] hover:border-[#9c7442] hover:text-[#1a1715]'
              }`}
            >
              {cat.name}
            </button>
          ))}

          <button
            type="button"
            onClick={() => updateFilter(activeCategory, !onlyDiscounted)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              onlyDiscounted
                ? 'bg-[#9c7442] text-white'
                : 'border gold-hairline bg-[#f3eadc] text-[#7d5b31] hover:border-[#9c7442]'
            }`}
          >
            <Tag className="h-3.5 w-3.5" />
            <span>Хямдралтай</span>
          </button>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d8479]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Бүтээгдэхүүн хайх..."
              className="w-full rounded-full border gold-hairline bg-[#f5f1ea] py-2 pl-10 pr-4 text-xs text-[#1a1715] placeholder:text-[#8d8479] focus:border-[#9c7442] focus:bg-white focus:outline-none sm:w-56"
            />
          </div>
          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as 'featured' | 'price-asc' | 'price-desc')
            }
            className="rounded-full border gold-hairline bg-[#f5f1ea] px-4 py-2 text-xs text-[#1a1715] focus:border-[#9c7442] focus:bg-white focus:outline-none"
          >
            <option value="featured">Онцлох</option>
            <option value="price-asc">Үнэ: Багаас их</option>
            <option value="price-desc">Үнэ: Ихээс бага</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-12 rounded-2xl border gold-hairline bg-white py-14 text-center">
          <p className="text-sm text-[#6b635a]">
            Сонгосон шүүлтүүрт тохирох бүтээгдэхүүн олдсонгүй.
          </p>
        </div>
      )}

      {/* Suggested Items Section */}
      <section className="mt-16 border-t gold-hairline pt-12">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9c7442]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Танд санал болгох</span>
        </div>
        <h2 className="font-display mt-1 text-3xl font-semibold text-[#1a1715]">
          Хэрэглэгчдийн хамгийн их сонгодог
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SUGGESTED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#6b635a] sm:px-6 lg:px-8">
          Ачаалж байна...
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}
