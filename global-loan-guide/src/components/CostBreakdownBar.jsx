import { formatMoney, formatPercent } from '../utils/currency';

export function CostBreakdownBar({ principal, interest, fees = 0, currency }) {
  const safeP = Math.max(0, Number.isFinite(principal) ? principal : 0);
  const safeI = Math.max(0, Number.isFinite(interest) ? interest : 0);
  const safeF = Math.max(0, Number.isFinite(fees) ? fees : 0);
  const total = safeP + safeI + safeF || 1;

  const pPct = (safeP / total) * 100;
  const iPct = (safeI / total) * 100;
  const fPct = (safeF / total) * 100;

  return (
    <div className="space-y-3.5" aria-label="Total repayment cost breakdown">
      <div className="relative pt-1">
        <div
          className="flex h-4.5 w-full overflow-hidden rounded-md bar-3d-track shadow-[0_6px_14px_-8px_rgba(16,45,53,0.35)]"
          role="img"
          aria-label={`Principal ${pPct.toFixed(1)}%, Interest ${iPct.toFixed(1)}%, Fees ${fPct.toFixed(1)}%`}
        >
          <div
            style={{ width: `${pPct}%` }}
            className="bar-3d-navy h-full transition-all duration-300"
            title={`Principal: ${formatMoney(safeP, currency)}`}
          />
          <div
            style={{ width: `${iPct}%` }}
            className="bar-3d-teal h-full transition-all duration-300"
            title={`Interest: ${formatMoney(safeI, currency)}`}
          />
          {safeF > 0 && (
            <div
              style={{ width: `${fPct}%` }}
              className="bar-3d-gold h-full transition-all duration-300"
              title={`Upfront Fees: ${formatMoney(safeF, currency)}`}
            />
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="flex items-center justify-between sm:justify-start gap-2">
          <span className="inline-block w-3 h-3 rounded-sm bar-3d-navy shrink-0" aria-hidden="true" />
          <span className="text-[#4C6268]">Principal</span>
          <span className="font-mono tabular-nums font-semibold text-[#102D35] ml-auto sm:ml-0">
            {formatPercent(pPct, 1)}
          </span>
        </div>
        <div className="flex items-center justify-between sm:justify-start gap-2">
          <span className="inline-block w-3 h-3 rounded-sm bar-3d-teal shrink-0" aria-hidden="true" />
          <span className="text-[#4C6268]">Interest</span>
          <span className="font-mono tabular-nums font-semibold text-[#102D35] ml-auto sm:ml-0">
            {formatPercent(iPct, 1)}
          </span>
        </div>
        <div className="flex items-center justify-between sm:justify-start gap-2">
          <span className="inline-block w-3 h-3 rounded-sm bar-3d-gold shrink-0" aria-hidden="true" />
          <span className="text-[#4C6268]">Upfront fees</span>
          <span className="font-mono tabular-nums font-semibold text-[#102D35] ml-auto sm:ml-0">
            {formatMoney(safeF, currency, { decimals: 0 })}
          </span>
        </div>
      </div>
    </div>
  );
}
