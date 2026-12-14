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
    <article className="group flex flex-col overflow-hidden rounded-2xl border gold-hairline bg-[#151311] transition-all duration-300 hover:border-[#c8a97e]/45 hover:bg-[#191613]">
      <div className="relative aspect-square overflow-hidden bg-[#1e1a17]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {hasDiscount && product.discountPercent && (
            <span className="rounded-full bg-[#c8a97e] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0c0b0a]">
              -{product.discountPercent}%
            </span>
          )}
          {product.badge && (
            <span className="rounded-full border border-[#c8a97e]/40 bg-[#0c0b0a]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e2c8a0] backdrop-blur-sm">
              {product.badge}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#c8a97e]/30 bg-[#0c0b0a]/80 px-3 py-1.5 text-xs text-[#f6f1ea] opacity-0 backdrop-blur-sm transition-all duration-200 hover:bg-[#c8a97e] hover:text-[#0c0b0a] group-hover:opacity-100"
          aria-label={`${product.name} дэлгэрэнгүй`}
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Үзэх</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="text-left"
        >
          <h3 className="font-display text-2xl font-semibold text-[#f6f1ea] transition-colors group-hover:text-[#e2c8a0]">
            {product.name}
          </h3>
        </button>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#a3998d]">
          {product.subtitle}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-5">
          <div>
            {hasDiscount && product.originalPriceMnt && (
              <span className="block text-xs text-[#7d746a] line-through">
                {formatMNT(product.originalPriceMnt)}
              </span>
            )}
            <span className="text-lg font-semibold text-[#f6f1ea]">
              {formatMNT(product.priceMnt)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#c8a97e] px-4 py-2 text-xs font-semibold text-[#0c0b0a] transition-colors hover:bg-[#e2c8a0]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Сагслах</span>
          </button>
        </div>
      </div>
    </article>
  );
}
