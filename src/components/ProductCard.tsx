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
    <article className="group flex flex-col overflow-hidden rounded-2xl border gold-hairline bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9c7442]/50 hover:bg-white hover:shadow-md">
      <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-b from-[#f8f9fc] to-[#eef0f5] p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full max-w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1">
          {hasDiscount && product.discountPercent && (
            <span className="rounded-full bg-[#9c7442] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              -{product.discountPercent}%
            </span>
          )}
          {product.badge && (
            <span className="rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#14161a] shadow-sm">
              {product.badge}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#14161a] opacity-0 shadow-sm transition-all duration-200 hover:bg-[#14161a] hover:text-white group-hover:opacity-100"
          aria-label={`${product.name} дэлгэрэнгүй`}
        >
          <Eye className="h-3 w-3" />
          <span>Үзэх</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="text-left"
        >
          <h3 className="font-display text-xl font-semibold leading-tight text-[#14161a] transition-colors group-hover:text-[#9c7442]">
            {product.name}
          </h3>
        </button>
        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#5a606c]">
          {product.subtitle}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3.5">
          <div>
            {hasDiscount && product.originalPriceMnt && (
              <span className="block text-[11px] text-[#8c93a0] line-through">
                {formatMNT(product.originalPriceMnt)}
              </span>
            )}
            <span className="text-sm font-bold text-[#14161a]">
              {formatMNT(product.priceMnt)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1 rounded-full bg-[#14161a] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#9c7442]"
          >
            <Plus className="h-3 w-3" />
            <span>Сагслах</span>
          </button>
        </div>
      </div>
    </article>
  );
}
