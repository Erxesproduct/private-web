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
  isBestSeller: boolean;
  inStock: boolean;
  images: string[];
  badge?: string;
  description: string;
  highlights: string[];
}

export const CATEGORIES: ProductCategory[] = [
  {
    id: 'all',
    name: 'Бүх бүтээгдэхүүн',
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
    isBestSeller: true,
    inStock: true,
    badge: 'Best Seller',
    images: ['https://cdn.zochil.shop/121ed9a0-d337-4a36-bc0d-5d14250cc7a1.jpg'],
    description:
      'Үсийг тослогтуулахгүйгээр байгалийн матт өнгөлгөө өгч, бүтэн өдрийн турш хэлбэрээ алдахгүй барина. Богино болон дунд урттай эрэгтэй, эмэгтэй аль ч тайралтад тохиромжтой.',
    highlights: ['Хүчтэй барилт (Strong Hold)', 'Байгалийн матт төгсгөл', 'Угаахад хялбар бүтэц'],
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
      'Хуурай үсний угт цацаж хэрэглэхэд шууд хөвсгөр хэмжээ (volume) болон нарийн текстур үүсгэнэ. Нарийн, сул үсийг хүндрүүлэхгүйгээр өдөржин өргөгдсөн хэвээр хадгална.',
    highlights: ['Шууд уг өргөх хөвсгөр эффект', 'Хүндрүүлэхгүй хөнгөн нунтаг', 'Гараараа дахин хэлбэржүүлэх боломжтой'],
  },
  {
    id: 'seasalt-spray',
    zochilId: 626803,
    sku: 'PRV-ST-003',
    name: 'SeaSalt Spray',
    subtitle: 'Далайн давстай долгион ба бүтэц үүсгэгч цацлага',
    category: 'styling',
    priceMnt: 39900,
    isBestSeller: true,
    inStock: true,
    badge: 'Best Seller',
    images: [
      'https://cdn.zochil.shop/e1feb0c2-a876-43a5-9743-a3a627a28266.jpg',
      'https://cdn.zochil.shop/f60802b6-9f1a-42cf-844c-32fab65c8e37.jpg',
    ],
    description:
      'Чийгтэй эсвэл хуурай үсэнд цацаж сэнсдэхэд байгалийн долгион, хөвсгөр суурь бүтцийг бий болгоно. Вакс эсвэл нунтаг түрхэхийн өмнөх суурь (pre-styler) болгон ашиглахад хамгийн тохиромжтой.',
    highlights: ['Pre-styler суурь цацлага', 'Байгалийн долгион & хэмжээ', 'Наалдахгүй хөнгөн найрлага'],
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
      'Цэмцгэр, сонгодог самналт болон slick-back, side-part хэв маягт зориулсан усан суурьтай помад. Зөөлөн гялалзсан өнгөлгөө өгч, үсийг хатууруулахгүйгээр цэгцтэй барина.',
    highlights: ['Усан суурьтай — амархан угаагдана', 'Цэвэрхэн сонгодог гялалзалт', 'Дунд зэргийн уян хатан барилт'],
  },
  {
    id: 'curling-cream',
    zochilId: 933908,
    sku: 'PRV-HC-001',
    name: 'Curling Cream',
    subtitle: 'Долгион тодруулж чийгшүүлэх крем',
    category: 'hair-care',
    priceMnt: 42900,
    isBestSeller: true,
    inStock: true,
    images: ['https://cdn.zochil.shop/7116e534-a7ca-459f-8be7-db45816cf39e.jpg'],
    description:
      'Байгалийн буржгар болон химитэй үсний долгионыг тодруулж, арзайлтаас хамгаалан зөөлөн уян хатан болгоно. Hair Diffuser сэнстэй хослуулан хэрэглэхэд хамгийн төгс үр дүн гарна.',
    highlights: ['Долгион тодруулагч тэжээлийн крем', 'Арзайлт (frizz) багасгана', 'Хатууруулахгүй зөөлөн барилт'],
  },
  {
    id: 'leave-in-conditioner',
    zochilId: 698484,
    sku: 'PRV-HC-002',
    name: 'Leave-in Conditioner',
    subtitle: 'Угаах шаардлагагүй гүн чийгшүүлэгч ангижруулагч',
    category: 'hair-care',
    priceMnt: 42900,
    isBestSeller: true,
    inStock: true,
    images: ['https://cdn.zochil.shop/f37e52b6-2537-4497-8975-be245dfadb69.jpg'],
    description:
      'Угаасны дараа чийгтэй үсэнд түрхэх угаах шаардлагагүй ангижруулагч. Үсний ширхэгийг гүн чийгшүүлж, самнахад амархан болгон сэнс болон орчны хуурайшилтаас хамгаална.',
    highlights: ['Угаах шаардлагагүй арчилгаа', 'Хуурай, гэмтэлтэй үсийг чийгшүүлнэ', 'Самналтыг хөнгөвчилнө'],
  },
  {
    id: 'spray-conditioner',
    zochilId: 627123,
    sku: 'PRV-HC-003',
    name: 'Цацдаг ангижруулагч',
    subtitle: 'Хөнгөн бүтэцтэй өдөр тутмын цацдаг ангижруулагч',
    category: 'hair-care',
    priceMnt: 39900,
    isBestSeller: true,
    inStock: true,
    images: ['https://cdn.zochil.shop/6b74062f-8fb0-493a-bb23-dd0952b9343b.jpg'],
    description:
      'Өглөө бүр хурдан хугацаанд үсийг зөөлрүүлж, орооцолдохоос сэргийлэх хөнгөн цацдаг ангижруулагч. Үсэнд жигд тархаж, нарийн ширхэгтэй үсийг хүндрүүлэхгүйгээр торгомсог болгоно.',
    highlights: ['Хурдан бөгөөд жигд цацалт', 'Орооцолдол тайлна', 'Өдөр тутмын хэрэглээнд тохиромжтой'],
  },
  {
    id: 'brightening-hair-oil',
    zochilId: 698483,
    sku: 'PRV-HC-004',
    name: 'Brightening Hair Oil',
    subtitle: 'Гялалзуулж тэжээл өгөх үсний тос',
    category: 'hair-care',
    priceMnt: 29900,
    isBestSeller: true,
    inStock: true,
    images: ['https://cdn.zochil.shop/1e85013c-0ea4-4fb1-bd9a-9ec894b46bf2.jpg'],
    description:
      'Үсний үзүүрийн салаалалт ба хуурайшилтыг дарж, эрүүл гэрэлтсэн гялалзалт өгөх хөнгөн тос. Хэлбэржүүлэлтийн эцсийн шатанд 1–2 дуслыг түрхэхэд хангалттай.',
    highlights: ['Тослогтуулахгүй хөнгөн шингэц', 'Үзүүрийн хуурайшилтыг дарна', 'Эрүүл гэрэлтсэн өнгөлгөө'],
  },
  {
    id: 'hair-diffuser-dryer',
    zochilId: 996456,
    sku: 'PRV-TL-001',
    name: 'Hair Diffuser Сэнс',
    subtitle: 'Долгион ба хөвсгөр хэв маягт зориулсан мэргэжлийн сэнс',
    category: 'tools',
    priceMnt: 150000,
    isBestSeller: true,
    inStock: true,
    badge: 'Pro Tool',
    images: ['https://cdn.zochil.shop/95e64c3b-3d3a-42a3-8fc0-4c60f3e13993.jpg'],
    description:
      'Салоны стилистүүдийн хэрэглэдэг диффузер хошуутай мэргэжлийн үсний сэнс. Агаарын урсгалыг жигд тарааж, долгионы хэлбэрийг эвдэлгүйгээр хурдан хатаана.',
    highlights: ['Диффузер хошуу дагалдана', 'Дулааны жигд тархалт', 'Буржгар болон долгиотой үсэнд төгс'],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
