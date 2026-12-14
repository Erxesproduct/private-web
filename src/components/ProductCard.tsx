'use client';

import { Eye, Plus } from 'lucide-react';
import type { Product } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, setSelectedProduct } = useStore();
  const hasDiscount =
    typeof product.originalPriceMnt === 'number' &&
    product.originalPriceMnt > product.priceMnt;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border gold-hairline bg-white shadow-sm transition-all duration-300 hover:border-[#9c7442]/50 hover:shadow-md">
      <div className="relative h-52 overflow-hidden bg-[#f2ede4]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {hasDiscount && product.discountPercent && (
            <span className="rounded-full bg-[#9c7442] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              -{product.discountPercent}%
            </span>
          )}
          {product.badge && (
            <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1a1715] shadow-sm backdrop-blur-sm">
              {product.badge}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#1a1715] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-200 hover:bg-[#1a1715] hover:text-white group-hover:opacity-100"
          aria-label={`${product.name} дэлгэрэнгүй`}
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Үзэх</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="text-left"
        >
          <h3 className="font-display text-2xl font-semibold text-[#1a1715] transition-colors group-hover:text-[#9c7442]">
            {product.name}
          </h3>
        </button>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6b635a]">
          {product.subtitle}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            {hasDiscount && product.originalPriceMnt && (
              <span className="block text-xs text-[#9b9186] line-through">
                {formatMNT(product.originalPriceMnt)}
              </span>
            )}
            <span className="text-base font-bold text-[#1a1715]">
              {formatMNT(product.priceMnt)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1715] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9c7442]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Сагслах</span>
          </button>
        </div>
      </div>
    </article>
  );
}
