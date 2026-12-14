import { BRAND } from '@/data/brand';

export default function HomePage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-xs uppercase tracking-[0.28em] text-[#c8a97e]">
        {BRAND.tagline}
      </p>
      <h1 className="font-display mt-4 max-w-3xl text-5xl font-semibold leading-tight text-[#f6f1ea] sm:text-6xl">
        Мэргэжлийн стилистүүдийн сонголт — өдөр тутмын төгс хэв маяг.
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a3998d]">
        {BRAND.subtitle}
      </p>
    </section>
  );
}
