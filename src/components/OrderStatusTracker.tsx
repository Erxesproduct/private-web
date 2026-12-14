'use client';

import { Check } from 'lucide-react';
import { ORDER_STATUS_STEPS, type OrderStatusId } from '@/data/delivery';

interface OrderStatusTrackerProps {
  currentStatus: OrderStatusId;
  onAdvanceStatus?: (next: OrderStatusId) => void;
}

export function OrderStatusTracker({
  currentStatus,
  onAdvanceStatus,
}: OrderStatusTrackerProps) {
  const currentIndex = ORDER_STATUS_STEPS.findIndex((s) => s.id === currentStatus);
  const nextStep = ORDER_STATUS_STEPS[currentIndex + 1];

  return (
    <div className="rounded-2xl border gold-hairline bg-[#1c1916] p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e2c8a0]">
          Захиалгын төлөв
        </h3>
        {nextStep && onAdvanceStatus && (
          <button
            type="button"
            onClick={() => onAdvanceStatus(nextStep.id)}
            className="rounded-full border border-[#c8a97e]/40 px-3 py-1 text-[11px] font-medium text-[#e2c8a0] transition-colors hover:bg-[#c8a97e] hover:text-[#0c0b0a]"
          >
            Дараагийн шат →
          </button>
        )}
      </div>

      <ol className="mt-4 space-y-3">
        {ORDER_STATUS_STEPS.map((step, idx) => {
          const completed = idx <= currentIndex;
          const active = idx === currentIndex;
          return (
            <li key={step.id} className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${
                  completed
                    ? 'border-[#c8a97e] bg-[#c8a97e] text-[#0c0b0a]'
                    : 'gold-hairline bg-[#151311] text-[#7d746a]'
                }`}
              >
                {completed ? <Check className="h-3 w-3" /> : idx + 1}
              </span>
              <div>
                <p
                  className={`text-xs font-semibold ${
                    active
                      ? 'text-[#e2c8a0]'
                      : completed
                        ? 'text-[#f6f1ea]'
                        : 'text-[#7d746a]'
                  }`}
                >
                  {step.label}
                </p>
                <p className="text-[11px] text-[#a3998d]">{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
