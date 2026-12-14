export type DeliveryZoneId =
  | 'ub-center'
  | 'ub-countryside'
  | 'pickup-king-tower'
  | 'pickup-peace-ave';

export interface DeliveryZone {
  id: DeliveryZoneId;
  label: string;
  description: string;
  eta: string;
  feeMnt: number;
  requiresAddress: boolean;
}

export type OrderStatusId =
  | 'created'
  | 'paid'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusStep {
  id: OrderStatusId;
  label: string;
  description: string;
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-center',
    label: 'Улаанбаатар — Хотын төв',
    description: 'Хотын төвийн бүсэд хүргэлтээр очно',
    eta: '24–48 цаг',
    feeMnt: 5000,
    requiresAddress: true,
  },
  {
    id: 'ub-countryside',
    label: 'Улаанбаатар / Орон нутаг унаанд тавих',
    description: 'Захын дүүрэг болон орон нутгийн унаанд тавьж өгнө',
    eta: '24–48 цаг',
    feeMnt: 6000,
    requiresAddress: true,
  },
  {
    id: 'pickup-king-tower',
    label: 'Очиж авах — Кинг Товер салбар',
    description: 'ХУД, 17-р хороо, Кинг Товер 132-р байр',
    eta: 'Өдөр бүр 10:00–21:00',
    feeMnt: 0,
    requiresAddress: false,
  },
  {
    id: 'pickup-peace-ave',
    label: 'Очиж авах — Энхтайваны өргөн чөлөө',
    description: 'ЧД, 3-р хороо, Энхтайваны өргөн чөлөө 17/2 байр',
    eta: 'Өдөр бүр 10:00–21:00',
    feeMnt: 0,
    requiresAddress: false,
  },
];

export const ORDER_STATUS_STEPS: OrderStatusStep[] = [
  {
    id: 'created',
    label: 'Захиалга үүссэн',
    description: 'Таны захиалга системд амжилттай бүртгэгдлээ.',
  },
  {
    id: 'paid',
    label: 'Төлбөр баталгаажсан',
    description: 'QPay төлбөр амжилттай хийгдэж, eBarimt үүссэн.',
  },
  {
    id: 'packing',
    label: 'Бэлтгэж байна',
    description: 'Private салоны агуулахаас захиалгыг савлаж байна.',
  },
  {
    id: 'out_for_delivery',
    label: 'Хүргэлтэд гарсан',
    description: 'Хүргэлтийн ажилтан таны хаяг руу хөдөлсөн.',
  },
  {
    id: 'delivered',
    label: 'Хүргэгдсэн',
    description: 'Захиалга амжилттай хүлээлгэн өгөгдлөө.',
  },
];

export function getDeliveryZone(id: DeliveryZoneId): DeliveryZone {
  return DELIVERY_ZONES.find((z) => z.id === id) ?? DELIVERY_ZONES[0];
}
