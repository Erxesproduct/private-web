'use client';

import { useEffect, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';

export function ProductModal() {
  const { selectedProduct, setSelectedProduct, addToCart } = useStore();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [selectedProduct?.id]);

  if (!selectedProduct) return null;

  const images = selectedProduct.images;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={() => setSelectedProduct(null)}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border gold-hairline bg-[#151311] md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setSelectedProduct(null)}
          className="absolute right-4 top-4 z-10 rounded-full border gold-hairline bg-[#0c0b0a]/80 p-2 text-[#f6f1ea] hover:bg-[#c8a97e] hover:text-[#0c0b0a]"
          aria-label="Хаах"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="bg-[#1c1916] p-4">
          <div className="aspect-square overflow-hidden rounded-2xl bg-[#0c0b0a]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[activeImage] ?? images[0]}
              alt={selectedProduct.name}
              className="h-full w-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`h-16 w-16 overflow-hidden rounded-xl border-2 transition-colors ${
                    activeImage === idx
                      ? 'border-[#c8a97e]'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${selectedProduct.name} ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#c8a97e]">
            SKU: {selectedProduct.sku}
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#f6f1ea]">
            {selectedProduct.name}
          </h2>
          <p className="mt-1 text-sm text-[#a3998d]">{selectedProduct.subtitle}</p>
          <p className="mt-4 text-2xl font-semibold text-[#e2c8a0]">
            {formatMNT(selectedProduct.priceMnt)}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-[#cfc6ba]">
            {selectedProduct.description}
          </p>

          <ul className="mt-5 space-y-2">
            {selectedProduct.highlights.map((h) => (
              <li
                key={h}
                className="flex items-center gap-2 text-xs text-[#a3998d]"
              >
                <Check className="h-3.5 w-3.5 text-[#c8a97e]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => {
              addToCart(selectedProduct);
              setSelectedProduct(null);
            }}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c8a97e] px-6 py-3.5 text-sm font-semibold text-[#0c0b0a] transition-colors hover:bg-[#e2c8a0]"
          >
            <Plus className="h-4 w-4" />
            <span>Сагсанд нэмэх — {formatMNT(selectedProduct.priceMnt)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
