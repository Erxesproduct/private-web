'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';

export default function ProductsPage() {
  const [category, setCategory] = useState<CategoryId>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catOk = category === 'all' || p.category === category;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (sort === 'price-asc') {
      return [...list].sort((a, b) => a.priceMnt - b.priceMnt);
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => b.priceMnt - a.priceMnt);
    }
    return list;
  }, [category, query, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b gold-hairline pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.26em] text-[#c8a97e]">
            Private Collection
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold text-[#f6f1ea] sm:text-5xl">
            Бүтээгдэхүүний каталог
          </h1>
        </div>
        <p className="text-sm text-[#a3998d]">
          Нийт <span className="font-semibold text-[#f6f1ea]">{filtered.length}</span> бүтээгдэхүүн
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                category === cat.id
                  ? 'bg-[#c8a97e] text-[#0c0b0a]'
                  : 'border gold-hairline bg-[#151311] text-[#a3998d] hover:text-[#f6f1ea]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7d746a]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Бүтээгдэхүүн хайх..."
              className="w-full rounded-full border gold-hairline bg-[#151311] py-2 pl-10 pr-4 text-xs text-[#f6f1ea] placeholder:text-[#7d746a] focus:border-[#c8a97e] focus:outline-none sm:w-56"
            />
          </div>
          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as 'featured' | 'price-asc' | 'price-desc')
            }
            className="rounded-full border gold-hairline bg-[#151311] px-4 py-2 text-xs text-[#f6f1ea] focus:border-[#c8a97e] focus:outline-none"
          >
            <option value="featured">Онцлох эрэмбэ</option>
            <option value="price-asc">Үнэ: Багаас их рүү</option>
            <option value="price-desc">Үнэ: Ихээс бага руу</option>
          </select>
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-16 rounded-2xl border gold-hairline bg-[#151311] py-16 text-center">
          <p className="text-sm text-[#a3998d]">
            Хайлтын нөхцөлд тохирох бүтээгдэхүүн олдсонгүй.
          </p>
        </div>
      )}
    </div>
  );
}
