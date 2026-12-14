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
    <div className="rounded-2xl border gold-hairline bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7d5b31]">
          Захиалгын төлөв
        </h3>
        {nextStep && onAdvanceStatus && (
          <button
            type="button"
            onClick={() => onAdvanceStatus(nextStep.id)}
            className="rounded-full border border-[#9c7442]/40 px-3 py-1 text-[11px] font-medium text-[#7d5b31] transition-colors hover:bg-[#1a1715] hover:text-white"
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
                    ? 'border-[#9c7442] bg-[#9c7442] text-white'
                    : 'gold-hairline bg-[#f5f1ea] text-[#8d8479]'
                }`}
              >
                {completed ? <Check className="h-3 w-3" /> : idx + 1}
              </span>
              <div>
                <p
                  className={`text-xs font-semibold ${
                    active
                      ? 'text-[#7d5b31]'
                      : completed
                        ? 'text-[#1a1715]'
                        : 'text-[#8d8479]'
                  }`}
                >
                  {step.label}
                </p>
                <p className="text-[11px] text-[#6b635a]">{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
