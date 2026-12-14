import Link from 'next/link';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t gold-hairline bg-[#0f0d0c]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-full border border-[#c8a97e]/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BRAND.logoUrl}
                alt={BRAND.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="font-display text-xl font-semibold tracking-[0.22em] text-[#f6f1ea]">
                {BRAND.name}
              </p>
              <p className="text-[11px] tracking-[0.18em] text-[#c8a97e]">
                {BRAND.domain}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#a3998d]">
            {BRAND.subtitle}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a97e]">
            Салбаруудын хаяг
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#a3998d]">
            {BRAND.locations.map((loc) => (
              <li key={loc.id} className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a97e]" />
                <div>
                  <p className="font-medium text-[#f6f1ea]">{loc.name}</p>
                  <p className="text-xs text-[#a3998d]">{loc.address}</p>
                  <p className="text-xs text-[#7d746a]">{loc.hours}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a97e]">
            Холбоо барих
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#a3998d]">
            <li>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#f6f1ea]"
              >
                <Phone className="h-4 w-4 text-[#c8a97e]" />
                <span>{BRAND.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#f6f1ea]"
              >
                <Mail className="h-4 w-4 text-[#c8a97e]" />
                <span>{BRAND.email}</span>
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Instagram className="h-4 w-4 text-[#c8a97e]" />
              <span>{BRAND.instagramHandles.join(' · ')}</span>
            </li>
          </ul>
          <div className="mt-6 flex gap-4 text-xs text-[#7d746a]">
            <Link href="/" className="hover:text-[#e2c8a0]">
              Нүүр
            </Link>
            <Link href="/about" className="hover:text-[#e2c8a0]">
              Бидний тухай
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t gold-hairline py-5 text-center text-xs text-[#7d746a]">
        © {new Date().getFullYear()} {BRAND.name} · Powered by erxes 3.0 · QPay &amp; eBarimt
      </div>
    </footer>
  );
}
