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
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
      onClick={handleClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l gold-hairline bg-[#f5f1ea] text-[#1a1715] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b gold-hairline bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step !== 'cart' && step !== 'receipt' && (
              <button
                type="button"
                onClick={() => setStep(step === 'qpay' ? 'checkout' : 'cart')}
                className="rounded-full p-1 text-[#6b635a] hover:bg-[#f5f1ea] hover:text-[#1a1715]"
                aria-label="Буцах"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <ShoppingBag className="h-4 w-4 text-[#9c7442]" />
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
            className="rounded-full p-1.5 text-[#6b635a] hover:bg-[#f5f1ea] hover:text-[#1a1715]"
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
                  <ShoppingBag className="h-10 w-10 text-[#9c7442]/40" />
                  <p className="mt-3 text-sm text-[#6b635a]">
                    Таны сагс хоосон байна.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex gap-3.5 rounded-2xl border gold-hairline bg-white p-3 shadow-sm"
                    >
                      <div className="h-18 w-18 shrink-0 overflow-hidden rounded-xl bg-[#f2ede4]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-[#1a1715]">
                            {product.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            className="text-[#8d8479] hover:text-rose-600"
                            aria-label="Устгах"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="text-xs font-semibold text-[#9c7442]">
                          {formatMNT(product.priceMnt)}
                        </p>
                        <div className="mt-auto flex items-center gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            className="rounded-lg border gold-hairline bg-[#f5f1ea] p-1 hover:border-[#9c7442]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-semibold">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            className="rounded-lg border gold-hairline bg-[#f5f1ea] p-1 hover:border-[#9c7442]"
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
                  <Truck className="h-4 w-4 text-[#9c7442]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7d5b31]">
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
                        ? 'border-[#9c7442] bg-[#f3eadc]'
                        : 'gold-hairline bg-white hover:border-[#9c7442]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#1a1715]">
                        {z.label}
                      </span>
                      <span className="text-xs font-semibold text-[#7d5b31]">
                        {z.feeMnt === 0 ? 'Үнэгүй' : formatMNT(z.feeMnt)}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#6b635a]">
                      {z.description} · {z.eta}
                    </p>
                  </button>
                ))}
              </div>

              <div className="space-y-3 rounded-2xl border gold-hairline bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7d5b31]">
                  Хүлээн авагчийн мэдээлэл
                </p>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Таны нэр *"
                  className="w-full rounded-xl border gold-hairline bg-[#f5f1ea] px-3 py-2.5 text-xs text-[#1a1715] placeholder:text-[#8d8479] focus:border-[#9c7442] focus:bg-white focus:outline-none"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Утасны дугаар (8 орон) *"
                  className="w-full rounded-xl border gold-hairline bg-[#f5f1ea] px-3 py-2.5 text-xs text-[#1a1715] placeholder:text-[#8d8479] focus:border-[#9c7442] focus:bg-white focus:outline-none"
                />
                {zone.requiresAddress && (
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Дүүрэг, хороо, байр, орц, давхар, тоот *"
                    className="w-full rounded-xl border gold-hairline bg-[#f5f1ea] px-3 py-2.5 text-xs text-[#1a1715] placeholder:text-[#8d8479] focus:border-[#9c7442] focus:bg-white focus:outline-none"
                  />
                )}
              </div>

              <EBarimtSelector value={ebarimt} onChange={setEbarimt} />

              {error && (
                <p className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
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
          <div className="border-t gold-hairline bg-white px-5 py-4">
            <div className="space-y-1.5 text-xs text-[#6b635a]">
              <div className="flex justify-between">
                <span>Барааны дүн</span>
                <span className="font-medium text-[#1a1715]">{formatMNT(subtotalMnt)}</span>
              </div>
              {step === 'checkout' && (
                <div className="flex justify-between">
                  <span>Хүргэлт ({zone.label})</span>
                  <span className="font-medium text-[#1a1715]">
                    {zone.feeMnt === 0 ? '0₮' : formatMNT(zone.feeMnt)}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t gold-hairline pt-2 text-sm font-bold text-[#1a1715]">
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
              className="mt-4 w-full rounded-full bg-[#1a1715] py-3 text-xs font-semibold text-white transition-colors hover:bg-[#9c7442]"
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
