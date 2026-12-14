'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';
import {
  DELIVERY_ZONES,
  getDeliveryZone,
  type DeliveryZoneId,
  type OrderStatusId,
} from '@/data/delivery';
import { createQPayInvoice, type QPayInvoice } from '@/lib/qpay';
import {
  buildEBarimtReceipt,
  isValidMongolianTin,
  type EBarimtReceipt,
  type EBarimtSelection,
} from '@/lib/ebarimt';
import { QPayPanel } from '@/components/QPayPanel';
import { EBarimtSelector } from '@/components/EBarimtSelector';
import { EBarimtReceiptCard } from '@/components/EBarimtReceiptCard';
import { OrderStatusTracker } from '@/components/OrderStatusTracker';

type DrawerStep = 'cart' | 'checkout' | 'qpay' | 'receipt';

export function CartCheckoutDrawer() {
  const {
    items,
    subtotalMnt,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [step, setStep] = useState<DrawerStep>('cart');
  const [zoneId, setZoneId] = useState<DeliveryZoneId>('ub-center');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [ebarimt, setEbarimt] = useState<EBarimtSelection>({
    type: 'individual',
    orgTin: '',
    orgName: '',
  });
  const [error, setError] = useState<string | null>(null);

  const [orderNumber, setOrderNumber] = useState('');
  const [invoice, setInvoice] = useState<QPayInvoice | null>(null);
  const [receipt, setReceipt] = useState<EBarimtReceipt | null>(null);
  const [orderStatus, setOrderStatus] = useState<OrderStatusId>('created');

  if (!cartOpen) return null;

  const zone = getDeliveryZone(zoneId);
  const grandTotalMnt = subtotalMnt + (items.length > 0 ? zone.feeMnt : 0);

  const handleProceedToQPay = () => {
    setError(null);
    if (!customerName.trim() || !customerPhone.trim()) {
      setError('Хүлээн авагчийн нэр болон утасны дугаараа оруулна уу.');
      return;
    }
    if (zone.requiresAddress && !address.trim()) {
      setError('Хүргэлтийн хаягаа дэлгэрэнгүй оруулна уу.');
      return;
    }
    if (ebarimt.type === 'organization' && !isValidMongolianTin(ebarimt.orgTin)) {
      setError('Байгууллагын 7 оронтой регистрийн дугаараа зөв оруулна уу.');
      return;
    }

    const generatedOrder = `PRV-${Date.now().toString().slice(-6)}`;
    const qpayInv = createQPayInvoice({
      orderNumber: generatedOrder,
      amountMnt: grandTotalMnt,
    });
    setOrderNumber(generatedOrder);
    setInvoice(qpayInv);
    setOrderStatus('created');
    setStep('qpay');
  };

  const handleConfirmPayment = () => {
    if (!invoice) return;
    const builtReceipt = buildEBarimtReceipt({
      orderNumber: invoice.orderNumber,
      selection: ebarimt,
      subtotalMnt,
      deliveryFeeMnt: zone.feeMnt,
    });
    setReceipt(builtReceipt);
    setOrderStatus('paid');
    clearCart();
    setStep('receipt');
  };

  const handleClose = () => {
    setCartOpen(false);
    if (step === 'receipt') {
      setStep('cart');
      setInvoice(null);
      setReceipt(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={handleClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l gold-hairline bg-[#151311] text-[#f6f1ea]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b gold-hairline px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step !== 'cart' && step !== 'receipt' && (
              <button
                type="button"
                onClick={() => setStep(step === 'qpay' ? 'checkout' : 'cart')}
                className="rounded-full p-1 text-[#a3998d] hover:bg-[#1c1916] hover:text-[#f6f1ea]"
                aria-label="Буцах"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <ShoppingBag className="h-4 w-4 text-[#c8a97e]" />
            <h2 className="text-sm font-semibold">
              {step === 'cart' && 'Таны сагс'}
              {step === 'checkout' && 'Хүргэлт & eBarimt'}
              {step === 'qpay' && 'QPay төлбөр'}
              {step === 'receipt' && `Захиалга ${orderNumber}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full p-1.5 text-[#a3998d] hover:bg-[#1c1916] hover:text-[#f6f1ea]"
            aria-label="Хаах"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-[#c8a97e]/40" />
                  <p className="mt-3 text-sm text-[#a3998d]">
                    Таны сагс хоосон байна.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex gap-3.5 rounded-2xl border gold-hairline bg-[#1c1916] p-3"
                    >
                      <div className="h-18 w-18 shrink-0 overflow-hidden rounded-xl bg-[#0c0b0a]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-[#f6f1ea]">
                            {product.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            className="text-[#7d746a] hover:text-rose-400"
                            aria-label="Устгах"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-[#e2c8a0]">
                          {formatMNT(product.priceMnt)}
                        </p>
                        <div className="mt-auto flex items-center gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            className="rounded-lg border gold-hairline p-1 hover:border-[#c8a97e]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-semibold">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            className="rounded-lg border gold-hairline p-1 hover:border-[#c8a97e]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}

          {step === 'checkout' && (
            <div className="space-y-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#c8a97e]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e2c8a0]">
                    Хүргэлтийн бүс
                  </p>
                </div>
                {DELIVERY_ZONES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setZoneId(z.id)}
                    className={`w-full rounded-2xl border p-3.5 text-left transition-colors ${
                      zoneId === z.id
                        ? 'border-[#c8a97e] bg-[#c8a97e]/10'
                        : 'gold-hairline bg-[#1c1916] hover:border-[#c8a97e]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#f6f1ea]">
                        {z.label}
                      </span>
                      <span className="text-xs font-semibold text-[#e2c8a0]">
                        {z.feeMnt === 0 ? 'Үнэгүй' : formatMNT(z.feeMnt)}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#a3998d]">
                      {z.description} · {z.eta}
                    </p>
                  </button>
                ))}
              </div>

              <div className="space-y-3 rounded-2xl border gold-hairline bg-[#1c1916] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e2c8a0]">
                  Хүлээн авагчийн мэдээлэл
                </p>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Таны нэр *"
                  className="w-full rounded-xl border gold-hairline bg-[#151311] px-3 py-2.5 text-xs text-[#f6f1ea] placeholder:text-[#7d746a] focus:border-[#c8a97e] focus:outline-none"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Утасны дугаар (8 орон) *"
                  className="w-full rounded-xl border gold-hairline bg-[#151311] px-3 py-2.5 text-xs text-[#f6f1ea] placeholder:text-[#7d746a] focus:border-[#c8a97e] focus:outline-none"
                />
                {zone.requiresAddress && (
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Дүүрэг, хороо, байр, орц, давхар, тоот *"
                    className="w-full rounded-xl border gold-hairline bg-[#151311] px-3 py-2.5 text-xs text-[#f6f1ea] placeholder:text-[#7d746a] focus:border-[#c8a97e] focus:outline-none"
                  />
                )}
              </div>

              <EBarimtSelector value={ebarimt} onChange={setEbarimt} />

              {error && (
                <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
                  {error}
                </p>
              )}
            </div>
          )}

          {step === 'qpay' && invoice && (
            <QPayPanel
              invoice={invoice}
              onConfirmPayment={handleConfirmPayment}
            />
          )}

          {step === 'receipt' && receipt && (
            <div className="space-y-4">
              <OrderStatusTracker
                currentStatus={orderStatus}
                onAdvanceStatus={setOrderStatus}
              />
              <EBarimtReceiptCard receipt={receipt} />
            </div>
          )}
        </div>

        {(step === 'cart' || step === 'checkout') && items.length > 0 && (
          <div className="border-t gold-hairline bg-[#110f0d] px-5 py-4">
            <div className="space-y-1.5 text-xs text-[#a3998d]">
              <div className="flex justify-between">
                <span>Барааны дүн</span>
                <span className="text-[#f6f1ea]">{formatMNT(subtotalMnt)}</span>
              </div>
              {step === 'checkout' && (
                <div className="flex justify-between">
                  <span>Хүргэлт ({zone.label})</span>
                  <span className="text-[#f6f1ea]">
                    {zone.feeMnt === 0 ? '0₮' : formatMNT(zone.feeMnt)}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t gold-hairline pt-2 text-sm font-semibold text-[#e2c8a0]">
                <span>Нийт дүн</span>
                <span>
                  {formatMNT(step === 'checkout' ? grandTotalMnt : subtotalMnt)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={
                step === 'cart'
                  ? () => setStep('checkout')
                  : handleProceedToQPay
              }
              className="mt-4 w-full rounded-full bg-[#c8a97e] py-3 text-xs font-semibold text-[#0c0b0a] transition-colors hover:bg-[#e2c8a0]"
            >
              {step === 'cart'
                ? 'Захиалга үргэлжлүүлэх'
                : 'QPay нэхэмжлэх үүсгэх'}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
