export type CategoryId = 'all' | 'styling' | 'hair-care' | 'tools';

export interface ProductCategory {
  id: CategoryId;
  name: string;
  englishName: string;
  description: string;
}

export interface Product {
  id: string;
  zochilId: number;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  priceMnt: number;
  originalPriceMnt?: number;
  discountPercent?: number;
  isBestSeller: boolean;
  inStock: boolean;
  images: string[];
  badge?: string;
  description: string;
  highlights: string[];
}

export interface BroadcastItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  date: string;
  href: string;
  cta: string;
}

export const BROADCASTS: BroadcastItem[] = [
  {
    id: 'winter-styling-sale',
    tag: 'Хямдрал',
    title: 'Хэлбэржүүлэлт ба Үс арчилгааны 20% хүртэлх онцгой хямдрал',
    summary:
      'Clay Wax, SeaSalt Spray, Curling Cream болон Hair Diffuser сэнс онлайнаар захиалахад шууд хямдралтай.',
    date: '2026.12.14',
    href: '/products?discount=true',
    cta: 'Хямдрал үзэх',
  },
  {
    id: 'salon-pickup-free',
    tag: 'Мэдэгдэл',
    title: 'Кинг Товер & Энхтайваны өргөн чөлөө салбаруудаас 0₮ очиж авах',
    summary:
      'Онлайнаар QPay төлбөрөө баталгаажуулаад өдөр бүр 10:00–21:00 хооронд хүлээлгүйгээр авч болно.',
    date: '2026.12.12',
    href: '/about',
    cta: 'Салбарын хаяг',
  },
  {
    id: 'express-ub-delivery',
    tag: 'Хүргэлт',
    title: 'Улаанбаатар хотын төвөөр 24–48 цагийн хүргэлт 5,000₮',
    summary:
      'Орон нутгийн унаанд тавих болон хотын захын хүргэлт 6,000₮. Захиалга бүрт eBarimt НӨАТ-ын баримт дагалдана.',
    date: '2026.12.10',
    href: '/products',
    cta: 'Захиалга хийх',
  },
];

