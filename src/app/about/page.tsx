import Link from 'next/link';
import { ArrowRight, Clock, Instagram, Mail, MapPin, Phone, Scissors, ShieldCheck, Truck } from 'lucide-react';
import { BRAND } from '@/data/brand';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 border-b gold-hairline pb-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9c7442]">
            <Scissors className="h-4 w-4" />
            <span>Бидний тухай</span>
          </div>
          <h1 className="font-display mt-3 text-4xl font-semibold text-[#1a1715] sm:text-5xl">
            PRIVATE Barber &amp; Stylist Studio
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5c544b]">
            Private нь Улаанбаатар хотын хоёр байршилд үйл ажиллагаа явуулдаг мэргэжлийн барбер, стилистийн салон бөгөөд өдөр тутмын хэрэглээнд хамгийн сайн үр дүн үзүүлсэн үс хэлбэржүүлэлт, арчилгааны шилмэл бүтээгдэхүүнүүдийг онлайнаар хүргэдэг.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#1a1715] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#9c7442]"
            >
              <span>Бүтээгдэхүүн үзэх</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/products?discount=true"
              className="inline-flex items-center gap-2 rounded-full border gold-hairline bg-white px-5 py-3 text-xs font-semibold text-[#7d5b31] hover:border-[#9c7442]"
            >
              <span>Хямдралтай бараа</span>
            </Link>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border gold-hairline bg-white p-5 shadow-sm">
              <p className="font-display text-4xl font-semibold text-[#9c7442]">2</p>
              <p className="mt-1 text-xs text-[#6b635a]">Улаанбаатар салбар</p>
            </div>
            <div className="rounded-2xl border gold-hairline bg-white p-5 shadow-sm">
              <p className="font-display text-4xl font-semibold text-[#9c7442]">24–48ц</p>
              <p className="mt-1 text-xs text-[#6b635a]">Хүргэлтийн хугацаа</p>
            </div>
            <div className="rounded-2xl border gold-hairline bg-white p-5 shadow-sm">
              <p className="font-display text-4xl font-semibold text-[#9c7442]">0₮</p>
              <p className="mt-1 text-xs text-[#6b635a]">Салоноос очиж авах</p>
            </div>
            <div className="rounded-2xl border gold-hairline bg-white p-5 shadow-sm">
              <p className="font-display text-4xl font-semibold text-[#9c7442]">100%</p>
              <p className="mt-1 text-xs text-[#6b635a]">QPay &amp; eBarimt</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border gold-hairline bg-white p-6 shadow-sm">
          <Scissors className="h-5 w-5 text-[#9c7442]" />
          <h2 className="mt-3.5 text-base font-semibold text-[#1a1715]">
            Стилистүүдийн шалгарсан сонголт
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6b635a]">
            Салонд өдөр тутам хэрэглэгддэг, баталгаатай үс хэлбэржүүлэлт ба арчилгааны бүтээгдэхүүнүүд.
          </p>
        </div>
        <div className="rounded-2xl border gold-hairline bg-white p-6 shadow-sm">
          <Truck className="h-5 w-5 text-[#9c7442]" />
          <h2 className="mt-3.5 text-base font-semibold text-[#1a1715]">
            Шуурхай хүргэлт
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6b635a]">
            {BRAND.deliveryNote}
          </p>
        </div>
        <div className="rounded-2xl border gold-hairline bg-white p-6 shadow-sm">
          <ShieldCheck className="h-5 w-5 text-[#9c7442]" />
          <h2 className="mt-3.5 text-base font-semibold text-[#1a1715]">
            QPay &amp; eBarimt баталгаатай
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6b635a]">
            Бүх банкны QPay апп-аар төлж, хувь хүн болон байгууллагын НӨАТ-ын баримт шууд авна.
          </p>
        </div>
      </div>

      <h2 className="font-display mt-14 text-3xl font-semibold text-[#1a1715]">
        Манай салбарууд
      </h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {BRAND.locations.map((loc) => (
          <div
            key={loc.id}
            className="rounded-2xl border gold-hairline bg-white p-6 shadow-sm"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-[#9c7442]">
              {loc.district}
            </p>
            <h3 className="mt-1.5 text-lg font-semibold text-[#1a1715]">
              {loc.name}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#5c544b]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9c7442]" />
                <span>{loc.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#9c7442]" />
                <span>{loc.hours}</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border gold-hairline bg-white p-6 shadow-sm sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-[#1a1715]">
          Холбоо барих
        </h2>
        <div className="mt-4 grid gap-4 text-sm text-[#5c544b] sm:grid-cols-3">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="flex items-center gap-2.5 hover:text-[#1a1715]"
          >
            <Phone className="h-4 w-4 text-[#9c7442]" />
            <span>{BRAND.phone}</span>
          </a>
          <a
            href={`mailto:${BRAND.email}`}
            className="flex items-center gap-2.5 hover:text-[#1a1715]"
          >
            <Mail className="h-4 w-4 text-[#9c7442]" />
            <span>{BRAND.email}</span>
          </a>
          <div className="flex items-center gap-2.5">
            <Instagram className="h-4 w-4 text-[#9c7442]" />
            <span>{BRAND.instagramHandles.join(' · ')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
