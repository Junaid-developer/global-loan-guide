import { SUPPORTED_CURRENCIES } from '../utils/currency';

export function CurrencySelect({ id = 'currency-select', value, onChange, showNotice = true }) {
  return (
    <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
      <div className="flex items-center gap-2.5">
        <label htmlFor={id} className="text-xs font-semibold text-[#3D5258] whitespace-nowrap">
          Display currency
        </label>
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 rounded-md border border-[#CFCBC0] bg-white px-3 text-sm font-medium text-[#102D35] focus:border-[#2D8C83] focus:outline-none focus:ring-2 focus:ring-[#2D8C83]/20"
        >
          {SUPPORTED_CURRENCIES.map((cur) => (
            <option key={cur.code} value={cur.code}>
              {cur.code} ({cur.symbol}) — {cur.name}
            </option>
          ))}
        </select>
      </div>
      {showNotice && (
        <p className="text-[11px] text-[#667A80] whitespace-nowrap">
          Formatting symbol only — does not convert currencies.
        </p>
      )}
    </div>
  );
}
