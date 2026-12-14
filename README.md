# Private (`private.zochil.shop`)

Modern Next.js 15 e-commerce storefront for **Private** (Khangal Barber / Stylist & Hair Care Studio in Ulaanbaatar, Mongolia), integrated with **erxes 3.0**, **QPay**, **eBarimt**, and Ulaanbaatar / countryside delivery.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run typecheck
npm run build
npm run test:order
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure your erxes 3.0 credentials:

- `NEXT_PUBLIC_ERXES_API_URL`
- `NEXT_PUBLIC_ERXES_POS_TOKEN`
- `NEXT_PUBLIC_ERXES_QPAY_PAYMENT_ID`
- `NEXT_PUBLIC_ERXES_EBARIMT_ENABLED`