export const CATEGORIES: ProductCategory[] = [
  {
    id: 'all',
    name: 'Бүгд',
    englishName: 'All Collection',
    description: 'Private салоны бүх шилмэл үс арчилгаа, хэлбэржүүлэлтийн бүтээгдэхүүнүүд.',
  },
  {
    id: 'styling',
    name: 'Хэлбэржүүлэлт',
    englishName: 'Hair Styling',
    description: 'Өдөр тутмын байгалийн төрхөөс эхлээд удаан барих мэргэжлийн хэлбэржүүлэлт.',
  },
  {
    id: 'hair-care',
    name: 'Үс арчилгаа',
    englishName: 'Hair Care',
    description: 'Чийгшүүлэх, гялалзуулах, долгион тодруулах мэргэжлийн тэжээлийн бүтээгдэхүүнүүд.',
  },
  {
    id: 'tools',
    name: 'Хэрэгсэл',
    englishName: 'Salon Tools',
    description: 'Гэрийн нөхцөлд салоны түвшний хэлбэр гаргах мэргэжлийн сэнс ба дагалдах хэрэгсэл.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'clay-wax',
    zochilId: 626804,
    sku: 'PRV-ST-001',
    name: 'Clay Wax',
    subtitle: 'Матт өнгөлгөөтэй, хүчтэй барилттай вакс',
    category: 'styling',
    priceMnt: 39900,
    originalPriceMnt: 46000,
    discountPercent: 13,
    isBestSeller: true,
    inStock: true,
    badge: 'Best Seller',
    images: ['https://cdn.zochil.shop/121ed9a0-d337-4a36-bc0d-5d14250cc7a1.jpg'],
    description:
      'Үсийг тослогтуулахгүйгээр байгалийн матт өнгөлгөө өгч, бүтэн өдрийн турш хэлбэрээ алдахгүй барина.',
    highlights: ['Strong Hold', 'Матт өнгөлгөө', 'Угаахад хялбар'],
  },
  {
    id: 'texture-powder',
    zochilId: 626806,
    sku: 'PRV-ST-002',
    name: 'Texture Powder',
    subtitle: 'Хөвсгөр хэмжээ, бүтэц нэмэгч нунтаг',
    category: 'styling',
    priceMnt: 30000,
    isBestSeller: true,
    inStock: true,
    badge: 'Best Seller',
    images: ['https://cdn.zochil.shop/613b4ce5-8722-48a9-afa9-1e709fc1c90c.jpg'],
    description:
      'Хуурай үсний угт цацаж хэрэглэхэд шууд хөвсгөр хэмжээ болон нарийн текстур үүсгэнэ.',
    highlights: ['Шууд уг өргөнө', 'Хөнгөн нунтаг', 'Дахин хэлбэржүүлэхэд хялбар'],
  },
  {
    id: 'seasalt-spray',
    zochilId: 626803,
    sku: 'PRV-ST-003',
    name: 'SeaSalt Spray',
    subtitle: 'Далайн давстай долгион үүсгэгч цацлага',
    category: 'styling',
    priceMnt: 39900,
    originalPriceMnt: 48000,
    discountPercent: 17,
    isBestSeller: true,
    inStock: true,
    badge: 'Best Seller',
    images: [
      'https://cdn.zochil.shop/e1feb0c2-a876-43a5-9743-a3a627a28266.jpg',
      'https://cdn.zochil.shop/f60802b6-9f1a-42cf-844c-32fab65c8e37.jpg',
    ],
    description:
      'Чийгтэй эсвэл хуурай үсэнд цацаж сэнсдэхэд байгалийн долгион, хөвсгөр суурь бүтцийг бий болгоно.',
    highlights: ['Pre-styler суурь', 'Байгалийн долгион', 'Наалдахгүй'],
  },
  {
    id: 'pomade',
    zochilId: 555420,
    sku: 'PRV-ST-004',
    name: 'Pomade',
    subtitle: 'Сонгодог гялалзсан хэлбэржүүлэгч помад',
    category: 'styling',
    priceMnt: 35000,
    isBestSeller: true,
    inStock: true,
    images: [
      'https://cdn.zochil.shop/3ceba3c5-db6f-4a94-b931-47eb7866ec06.jpg',
      'https://cdn.zochil.shop/02ee6653-125e-431e-a0fd-0c2d74831d3c.jpg',
    ],
    description:
      'Сонгодог самналт болон цэмцгэр хэв маягт зориулсан усан суурьтай помад.',
    highlights: ['Усан суурьтай', 'Цэвэрхэн гялалзалт', 'Уян хатан барилт'],
  },
  {
    id: 'curling-cream',
    zochilId: 933908,
    sku: 'PRV-HC-001',
    name: 'Curling Cream',
    subtitle: 'Долгион тодруулж чийгшүүлэх крем',
    category: 'hair-care',
    priceMnt: 42900,
    originalPriceMnt: 52000,
    discountPercent: 18,
    isBestSeller: true,
    inStock: true,
    images: ['https://cdn.zochil.shop/7116e534-a7ca-459f-8be7-db45816cf39e.jpg'],
    description:
      'Байгалийн буржгар болон химитэй үсний долгионыг тодруулж, арзайлтаас хамгаална.',
    highlights: ['Долгион тодруулна', 'Арзайлт багасгана', 'Зөөлөн барилт'],
  },
  {
    id: 'leave-in-conditioner',
    zochilId: 698484,
    sku: 'PRV-HC-002',
    name: 'Leave-in Conditioner',
    subtitle: 'Угаах шаардлагагүй гүн чийгшүүлэгч',
    category: 'hair-care',
    priceMnt: 42900,
    isBestSeller: true,
    inStock: true,
    images: ['https://cdn.zochil.shop/f37e52b6-2537-4497-8975-be245dfadb69.jpg'],
    description:
      'Угаасны дараа чийгтэй үсэнд түрхэж чийгшүүлэн, дулаан ба хуурайшилтаас хамгаална.',
    highlights: ['Угаах шаардлагагүй', 'Гүн чийгшил', 'Самналтыг хөнгөвчилнө'],
  },
  {
    id: 'spray-conditioner',
    zochilId: 627123,
    sku: 'PRV-HC-003',
    name: 'Цацдаг ангижруулагч',
    subtitle: 'Хөнгөн бүтэцтэй өдөр тутмын цацлага',
    category: 'hair-care',
    priceMnt: 39900,
    isBestSeller: true,
    inStock: true,
    images: ['https://cdn.zochil.shop/6b74062f-8fb0-493a-bb23-dd0952b9343b.jpg'],
    description:
      'Үсийг хурдан зөөлрүүлж, орооцолдохоос сэргийлэх өдөр тутмын хөнгөн ангижруулагч.',
    highlights: ['Жигд цацалт', 'Орооцолдол тайлна', 'Хүндрүүлэхгүй'],
  },
  {
    id: 'brightening-hair-oil',
    zochilId: 698483,
    sku: 'PRV-HC-004',
    name: 'Brightening Hair Oil',
    subtitle: 'Гялалзуулж тэжээл өгөх үсний тос',
    category: 'hair-care',
    priceMnt: 29900,
    originalPriceMnt: 36000,
    discountPercent: 17,
    isBestSeller: true,
    inStock: true,
    images: ['https://cdn.zochil.shop/1e85013c-0ea4-4fb1-bd9a-9ec894b46bf2.jpg'],
    description:
      'Үсний үзүүрийн хуурайшилтыг дарж, эрүүл гэрэлтсэн гялалзалт өгөх хөнгөн тос.',
    highlights: ['Хөнгөн шингэц', 'Үзүүрийн тэжээл', 'Эрүүл гялалзалт'],
  },
  {
    id: 'hair-diffuser-dryer',
    zochilId: 996456,
    sku: 'PRV-TL-001',
    name: 'Hair Diffuser Сэнс',
    subtitle: 'Долгион ба хөвсгөр хэв маягт зориулсан сэнс',
    category: 'tools',
    priceMnt: 150000,
    originalPriceMnt: 185000,
    discountPercent: 19,
    isBestSeller: true,
    inStock: true,
    badge: 'Pro Tool',
    images: ['https://cdn.zochil.shop/95e64c3b-3d3a-42a3-8fc0-4c60f3e13993.jpg'],
    description:
      'Диффузер хошуутай мэргэжлийн сэнс. Агаарын урсгалыг жигд тарааж долгионы хэлбэрийг хадгална.',
    highlights: ['Диффузер хошуу', 'Жигд дулаан', 'Салоны түвшин'],
  },
];

export const DISCOUNTED_PRODUCTS = PRODUCTS.filter(
  (p) => typeof p.originalPriceMnt === 'number' && p.originalPriceMnt > p.priceMnt,
);

export const SUGGESTED_PRODUCTS = PRODUCTS.filter((p) =>
  ['texture-powder', 'pomade', 'leave-in-conditioner', 'spray-conditioner'].includes(
    p.id,
  ),
);

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
