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
    <footer className="mt-16 border-t gold-hairline bg-white/80 backdrop-blur-md">
      {/* Top Broadcast / Newsletter Strip */}
      <div className="border-b gold-hairline bg-slate-900/[0.03]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7d5b31]">
              Мэдэгдэл &amp; Хямдрал
            </p>
            <h3 className="font-display mt-1 text-2xl font-semibold text-[#1a1715]">
              Шинэ бараа, хямдралын мэдээллийг түрүүлж аваарай
            </h3>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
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
                className="w-full rounded-full border gold-hairline bg-white px-4 py-2.5 text-xs text-[#1a1715] placeholder:text-[#8d8479] focus:border-[#9c7442] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1a1715] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9c7442]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Бүртгүүлэх</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main 4-column Footer */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-full border border-[#9c7442]/45 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BRAND.logoUrl}
                alt={BRAND.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="font-display text-2xl font-semibold tracking-[0.2em] text-[#1a1715]">
                {BRAND.name}
              </p>
              <p className="text-[11px] text-[#7d5b31]">{BRAND.domain}</p>
            </div>
          </Link>
          <p className="mt-4 text-xs leading-relaxed text-[#5c544b]">
            Улаанбаатар хотын Private барбер, стилистийн салоны албан ёсны онлайн дэлгүүр.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border gold-hairline bg-white px-3 py-1 text-[#1a1715]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#9c7442]" />
              QPay
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border gold-hairline bg-white px-3 py-1 text-[#1a1715]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#9c7442]" />
              eBarimt
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border gold-hairline bg-white px-3 py-1 text-[#1a1715]">
              <Truck className="h-3.5 w-3.5 text-[#9c7442]" />
              24–48ц хүргэлт
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7d5b31]">
            Бүтээгдэхүүн
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-[#5c544b]">
            <li>
              <Link href="/products" className="transition-colors hover:text-[#1a1715]">
                Бүх бүтээгдэхүүн
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=styling"
                className="transition-colors hover:text-[#1a1715]"
              >
                Хэлбэржүүлэлт (Clay Wax, Powder, Spray)
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=hair-care"
                className="transition-colors hover:text-[#1a1715]"
              >
                Үс арчилгаа (Cream, Conditioner, Oil)
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=tools"
                className="transition-colors hover:text-[#1a1715]"
              >
                Хэрэгсэл (Hair Diffuser Сэнс)
              </Link>
            </li>
            <li>
              <Link
                href="/products?discount=true"
                className="font-semibold text-[#7d5b31] transition-colors hover:text-[#1a1715]"
              >
                Хямдралтай бүтээгдэхүүн
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7d5b31]">
            Мэдээлэл &amp; Хүргэлт
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-[#5c544b]">
            <li>
              <Link href="/" className="transition-colors hover:text-[#1a1715]">
                Нүүр хуудас
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition-colors hover:text-[#1a1715]">
                Бидний тухай
              </Link>
            </li>
            <li className="pt-1 text-xs leading-relaxed text-[#6b635a]">
              Хотын төвөөр хүргэлт: <span className="font-semibold text-[#1a1715]">5,000₮</span>
            </li>
            <li className="text-xs leading-relaxed text-[#6b635a]">
              УБ зах / Орон нутаг унаанд тавих:{' '}
              <span className="font-semibold text-[#1a1715]">6,000₮</span>
            </li>
            <li className="text-xs leading-relaxed text-[#6b635a]">
              Салоноос очиж авах:{' '}
              <span className="font-semibold text-[#7d5b31]">Үнэгүй (0₮)</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7d5b31]">
            Салбар &amp; Холбоо барих
          </h4>
          <ul className="mt-4 space-y-3 text-xs text-[#5c544b]">
            {BRAND.locations.map((loc) => (
              <li key={loc.id} className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9c7442]" />
                <div>
                  <p className="font-semibold text-[#1a1715]">{loc.name}</p>
                  <p>{loc.address}</p>
                </div>
              </li>
            ))}
            <li className="flex items-center gap-2 pt-1">
              <Clock className="h-3.5 w-3.5 text-[#9c7442]" />
              <span>Өдөр бүр 10:00 – 21:00</span>
            </li>
            <li>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex items-center gap-2 transition-colors hover:text-[#1a1715]"
              >
                <Phone className="h-3.5 w-3.5 text-[#9c7442]" />
                <span>{BRAND.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2 transition-colors hover:text-[#1a1715]"
              >
                <Mail className="h-3.5 w-3.5 text-[#9c7442]" />
                <span>{BRAND.email}</span>
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="h-3.5 w-3.5 text-[#9c7442]" />
              <span>{BRAND.instagramHandles.join(' · ')}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t gold-hairline">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-[#6b635a] sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {BRAND.name} Barber &amp; Stylist Studio. Бүх эрх хуулиар хамгаалагдсан.</p>
          <p>Powered by erxes 3.0 · QPay &amp; eBarimt</p>
        </div>
      </div>
    </footer>
  );
}
