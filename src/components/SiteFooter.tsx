'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BRAND } from '@/data/brand';

export function SiteFooter() {
  const [contact, setContact] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setSubscribed(true);
    setContact('');
  };

  return (
    <footer className="mt-20 border-t gold-hairline bg-[#0f0d0c]">
      {/* Top Broadcast / Newsletter Strip */}
      <div className="border-b gold-hairline bg-[#141210]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a97e]">
              Мэдэгдэл &amp; Хямдрал
            </p>
            <h3 className="font-display mt-1 text-2xl font-semibold text-[#f6f1ea]">
              Шинэ бараа, хямдралын мэдээллийг түрүүлж аваарай
            </h3>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>Бүртгэгдлээ. Урамшууллын мэдээллийг илгээх болно.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md items-center gap-2"
            >
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="И-мэйл эсвэл утасны дугаар..."
                className="w-full rounded-full border gold-hairline bg-[#0c0b0a] px-4 py-2.5 text-xs text-[#f6f1ea] placeholder:text-[#7d746a] focus:border-[#c8a97e] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#c8a97e] px-5 py-2.5 text-xs font-semibold text-[#0c0b0a] transition-colors hover:bg-[#e2c8a0]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Бүртгүүлэх</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main 4-column Footer */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Column 1: Brand & Trust */}
        <div>
          <Link href="/" className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-full border border-[#c8a97e]/45">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BRAND.logoUrl}
                alt={BRAND.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="font-display text-2xl font-semibold tracking-[0.2em] text-[#f6f1ea]">
                {BRAND.name}
              </p>
              <p className="text-[11px] text-[#c8a97e]">{BRAND.domain}</p>
            </div>
          </Link>
          <p className="mt-4 text-xs leading-relaxed text-[#a3998d]">
            Улаанбаатар хотын Private барбер, стилистийн салоны албан ёсны онлайн дэлгүүр.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border gold-hairline bg-[#151311] px-3 py-1 text-[#e2c8a0]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#c8a97e]" />
              QPay
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border gold-hairline bg-[#151311] px-3 py-1 text-[#e2c8a0]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#c8a97e]" />
              eBarimt
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border gold-hairline bg-[#151311] px-3 py-1 text-[#e2c8a0]">
              <Truck className="h-3.5 w-3.5 text-[#c8a97e]" />
              24–48ц хүргэлт
            </span>
          </div>
        </div>

        {/* Column 2: Product Shortcuts */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a97e]">
            Бүтээгдэхүүн
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-[#a3998d]">
            <li>
              <Link href="/products" className="transition-colors hover:text-[#f6f1ea]">
                Бүх бүтээгдэхүүн
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=styling"
                className="transition-colors hover:text-[#f6f1ea]"
              >
                Хэлбэржүүлэлт (Clay Wax, Powder, Spray)
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=hair-care"
                className="transition-colors hover:text-[#f6f1ea]"
              >
                Үс арчилгаа (Cream, Conditioner, Oil)
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=tools"
                className="transition-colors hover:text-[#f6f1ea]"
              >
                Хэрэгсэл (Hair Diffuser Сэнс)
              </Link>
            </li>
            <li>
              <Link
                href="/products?discount=true"
                className="font-medium text-[#e2c8a0] transition-colors hover:text-[#f6f1ea]"
              >
                Хямдралтай бүтээгдэхүүн
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Delivery & Info */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a97e]">
            Мэдээлэл &amp; Хүргэлт
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-[#a3998d]">
            <li>
              <Link href="/" className="transition-colors hover:text-[#f6f1ea]">
                Нүүр хуудас
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition-colors hover:text-[#f6f1ea]">
                Бидний тухай
              </Link>
            </li>
            <li className="pt-1 text-xs leading-relaxed text-[#8d8479]">
              Хотын төвөөр хүргэлт: <span className="text-[#f6f1ea]">5,000₮</span>
            </li>
            <li className="text-xs leading-relaxed text-[#8d8479]">
              УБ зах / Орон нутаг унаанд тавих: <span className="text-[#f6f1ea]">6,000₮</span>
            </li>
            <li className="text-xs leading-relaxed text-[#8d8479]">
              Салоноос очиж авах: <span className="text-[#e2c8a0]">Үнэгүй (0₮)</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Studios & Contact */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a97e]">
            Салбар &amp; Холбоо барих
          </h4>
          <ul className="mt-4 space-y-3 text-xs text-[#a3998d]">
            {BRAND.locations.map((loc) => (
              <li key={loc.id} className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c8a97e]" />
                <div>
                  <p className="font-medium text-[#f6f1ea]">{loc.name}</p>
                  <p>{loc.address}</p>
                </div>
              </li>
            ))}
            <li className="flex items-center gap-2 pt-1">
              <Clock className="h-3.5 w-3.5 text-[#c8a97e]" />
              <span>Өдөр бүр 10:00 – 21:00</span>
            </li>
            <li>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex items-center gap-2 transition-colors hover:text-[#f6f1ea]"
              >
                <Phone className="h-3.5 w-3.5 text-[#c8a97e]" />
                <span>{BRAND.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2 transition-colors hover:text-[#f6f1ea]"
              >
                <Mail className="h-3.5 w-3.5 text-[#c8a97e]" />
                <span>{BRAND.email}</span>
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="h-3.5 w-3.5 text-[#c8a97e]" />
              <span>{BRAND.instagramHandles.join(' · ')}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t gold-hairline">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-[#7d746a] sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {BRAND.name} Barber &amp; Stylist Studio. Бүх эрх хуулиар хамгаалагдсан.</p>
          <p>Powered by erxes 3.0 · QPay &amp; eBarimt</p>
        </div>
      </div>
    </footer>
  );
}
