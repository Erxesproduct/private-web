'use client';

import { CheckCircle2, QrCode, Smartphone } from 'lucide-react';
import type { QPayInvoice } from '@/lib/qpay';
import { formatMNT } from '@/lib/erxes';

interface QPayPanelProps {
  invoice: QPayInvoice;
  onConfirmPayment: () => void;
}

function buildQrCells(seedText: string): boolean[] {
  const size = 15;
  const cells = new Array<boolean>(size * size).fill(false);
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const inTopLeft = r < 5 && c < 5;
      const inTopRight = r < 5 && c >= size - 5;
      const inBottomLeft = r >= size - 5 && c < 5;

      if (inTopLeft || inTopRight || inBottomLeft) {
        const lr = r >= size - 5 ? r - (size - 5) : r;
        const lc = c >= size - 5 ? c - (size - 5) : c;
        const border = lr === 0 || lr === 4 || lc === 0 || lc === 4;
        const center = lr === 2 && lc === 2;
        cells[r * size + c] = border || center;
      } else {
        hash = Math.imul(hash ^ (r * 31 + c * 17), 16777619);
        cells[r * size + c] = (hash & 1) === 1;
      }
    }
  }
  return cells;
}

export function QPayPanel({ invoice, onConfirmPayment }: QPayPanelProps) {
  const cells = buildQrCells(invoice.qrPayload);

  return (
    <div className="space-y-4 rounded-2xl border gold-hairline bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <QrCode className="h-4 w-4 text-[#9c7442]" />
          <h3 className="text-sm font-semibold text-[#1a1715]">QPay төлбөр</h3>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
            invoice.mode === 'live'
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-[#f3eadc] text-[#7d5b31]'
          }`}
        >
          {invoice.mode === 'live' ? 'Live erxes QPay' : 'Sandbox Preview'}
        </span>
      </div>

      <div className="flex flex-col items-center rounded-2xl border gold-hairline bg-[#f8f5f0] p-4 text-[#1a1715]">
        <svg
          viewBox="0 0 15 15"
          className="h-40 w-40"
          role="img"
          aria-label={`QPay QR ${invoice.invoiceId}`}
        >
          {cells.map((filled, idx) => {
            if (!filled) return null;
            const x = idx % 15;
            const y = Math.floor(idx / 15);
            return <rect key={idx} x={x} y={y} width={1} height={1} fill="#1a1715" />;
          })}
        </svg>
        <p className="mt-2 font-mono text-[11px] font-semibold text-[#5c544b]">
          {invoice.invoiceId}
        </p>
        <p className="text-lg font-bold text-[#1a1715]">
          {formatMNT(invoice.amountMnt)}
        </p>
        <p className="text-[11px] text-[#6b635a]">
          Хүчинтэй хугацаа: {invoice.expiresAt} хүртэл
        </p>
      </div>

      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs text-[#6b635a]">
          <Smartphone className="h-3.5 w-3.5 text-[#9c7442]" />
          <span>Банкны апп сонгох (Deep Link):</span>
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {invoice.bankApps.map((bank) => (
            <a
              key={bank.id}
              href={`${bank.deepLinkScheme}?qPay_QRcode=${encodeURIComponent(invoice.qrPayload)}`}
              className="rounded-xl border gold-hairline bg-[#f5f1ea] px-2.5 py-2 text-center text-[11px] font-medium text-[#1a1715] transition-colors hover:border-[#9c7442] hover:bg-white"
            >
              {bank.shortName}
            </a>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onConfirmPayment}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1a1715] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#9c7442]"
      >
        <CheckCircle2 className="h-4 w-4" />
        <span>Төлбөр шалгах / Баталгаажуулах</span>
      </button>
    </div>
  );
}
