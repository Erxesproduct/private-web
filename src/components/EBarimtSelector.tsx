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
    <div className="space-y-3 rounded-2xl border gold-hairline bg-[#1c1916] p-4">
      <div className="flex items-center gap-2">
        <Receipt className="h-4 w-4 text-[#c8a97e]" />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e2c8a0]">
          eBarimt (НӨАТ-ын баримт)
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'individual' })}
          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
            value.type === 'individual'
              ? 'border-[#c8a97e] bg-[#c8a97e]/15 text-[#f6f1ea]'
              : 'gold-hairline bg-[#151311] text-[#a3998d] hover:text-[#f6f1ea]'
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
              ? 'border-[#c8a97e] bg-[#c8a97e]/15 text-[#f6f1ea]'
              : 'gold-hairline bg-[#151311] text-[#a3998d] hover:text-[#f6f1ea]'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          <span>Байгууллага</span>
        </button>
      </div>

      {value.type === 'organization' && (
        <div className="space-y-2.5 pt-1">
          <div>
            <label className="mb-1 block text-[11px] text-[#a3998d]">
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
              className="w-full rounded-xl border gold-hairline bg-[#151311] px-3 py-2 text-xs text-[#f6f1ea] placeholder:text-[#7d746a] focus:border-[#c8a97e] focus:outline-none"
            />
            {!tinValid && (
              <p className="mt-1 text-[11px] text-rose-400">
                7 оронтой регистрийн дугаар оруулна уу.
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-[11px] text-[#a3998d]">
              Байгууллагын нэр
            </label>
            <input
              type="text"
              value={value.orgName}
              onChange={(e) => onChange({ ...value, orgName: e.target.value })}
              placeholder="Жишээ: Прайвет Салон ХХК"
              className="w-full rounded-xl border gold-hairline bg-[#151311] px-3 py-2 text-xs text-[#f6f1ea] placeholder:text-[#7d746a] focus:border-[#c8a97e] focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
