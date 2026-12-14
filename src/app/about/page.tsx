import Link from 'next/link';
import { ArrowRight, Clock, Instagram, Mail, MapPin, Phone, Scissors, ShieldCheck, Truck } from 'lucide-react';
import { BRAND } from '@/data/brand';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 border-b gold-hairline pb-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a97e]">
            <Scissors className="h-4 w-4" />
            <span>Бидний тухай</span>
          </div>
          <h1 className="font-display mt-3 text-4xl font-semibold text-[#f6f1ea] sm:text-5xl">
            PRIVATE Barber &amp; Stylist Studio
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#a3998d]">
            Private нь Улаанбаатар хотын хоёр байршилд үйл ажиллагаа явуулдаг мэргэжлийн барбер, стилистийн салон бөгөөд өдөр тутмын хэрэглээнд хамгийн сайн үр дүн үзүүлсэн үс хэлбэржүүлэлт, арчилгааны шилмэл бүтээгдэхүүнүүдийг онлайнаар хүргэдэг.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#c8a97e] px-6 py-3 text-xs font-semibold text-[#0c0b0a] transition-colors hover:bg-[#e2c8a0]"
            >
              <span>Бүтээгдэхүүн үзэх</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/products?discount=true"
              className="inline-flex items-center gap-2 rounded-full border gold-hairline px-5 py-3 text-xs font-semibold text-[#e2c8a0] hover:border-[#c8a97e]"
            >
              <span>Хямдралтай бараа</span>
            </Link>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border gold-hairline bg-[#151311] p-5">
              <p className="font-display text-4xl font-semibold text-[#e2c8a0]">2</p>
              <p className="mt-1 text-xs text-[#a3998d]">Улаанбаатар салбар</p>
            </div>
            <div className="rounded-2xl border gold-hairline bg-[#151311] p-5">
              <p className="font-display text-4xl font-semibold text-[#e2c8a0]">24–48ц</p>
              <p className="mt-1 text-xs text-[#a3998d]">Хүргэлтийн хугацаа</p>
            </div>
            <div className="rounded-2xl border gold-hairline bg-[#151311] p-5">
              <p className="font-display text-4xl font-semibold text-[#e2c8a0]">0₮</p>
              <p className="mt-1 text-xs text-[#a3998d]">Салоноос очиж авах</p>
            </div>
            <div className="rounded-2xl border gold-hairline bg-[#151311] p-5">
              <p className="font-display text-4xl font-semibold text-[#e2c8a0]">100%</p>
              <p className="mt-1 text-xs text-[#a3998d]">QPay &amp; eBarimt</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border gold-hairline bg-[#151311] p-6">
          <Scissors className="h-5 w-5 text-[#c8a97e]" />
          <h2 className="mt-4 text-base font-semibold text-[#f6f1ea]">
            Стилистүүдийн шалгарсан сонголт
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#a3998d]">
            Салонд өдөр тутам хэрэглэгддэг, баталгаатай үс хэлбэржүүлэлт ба арчилгааны бүтээгдэхүүнүүд.
          </p>
        </div>
        <div className="rounded-2xl border gold-hairline bg-[#151311] p-6">
          <Truck className="h-5 w-5 text-[#c8a97e]" />
          <h2 className="mt-4 text-base font-semibold text-[#f6f1ea]">
            Шуурхай хүргэлт
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#a3998d]">
            {BRAND.deliveryNote}
          </p>
        </div>
        <div className="rounded-2xl border gold-hairline bg-[#151311] p-6">
          <ShieldCheck className="h-5 w-5 text-[#c8a97e]" />
          <h2 className="mt-4 text-base font-semibold text-[#f6f1ea]">
            QPay &amp; eBarimt баталгаатай
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#a3998d]">
            Бүх банкны QPay апп-аар төлж, хувь хүн болон байгууллагын НӨАТ-ын баримт шууд авна.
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
            <p className="text-xs uppercase tracking-[0.18em] text-[#c8a97e]">
              {loc.district}
            </p>
            <h3 className="mt-1.5 text-lg font-semibold text-[#f6f1ea]">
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
