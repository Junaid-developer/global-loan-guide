import { useState } from 'react';
import { RotateCcw, Calculator } from 'lucide-react';
import { calculateMonthlyLoan } from '../../utils/loanMath';
import { formatMoney, formatPercent, getCurrencyMeta } from '../../utils/currency';
import { CalculatorInput } from '../CalculatorInput';
import { CurrencySelect } from '../CurrencySelect';
import { CostBreakdownBar } from '../CostBreakdownBar';

const DEFAULTS = {
  principal: '25000',
  annualRate: '7.5',
  termYears: '5',
  upfrontFees: '350',
};

export function MonthlyLoanCalculator({ currency, onCurrencyChange }) {
  const [form, setForm] = useState(DEFAULTS);
  const [outcome, setOutcome] = useState(() => calculateMonthlyLoan(DEFAULTS));
  const curMeta = getCurrencyMeta(currency);

  function updateField(key, val) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  function handleCalculate(e) {
    e.preventDefault();
    setOutcome(calculateMonthlyLoan(form));
  }

  function handleReset() {
    setForm(DEFAULTS);
    setOutcome(calculateMonthlyLoan(DEFAULTS));
  }

  const res = outcome.valid ? outcome.result : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#EAE8E0]">
        <div>
          <h3 className="font-serif-display text-2xl font-semibold text-[#102D35]">
            Monthly Loan Payment Calculator
          </h3>
          <p className="text-sm text-[#4C6268] mt-1 max-w-2xl">
            Estimate fixed monthly installments, total interest, upfront fees, and total repayment across any standard amortizing loan.
          </p>
        </div>
        <CurrencySelect id="monthly-currency" value={currency} onChange={onCurrencyChange} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form onSubmit={handleCalculate} noValidate className="lg:col-span-5 space-y-4 glass-panel rounded-xl p-5 sm:p-6">
          <CalculatorInput
            id="monthly-principal"
            label="Loan amount"
            prefix={curMeta.symbol}
            value={form.principal}
            onChange={(v) => updateField('principal', v)}
            error={outcome.errors.principal}
            hint="Total principal borrowed before upfront fees."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CalculatorInput
              id="monthly-rate"
              label="Annual interest rate"
              suffix="%"
              value={form.annualRate}
              onChange={(v) => updateField('annualRate', v)}
              error={outcome.errors.annualRate}
              hint="Nominal yearly rate (0–100%)."
            />
            <CalculatorInput
              id="monthly-term"
              label="Loan term"
              suffix="yrs"
              value={form.termYears}
              onChange={(v) => updateField('termYears', v)}
              error={outcome.errors.termYears}
              hint="Repayment length in years."
            />
          </div>

          <CalculatorInput
            id="monthly-fees"
            label="Upfront fees (optional)"
            prefix={curMeta.symbol}
            value={form.upfrontFees}
            onChange={(v) => updateField('upfrontFees', v)}
            error={outcome.errors.upfrontFees}
            hint="Origination, arrangement, or administration charges."
          />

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
              <div className="rounded-xl glass-navy text-[#F7F6F1] p-6 sm:p-7">
                <p className="text-xs font-medium tracking-wide text-[#EBD095]">
                  Estimated monthly payment ({res.totalMonths} monthly installments)
                </p>
                <div className="mt-2 font-serif-display text-4xl sm:text-5xl font-semibold tabular-nums tracking-tight">
                  {formatMoney(res.monthlyPayment, currency)}
                </div>
                <p className="mt-3 text-xs text-[#C2D1D5] leading-relaxed">
                  First month split: <span className="font-mono tabular-nums text-[#F7F6F1]">{formatMoney(res.firstMonthPrincipal, currency)}</span> toward principal and{' '}
                  <span className="font-mono tabular-nums text-[#F7F6F1]">{formatMoney(res.firstMonthInterest, currency)}</span> toward interest.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Principal</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#102D35]">
                    {formatMoney(res.principal, currency, { decimals: 0 })}
                  </div>
                </div>
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Total interest</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#236F68]">
                    {formatMoney(res.totalInterest, currency)}
                  </div>
                </div>
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Upfront fees</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#B58B42]">
                    {formatMoney(res.upfrontFees, currency)}
                  </div>
                </div>
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Total repayment</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#102D35]">
                    {formatMoney(res.totalRepayment, currency)}
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif-display text-base font-semibold text-[#102D35]">
                    Cost composition
                  </h4>
                  <span className="text-xs text-[#4C6268]">
                    Effective rate incl. upfront fees:{' '}
                    <strong className="font-mono tabular-nums text-[#102D35]">
                      {formatPercent(res.effectiveApr, 2)}
                    </strong>
                  </span>
                </div>
                <CostBreakdownBar
                  principal={res.principal}
                  interest={res.totalInterest}
                  fees={res.upfrontFees}
                  currency={currency}
                />
              </div>

              <div className="rounded-lg border border-[#E5E2D8] bg-[#FAF9F5] p-5 text-xs leading-relaxed text-[#4C6268] space-y-2">
                <p className="font-semibold text-[#102D35]">How this estimate is calculated</p>
                <p>
                  Uses the standard fixed-rate amortization formula{' '}
                  <span className="font-mono text-[#102D35]">M = P × [r(1+r)^n] ÷ [(1+r)^n − 1]</span>,
                  assuming monthly compounding, equal installments, and no late fees or rate changes.
                  Upfront fees are added to total repayment cost and factored into the estimated effective rate shown above.
                </p>
              </div>
            </>
          ) : (
            <div role="alert" className="card-surface rounded-lg p-6 text-sm text-[#9A3324]">
              Correct the highlighted fields and click Calculate to view your updated monthly loan estimate.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
