import { useState } from 'react';
import { RotateCcw, Calculator } from 'lucide-react';
import { calculateAffordability } from '../../utils/loanMath';
import { formatMoney, formatPercent, getCurrencyMeta } from '../../utils/currency';
import { CalculatorInput } from '../CalculatorInput';
import { CurrencySelect } from '../CurrencySelect';
import { CostBreakdownBar } from '../CostBreakdownBar';

const DEFAULTS = {
  grossMonthlyIncome: '7500',
  existingMonthlyDebts: '550',
  targetDtiPercent: '36',
  annualRate: '6.8',
  termYears: '30',
  upfrontFees: '3000',
  downPayment: '40000',
};

export function AffordabilityCalculator({ currency, onCurrencyChange }) {
  const [form, setForm] = useState(DEFAULTS);
  const [outcome, setOutcome] = useState(() => calculateAffordability(DEFAULTS));
  const curMeta = getCurrencyMeta(currency);

  function updateField(key, val) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  function handleCalculate(e) {
    e.preventDefault();
    setOutcome(calculateAffordability(form));
  }

  function handleReset() {
    setForm(DEFAULTS);
    setOutcome(calculateAffordability(DEFAULTS));
  }

  const res = outcome.valid ? outcome.result : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#EAE8E0]">
        <div>
          <h3 className="font-serif-display text-2xl font-semibold text-[#102D35]">
            Loan Affordability Calculator
          </h3>
          <p className="text-sm text-[#4C6268] mt-1 max-w-2xl">
            Estimate a realistic maximum loan size based on gross monthly income, existing debt payments, and your chosen debt-to-income (DTI) limit.
          </p>
        </div>
        <CurrencySelect id="aff-currency" value={currency} onChange={onCurrencyChange} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form onSubmit={handleCalculate} noValidate className="lg:col-span-5 space-y-4 glass-panel rounded-xl p-5 sm:p-6">
          <CalculatorInput
            id="aff-income"
            label="Gross monthly income (before tax)"
            prefix={curMeta.symbol}
            value={form.grossMonthlyIncome}
            onChange={(v) => updateField('grossMonthlyIncome', v)}
            error={outcome.errors.grossMonthlyIncome}
          />
          <CalculatorInput
            id="aff-debts"
            label="Existing monthly debt payments"
            prefix={curMeta.symbol}
            value={form.existingMonthlyDebts}
            onChange={(v) => updateField('existingMonthlyDebts', v)}
            error={outcome.errors.existingMonthlyDebts}
            hint="Car loans, student loans, minimum card payments, other debts."
          />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="aff-dti" className="text-sm font-medium text-[#102D35]">
                Target total DTI ceiling
              </label>
              <span className="font-mono tabular-nums text-xs font-semibold text-[#236F68]">
                {form.targetDtiPercent}%
              </span>
            </div>
            <input
              id="aff-dti"
              type="range"
              min="15"
              max="55"
              step="1"
              value={form.targetDtiPercent}
              onChange={(e) => updateField('targetDtiPercent', e.target.value)}
              className="w-full accent-[#2D8C83] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#667A80]">
              <span>15% (Conservative)</span>
              <span>36% (Common benchmark)</span>
              <span>55% (Aggressive)</span>
            </div>
            {outcome.errors.targetDtiPercent && (
              <p role="alert" className="text-xs font-medium text-[#9A3324]">{outcome.errors.targetDtiPercent}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CalculatorInput
              id="aff-rate"
              label="Estimated interest rate"
              suffix="%"
              value={form.annualRate}
              onChange={(v) => updateField('annualRate', v)}
              error={outcome.errors.annualRate}
            />
            <CalculatorInput
              id="aff-term"
              label="Loan term"
              suffix="yrs"
              value={form.termYears}
              onChange={(v) => updateField('termYears', v)}
              error={outcome.errors.termYears}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CalculatorInput
              id="aff-down"
              label="Down payment (optional)"
              prefix={curMeta.symbol}
              value={form.downPayment}
              onChange={(v) => updateField('downPayment', v)}
              error={outcome.errors.downPayment}
            />
            <CalculatorInput
              id="aff-fees"
              label="Estimated upfront fees"
              prefix={curMeta.symbol}
              value={form.upfrontFees}
              onChange={(v) => updateField('upfrontFees', v)}
              error={outcome.errors.upfrontFees}
            />
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="submit"
              className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 rounded-md bg-[#102D35] px-5 py-2.5 text-sm font-semibold text-[#F7F6F1] hover:bg-[#1C424D] transition-colors cursor-pointer"
            >
              <Calculator className="w-4 h-4" aria-hidden="true" />
              Calculate
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CFCBC0] bg-white px-4 py-2.5 text-sm font-medium text-[#3D5258] hover:bg-[#F7F6F1] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        </form>

        <div className="lg:col-span-7 space-y-5">
          {res ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl glass-navy text-[#F7F6F1] p-6">
                  <p className="text-xs font-medium tracking-wide text-[#EBD095]">
                    Estimated maximum loan amount
                  </p>
                  <div className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold tabular-nums">
                    {formatMoney(res.maxLoanAmount, currency, { decimals: 0 })}
                  </div>
                  <p className="mt-2 text-xs text-[#C2D1D5]">
                    Monthly payment cap: <strong className="font-mono tabular-nums text-[#F7F6F1]">{formatMoney(res.monthlyPayment, currency)}</strong>
                  </p>
                </div>

                <div className="rounded-xl glass-teal p-6">
                  <p className="text-xs font-semibold text-[#236F68]">
                    Conservative comfort target (80% of cap)
                  </p>
                  <div className="mt-2 font-serif-display text-3xl font-semibold text-[#102D35] tabular-nums">
                    {formatMoney(res.conservativeLoanAmount, currency, { decimals: 0 })}
                  </div>
                  <p className="mt-2 text-xs text-[#3D5258]">
                    Leaves margin at <strong className="font-mono tabular-nums">{formatMoney(res.conservativePayment, currency)}/mo</strong> for taxes, savings, and shocks.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Total budget w/ down</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#102D35]">
                    {formatMoney(res.totalPurchaseBudget, currency, { decimals: 0 })}
                  </div>
                </div>
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Projected interest</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#236F68]">
                    {formatMoney(res.totalInterest, currency, { decimals: 0 })}
                  </div>
                </div>
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Upfront fees</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#B58B42]">
                    {formatMoney(res.upfrontFees, currency, { decimals: 0 })}
                  </div>
                </div>
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Total repayment</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#102D35]">
                    {formatMoney(res.totalRepayment, currency, { decimals: 0 })}
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#102D35]">Debt-to-income allocation</span>
                  <span className="font-mono tabular-nums text-[#4C6268]">
                    Existing {formatPercent(res.existingDtiPercent, 1)} + New loan = {formatPercent(res.projectedDtiPercent, 1)} of gross income
                  </span>
                </div>
                <div className="flex h-4 w-full overflow-hidden rounded-md bar-3d-track shadow-[0_6px_14px_-8px_rgba(16,45,53,0.3)]">
                  <div
                    className="bar-3d-gold"
                    style={{ width: `${Math.min(100, res.existingDtiPercent)}%` }}
                    title="Existing monthly debt"
                  />
                  <div
                    className="bar-3d-teal"
                    style={{ width: `${Math.max(0, Math.min(100 - res.existingDtiPercent, res.projectedDtiPercent - res.existingDtiPercent))}%` }}
                    title="Estimated new loan payment"
                  />
                </div>
                <CostBreakdownBar
                  principal={res.maxLoanAmount}
                  interest={res.totalInterest}
                  fees={res.upfrontFees}
                  currency={currency}
                />
              </div>

              <div className="rounded-lg border border-[#E5E2D8] bg-[#FAF9F5] p-5 text-xs leading-relaxed text-[#4C6268]">
                <strong className="text-[#102D35]">Remember:</strong> Lenders evaluate more than DTI—including net after-tax living costs, credit history, employment stability, property taxes, and local stress tests. Treat this calculation as a planning ceiling, not an approval promise.
              </div>
            </>
          ) : (
            <div role="alert" className="card-surface rounded-lg p-6 text-sm text-[#9A3324]">
              {outcome.errors.existingMonthlyDebts || 'Please correct the highlighted fields and click Calculate.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
