import { useState } from 'react';
import { formatMoney } from '../utils/currency';

export function AmortizationTable({ yearly = [], schedule = [], currency }) {
  const [mode, setMode] = useState('yearly');
  const [showAllMonths, setShowAllMonths] = useState(false);

  const visibleMonths = showAllMonths ? schedule : schedule.slice(0, 24);

  return (
    <div className="rounded-lg border border-[#DFDCD0] bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-[#EAE8E0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="font-serif-display text-lg font-semibold text-[#102D35]">
            Amortization schedule
          </h4>
          <p className="text-xs text-[#667A80] mt-0.5">
            Track how each payment reduces remaining principal and accrues interest over time.
          </p>
        </div>

        <div className="inline-flex rounded-md bg-[#F1EFE7] p-1 self-start sm:self-auto" role="tablist" aria-label="Schedule view">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'yearly'}
            onClick={() => setMode('yearly')}
            className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'yearly' ? 'bg-white text-[#102D35] shadow-sm' : 'text-[#4C6268] hover:text-[#102D35]'
            }`}
          >
            Annual summary
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'monthly'}
            onClick={() => setMode('monthly')}
            className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'monthly' ? 'bg-white text-[#102D35] shadow-sm' : 'text-[#4C6268] hover:text-[#102D35]'
            }`}
          >
            Monthly detail
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        {mode === 'yearly' ? (
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF9F5] border-b border-[#EAE8E0] text-xs font-semibold text-[#4C6268]">
                <th className="px-4 py-3">Year</th>
                <th className="px-4 py-3 text-right">Total paid</th>
                <th className="px-4 py-3 text-right">Principal paid</th>
                <th className="px-4 py-3 text-right">Interest paid</th>
                <th className="px-4 py-3 text-right">Ending balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EEE7] font-mono tabular-nums text-[13px]">
              {yearly.map((row) => (
                <tr key={row.year} className="hover:bg-[#FAF9F5]/70">
                  <td className="px-4 py-2.5 font-sans font-medium text-[#102D35]">Year {row.year}</td>
                  <td className="px-4 py-2.5 text-right text-[#102D35]">{formatMoney(row.payment, currency)}</td>
                  <td className="px-4 py-2.5 text-right text-[#102D35]">{formatMoney(row.principal, currency)}</td>
                  <td className="px-4 py-2.5 text-right text-[#236F68]">{formatMoney(row.interest, currency)}</td>
                  <td className="px-4 py-2.5 text-right text-[#4C6268]">{formatMoney(row.closingBalance, currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <>
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF9F5] border-b border-[#EAE8E0] text-xs font-semibold text-[#4C6268]">
                  <th className="px-4 py-3">Month</th>
                  <th className="px-4 py-3 text-right">Payment</th>
                  <th className="px-4 py-3 text-right">Principal</th>
                  <th className="px-4 py-3 text-right">Interest</th>
                  <th className="px-4 py-3 text-right">Ending balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EEE7] font-mono tabular-nums text-[13px]">
                {visibleMonths.map((row) => (
                  <tr key={row.month} className="hover:bg-[#FAF9F5]/70">
                    <td className="px-4 py-2.5 font-sans font-medium text-[#102D35]">#{row.month}</td>
                    <td className="px-4 py-2.5 text-right text-[#102D35]">{formatMoney(row.payment, currency)}</td>
                    <td className="px-4 py-2.5 text-right text-[#102D35]">{formatMoney(row.principal, currency)}</td>
                    <td className="px-4 py-2.5 text-right text-[#236F68]">{formatMoney(row.interest, currency)}</td>
                    <td className="px-4 py-2.5 text-right text-[#4C6268]">{formatMoney(row.closingBalance, currency)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {schedule.length > 24 && (
              <div className="px-5 py-3 border-t border-[#EAE8E0] bg-[#FAF9F5] flex items-center justify-between text-xs text-[#4C6268]">
                <span>
                  Showing {visibleMonths.length} of {schedule.length} monthly rows
                </span>
                <button
                  type="button"
                  onClick={() => setShowAllMonths((s) => !s)}
                  className="font-semibold text-[#236F68] hover:text-[#102D35] underline underline-offset-4 cursor-pointer"
                >
                  {showAllMonths ? 'Show first 24 months' : `Show all ${schedule.length} months`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
