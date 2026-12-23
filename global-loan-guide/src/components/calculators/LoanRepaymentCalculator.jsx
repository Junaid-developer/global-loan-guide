import { useState } from 'react';
import { RotateCcw, Calculator } from 'lucide-react';
import { calculateLoanRepayment } from '../../utils/loanMath';
import { formatMoney, formatMonthsAsYears, getCurrencyMeta } from '../../utils/currency';
import { CalculatorInput } from '../CalculatorInput';
import { CurrencySelect } from '../CurrencySelect';
import { CostBreakdownBar } from '../CostBreakdownBar';
import { Chart3DColumns } from '../Chart3DColumns';
import { AmortizationTable } from '../AmortizationTable';

const DEFAULTS = {
  principal: '30000',
  annualRate: '6.5',
  termYears: '5',
  upfrontFees: '250',
  extraMonthly: '100',
};

export function LoanRepaymentCalculator({ currency, onCurrencyChange }) {
  const [form, setForm] = useState(DEFAULTS);
  const [outcome, setOutcome] = useState(() => calculateLoanRepayment(DEFAULTS));
  const curMeta = getCurrencyMeta(currency);

  function updateField(key, val) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  function handleCalculate(e) {
    e.preventDefault();
    setOutcome(calculateLoanRepayment(form));
  }

  function handleReset() {
    setForm(DEFAULTS);
    setOutcome(calculateLoanRepayment(DEFAULTS));
  }

  const res = outcome.valid ? outcome.result : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#EAE8E0]">
        <div>
          <h3 className="font-serif-display text-2xl font-semibold text-[#102D35]">
            Loan Repayment Calculator
          </h3>
          <p className="text-sm text-[#4C6268] mt-1 max-w-2xl">
            Generate a full annual and monthly amortization schedule, and model how optional extra monthly payments reduce total interest and payoff time.
          </p>
        </div>
        <CurrencySelect id="repay-currency" value={currency} onChange={onCurrencyChange} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form onSubmit={handleCalculate} noValidate className="lg:col-span-5 space-y-4 glass-panel rounded-xl p-5 sm:p-6">
          <CalculatorInput
            id="repay-principal"
            label="Loan amount"
            prefix={curMeta.symbol}
            value={form.principal}
            onChange={(v) => updateField('principal', v)}
            error={outcome.errors.principal}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CalculatorInput
              id="repay-rate"
              label="Annual interest rate"
              suffix="%"
              value={form.annualRate}
              onChange={(v) => updateField('annualRate', v)}
              error={outcome.errors.annualRate}
            />
            <CalculatorInput
              id="repay-term"
              label="Original term"
              suffix="yrs"
              value={form.termYears}
              onChange={(v) => updateField('termYears', v)}
              error={outcome.errors.termYears}
            />
          </div>
          <CalculatorInput
            id="repay-fees"
            label="Upfront fees (optional)"
            prefix={curMeta.symbol}
            value={form.upfrontFees}
            onChange={(v) => updateField('upfrontFees', v)}
            error={outcome.errors.upfrontFees}
          />
          <CalculatorInput
            id="repay-extra"
            label="Extra monthly payment (optional)"
            prefix={curMeta.symbol}
            value={form.extraMonthly}
            onChange={(v) => updateField('extraMonthly', v)}
            error={outcome.errors.extraMonthly}
            hint="Applied directly to principal each month, assuming no prepayment penalty."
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl glass-navy text-[#F7F6F1] p-5">
                  <div className="text-xs text-[#EBD095]">
                    {res.extraMonthly > 0 ? 'Total monthly outlay (incl. extra)' : 'Standard monthly payment'}
                  </div>
                  <div className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-semibold tabular-nums">
                    {formatMoney(res.effectiveMonthlyPayment, currency)}
                  </div>
                  <div className="mt-2 text-xs text-[#C2D1D5]">
                    Scheduled base: <span className="font-mono tabular-nums text-[#F7F6F1]">{formatMoney(res.monthlyPayment, currency)}</span>
                  </div>
                </div>

                <div className="rounded-xl glass-teal p-5">
                  <div className="text-xs font-semibold text-[#236F68]">Estimated payoff time</div>
                  <div className="mt-1.5 font-serif-display text-2xl sm:text-3xl font-semibold text-[#102D35] tabular-nums">
                    {formatMonthsAsYears(res.actualMonths)}
                  </div>
                  <div className="mt-2 text-xs text-[#3D5258]">
                    {res.monthsSaved > 0 ? (
                      <>
                        Saves <strong>{formatMonthsAsYears(res.monthsSaved)}</strong> and{' '}
                        <strong className="font-mono tabular-nums">{formatMoney(res.interestSaved, currency)}</strong> in interest.
                      </>
                    ) : (
                      'Add an extra monthly amount to preview early payoff savings.'
                    )}
                  </div>
                </div>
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
                    {formatMoney(res.totalInterestWithExtra, currency)}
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
                    {formatMoney(res.totalRepaymentWithExtra, currency)}
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-xl p-5 space-y-5">
                <CostBreakdownBar
                  principal={res.principal}
                  interest={res.totalInterestWithExtra}
                  fees={res.upfrontFees}
                  currency={currency}
                />
                {res.extraMonthly > 0 && (
                  <Chart3DColumns
                    title="Total interest impact"
                    subtitle="Standard schedule versus accelerated monthly payoff"
                    currency={currency}
                    items={[
                      { label: 'Standard schedule', value: res.totalInterest, tone: 'navy', sublabel: `${res.totalMonths} mos` },
                      { label: 'With extra payment', value: res.totalInterestWithExtra, tone: 'teal', sublabel: `${res.actualMonths} mos` },
                      { label: 'Interest saved', value: res.interestSaved, tone: 'gold', sublabel: `${res.monthsSaved} mos earlier` },
                    ]}
                  />
                )}
              </div>
            </>
          ) : (
            <div role="alert" className="card-surface rounded-lg p-6 text-sm text-[#9A3324]">
              Please fix the validation errors in the form and click Calculate to rebuild your repayment schedule.
            </div>
          )}
        </div>
      </div>

      {res && (
        <AmortizationTable
          yearly={res.yearlyWithExtra}
          schedule={res.scheduleWithExtra}
          currency={currency}
        />
      )}
    </div>
  );
}
