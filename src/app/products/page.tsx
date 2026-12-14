'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, Tag } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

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

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b gold-hairline pb-7 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-4xl font-semibold text-[#f6f1ea] sm:text-5xl">
            {onlyDiscounted ? 'Хямдралтай бүтээгдэхүүн' : 'Бүтээгдэхүүний каталог'}
          </h1>
          <p className="mt-1.5 text-sm text-[#a3998d]">
            Нийт <span className="font-semibold text-[#f6f1ea]">{filtered.length}</span> бүтээгдэхүүн
          </p>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateFilter(cat.id, onlyDiscounted)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                activeCategory === cat.id
                  ? 'bg-[#c8a97e] text-[#0c0b0a]'
                  : 'border gold-hairline bg-[#151311] text-[#a3998d] hover:text-[#f6f1ea]'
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
                ? 'bg-[#e2c8a0] text-[#0c0b0a]'
                : 'border gold-hairline bg-[#151311] text-[#e2c8a0] hover:border-[#c8a97e]'
            }`}
          >
            <Tag className="h-3.5 w-3.5" />
            <span>Хямдралтай</span>
          </button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7d746a]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Хайх..."
              className="w-full rounded-full border gold-hairline bg-[#151311] py-2 pl-10 pr-4 text-xs text-[#f6f1ea] placeholder:text-[#7d746a] focus:border-[#c8a97e] focus:outline-none sm:w-52"
            />
          </div>
          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as 'featured' | 'price-asc' | 'price-desc')
            }
            className="rounded-full border gold-hairline bg-[#151311] px-4 py-2 text-xs text-[#f6f1ea] focus:border-[#c8a97e] focus:outline-none"
          >
            <option value="featured">Онцлох</option>
            <option value="price-asc">Үнэ: Багаас их</option>
            <option value="price-desc">Үнэ: Ихээс бага</option>
          </select>
        </div>
      </div>

      <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-14 rounded-2xl border gold-hairline bg-[#151311] py-14 text-center">
          <p className="text-sm text-[#a3998d]">
            Сонгосон шүүлтүүрт тохирох бүтээгдэхүүн олдсонгүй.
          </p>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#a3998d] sm:px-6 lg:px-8">
          Ачаалж байна...
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}
