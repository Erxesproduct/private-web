'use client';

import { Building2, Receipt, User } from 'lucide-react';
import {
  isValidMongolianTin,
  type EBarimtSelection,
} from '@/lib/ebarimt';

interface EBarimtSelectorProps {
  value: EBarimtSelection;
  onChange: (next: EBarimtSelection) => void;
}

export function EBarimtSelector({ value, onChange }: EBarimtSelectorProps) {
  const tinValid =
    value.type === 'individual' ||
    value.orgTin.trim().length === 0 ||
    isValidMongolianTin(value.orgTin);

  return (
    <div className="space-y-3 rounded-2xl border gold-hairline bg-white p-4">
      <div className="flex items-center gap-2">
        <Receipt className="h-4 w-4 text-[#9c7442]" />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7d5b31]">
          eBarimt (НӨАТ-ын баримт)
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'individual' })}
          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
            value.type === 'individual'
              ? 'border-[#9c7442] bg-[#f3eadc] text-[#1a1715]'
              : 'gold-hairline bg-[#f5f1ea] text-[#5c544b] hover:text-[#1a1715]'
          }`}
        >
          <User className="h-3.5 w-3.5" />
          <span>Хувь хүн</span>
        </button>

        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'organization' })}
          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
            value.type === 'organization'
              ? 'border-[#9c7442] bg-[#f3eadc] text-[#1a1715]'
              : 'gold-hairline bg-[#f5f1ea] text-[#5c544b] hover:text-[#1a1715]'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          <span>Байгууллага</span>
        </button>
      </div>

      {value.type === 'organization' && (
        <div className="space-y-2.5 pt-1">
          <div>
            <label className="mb-1 block text-[11px] text-[#6b635a]">
              Байгууллагын регистр (7 оронтой тоо)
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={7}
              value={value.orgTin}
              onChange={(e) =>
                onChange({
                  ...value,
                  orgTin: e.target.value.replace(/\D/g, '').slice(0, 7),
                })
              }
              placeholder="Жишээ: 5421890"
              className="w-full rounded-xl border gold-hairline bg-[#f5f1ea] px-3 py-2 text-xs text-[#1a1715] placeholder:text-[#8d8479] focus:border-[#9c7442] focus:bg-white focus:outline-none"
            />
            {!tinValid && (
              <p className="mt-1 text-[11px] text-rose-600">
                7 оронтой регистрийн дугаар оруулна уу.
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-[11px] text-[#6b635a]">
              Байгууллагын нэр
            </label>
            <input
              type="text"
              value={value.orgName}
              onChange={(e) => onChange({ ...value, orgName: e.target.value })}
              placeholder="Жишээ: Прайвет Салон ХХК"
              className="w-full rounded-xl border gold-hairline bg-[#f5f1ea] px-3 py-2 text-xs text-[#1a1715] placeholder:text-[#8d8479] focus:border-[#9c7442] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
