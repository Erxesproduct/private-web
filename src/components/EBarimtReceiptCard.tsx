'use client';

import { CheckCircle2, Receipt } from 'lucide-react';
import type { EBarimtReceipt } from '@/lib/ebarimt';
import { formatMNT } from '@/lib/erxes';

export function EBarimtReceiptCard({ receipt }: { receipt: EBarimtReceipt }) {
  return (
    <div className="rounded-2xl border gold-hairline bg-[#1c1916] p-5 text-xs">
      <div className="flex items-center justify-between border-b gold-hairline pb-3">
        <div className="flex items-center gap-2">
          <Receipt className="h-4 w-4 text-[#c8a97e]" />
          <span className="font-semibold text-[#f6f1ea]">eBarimt НӨАТ-ын баримт</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
          <CheckCircle2 className="h-3 w-3" />
          {receipt.mode === 'live' ? 'Live PosAPI' : 'Sandbox'}
        </span>
      </div>

      <dl className="mt-3 space-y-2 text-[#a3998d]">
        <div className="flex justify-between gap-2">
          <dt>ДДТД:</dt>
          <dd className="font-mono text-[#f6f1ea]">{receipt.ddtd}</dd>
        </div>

        {receipt.recipientType === 'individual' && receipt.lottery && (
          <div className="flex justify-between gap-2">
            <dt>Сугалааны дугаар:</dt>
            <dd className="font-mono font-semibold text-[#e2c8a0]">
              {receipt.lottery}
            </dd>
          </div>
        )}

        {receipt.recipientType === 'organization' && (
          <>
            <div className="flex justify-between gap-2">
              <dt>Байгууллагын РД:</dt>
              <dd className="font-mono text-[#f6f1ea]">{receipt.orgTin}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>Байгууллага:</dt>
              <dd className="text-[#f6f1ea]">{receipt.orgName}</dd>
            </div>
          </>
        )}

        <div className="flex justify-between gap-2">
          <dt>Огноо:</dt>
          <dd className="text-[#f6f1ea]">{receipt.issuedAt}</dd>
        </div>

        <div className="border-t gold-hairline pt-2">
          <div className="flex justify-between">
            <dt>Барааны дүн:</dt>
            <dd className="text-[#f6f1ea]">{formatMNT(receipt.subtotalMnt)}</dd>
          </div>
          <div className="mt-1 flex justify-between">
            <dt>Хүргэлтийн төлбөр:</dt>
            <dd className="text-[#f6f1ea]">{formatMNT(receipt.deliveryFeeMnt)}</dd>
          </div>
          <div className="mt-1 flex justify-between">
            <dt>НӨАТ (10%):</dt>
            <dd className="text-[#f6f1ea]">{formatMNT(receipt.vatMnt)}</dd>
          </div>
          <div className="mt-2 flex justify-between border-t gold-hairline pt-2 text-sm font-semibold text-[#e2c8a0]">
            <dt>Нийт төлсөн:</dt>
            <dd>{formatMNT(receipt.totalMnt)}</dd>
          </div>
        </div>
      </dl>
    </div>
  );
}
