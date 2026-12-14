import { Clock, Instagram, Mail, MapPin, Phone, Scissors, ShieldCheck, Truck } from 'lucide-react';
import { BRAND } from '@/data/brand';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs uppercase tracking-[0.26em] text-[#c8a97e]">
        Бидний тухай
      </p>
      <h1 className="font-display mt-3 text-4xl font-semibold text-[#f6f1ea] sm:text-5xl">
        PRIVATE Barber &amp; Stylist Studio
      </h1>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#a3998d]">
        {BRAND.subtitle}
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border gold-hairline bg-[#151311] p-6">
          <Scissors className="h-6 w-6 text-[#c8a97e]" />
          <h2 className="mt-4 text-base font-semibold text-[#f6f1ea]">
            Стилистүүдийн шалгарсан сонголт
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#a3998d]">
            Салонд өдөр тутам хэрэглэгддэг, баталгаатай үс хэлбэржүүлэлт ба арчилгааны бүтээгдэхүүнүүд.
          </p>
        </div>
        <div className="rounded-2xl border gold-hairline bg-[#151311] p-6">
          <Truck className="h-6 w-6 text-[#c8a97e]" />
          <h2 className="mt-4 text-base font-semibold text-[#f6f1ea]">
            24–48 цагийн шуурхай хүргэлт
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#a3998d]">
            {BRAND.deliveryNote}
          </p>
        </div>
        <div className="rounded-2xl border gold-hairline bg-[#151311] p-6">
          <ShieldCheck className="h-6 w-6 text-[#c8a97e]" />
          <h2 className="mt-4 text-base font-semibold text-[#f6f1ea]">
            QPay &amp; eBarimt баталгаатай
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#a3998d]">
            Монголын бүх банкны QPay апп-аар төлж, хувь хүн болон байгууллагын НӨАТ-ын баримт шууд авна.
          </p>
        </div>
      </div>

      <h2 className="font-display mt-16 text-3xl font-semibold text-[#f6f1ea]">
        Манай салбарууд
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {BRAND.locations.map((loc) => (
          <div
            key={loc.id}
            className="rounded-2xl border gold-hairline bg-[#151311] p-6"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#c8a97e]">
              {loc.district}
            </p>
            <h3 className="mt-2 text-lg font-semibold text-[#f6f1ea]">
              {loc.name}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#a3998d]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a97e]" />
                <span>{loc.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#c8a97e]" />
                <span>{loc.hours}</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border gold-hairline bg-[#151311] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-[#f6f1ea]">
          Холбоо барих
        </h2>
        <div className="mt-5 grid gap-4 text-sm text-[#a3998d] sm:grid-cols-3">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="flex items-center gap-2.5 hover:text-[#f6f1ea]"
          >
            <Phone className="h-4 w-4 text-[#c8a97e]" />
            <span>{BRAND.phone}</span>
          </a>
          <a
            href={`mailto:${BRAND.email}`}
            className="flex items-center gap-2.5 hover:text-[#f6f1ea]"
          >
            <Mail className="h-4 w-4 text-[#c8a97e]" />
            <span>{BRAND.email}</span>
          </a>
          <div className="flex items-center gap-2.5">
            <Instagram className="h-4 w-4 text-[#c8a97e]" />
            <span>{BRAND.instagramHandles.join(' · ')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
