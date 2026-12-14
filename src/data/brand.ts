export interface StudioLocation {
  id: string;
  name: string;
  district: string;
  address: string;
  hours: string;
}

export const BRAND = {
  name: 'PRIVATE',
  tagline: 'Барбер · Стилист · Мэргэжлийн үс арчилгаа',
  subtitle:
    'Улаанбаатар хотын Кинг Товер болон Энхтайваны өргөн чөлөөнд байрлах Private салоны албан ёсны онлайн дэлгүүр. Өдөр тутмын хэлбэржүүлэлт болон мэргэжлийн үс арчилгааны шилмэл бүтээгдэхүүнүүд.',
  domain: 'private.zochil.shop',
  logoUrl: 'https://cdn.zochil.shop/334a377e-e83a-46bd-8c2d-ae4e863ca876.jpg',
  phone: '9996-6269',
  phoneRaw: '+97699966269',
  email: 'khangalb03@gmail.com',
  facebookLabel: 'khangal barber / stylist',
  instagramHandles: ['@private.khangal', '@private.solongo'],
  deliveryNote: 'Хүргэлт 24–48 цагийн дотор хотын төвөөр 5,000₮, Улаанбаатар / орон нутаг унаанд тавих 6,000₮.',
  locations: [
    {
      id: 'king-tower',
      name: 'Private — Кинг Товер салбар',
      district: 'Хан-Уул дүүрэг',
      address: 'ХУД, 17-р хороо, Кинг Товер 132-р байр',
      hours: 'Өдөр бүр 10:00 – 21:00',
    },
    {
      id: 'peace-avenue',
      name: 'Private — Энхтайваны өргөн чөлөө салбар',
      district: 'Чингэлтэй дүүрэг',
      address: 'ЧД, 3-р хороо, Энхтайваны өргөн чөлөө 17/2 байр',
      hours: 'Өдөр бүр 10:00 – 21:00',
    },
  ] as StudioLocation[],
} as const;
