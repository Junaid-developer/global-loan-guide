import { useState } from 'react';
import { RotateCcw, Calculator } from 'lucide-react';
import { calculateMortgage } from '../../utils/loanMath';
import { formatMoney, formatPercent, getCurrencyMeta } from '../../utils/currency';
import { CalculatorInput } from '../CalculatorInput';
import { CurrencySelect } from '../CurrencySelect';
import { CostBreakdownBar } from '../CostBreakdownBar';
import { Chart3DColumns } from '../Chart3DColumns';
import { AmortizationTable } from '../AmortizationTable';

const DEFAULTS = {
  homePrice: '400000',
  downPayment: '80000',
  annualRate: '6.5',
  termYears: '30',
  upfrontFees: '6500',
  annualPropertyTax: '4200',
  annualHomeInsurance: '1600',
  monthlyHoa: '0',
  monthlyPmi: '0',
};

export function MortgageCalculator({ currency, onCurrencyChange }) {
  const [form, setForm] = useState(DEFAULTS);
  const [outcome, setOutcome] = useState(() => calculateMortgage(DEFAULTS));
  const [showSchedule, setShowSchedule] = useState(false);
  const curMeta = getCurrencyMeta(currency);

  function updateField(key, val) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  function handleCalculate(e) {
    e.preventDefault();
    setOutcome(calculateMortgage(form));
  }

  function handleReset() {
    setForm(DEFAULTS);
    setOutcome(calculateMortgage(DEFAULTS));
  }

  const res = outcome.valid ? outcome.result : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#EAE8E0]">
        <div>
          <h3 className="font-serif-display text-2xl font-semibold text-[#102D35]">
            Mortgage Payment Calculator
          </h3>
          <p className="text-sm text-[#4C6268] mt-1 max-w-2xl">
            Model monthly principal and interest alongside optional taxes, home insurance, HOA dues, mortgage insurance, and upfront closing fees.
          </p>
        </div>
        <CurrencySelect id="mtg-currency" value={currency} onChange={onCurrencyChange} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form onSubmit={handleCalculate} noValidate className="lg:col-span-5 space-y-4 glass-panel rounded-xl p-5 sm:p-6">
          <CalculatorInput
            id="mtg-price"
            label="Property price"
            prefix={curMeta.symbol}
            value={form.homePrice}
            onChange={(v) => updateField('homePrice', v)}
            error={outcome.errors.homePrice}
          />
          <CalculatorInput
            id="mtg-down"
            label="Down payment"
            prefix={curMeta.symbol}
            value={form.downPayment}
            onChange={(v) => updateField('downPayment', v)}
            error={outcome.errors.downPayment}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CalculatorInput
              id="mtg-rate"
              label="Annual interest rate"
              suffix="%"
              value={form.annualRate}
              onChange={(v) => updateField('annualRate', v)}
              error={outcome.errors.annualRate}
            />
            <CalculatorInput
              id="mtg-term"
              label="Mortgage term"
              suffix="yrs"
              value={form.termYears}
              onChange={(v) => updateField('termYears', v)}
              error={outcome.errors.termYears}
            />
          </div>
          <CalculatorInput
            id="mtg-fees"
            label="Upfront closing / lender fees"
            prefix={curMeta.symbol}
            value={form.upfrontFees}
            onChange={(v) => updateField('upfrontFees', v)}
            error={outcome.errors.upfrontFees}
            hint="Valuation, legal, arrangement, or origination estimates."
          />

          <div className="pt-3 border-t border-[#EAE8E0]">
            <p className="text-xs font-semibold text-[#4C6268] mb-3">Optional monthly housing costs</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <CalculatorInput
                id="mtg-tax"
                label="Annual property tax"
                prefix={curMeta.symbol}
                value={form.annualPropertyTax}
                onChange={(v) => updateField('annualPropertyTax', v)}
                error={outcome.errors.annualPropertyTax}
              />
              <CalculatorInput
                id="mtg-ins"
                label="Annual home insurance"
                prefix={curMeta.symbol}
                value={form.annualHomeInsurance}
                onChange={(v) => updateField('annualHomeInsurance', v)}
                error={outcome.errors.annualHomeInsurance}
              />
              <CalculatorInput
                id="mtg-hoa"
                label="Monthly HOA / strata"
                prefix={curMeta.symbol}
                value={form.monthlyHoa}
                onChange={(v) => updateField('monthlyHoa', v)}
                error={outcome.errors.monthlyHoa}
              />
              <CalculatorInput
                id="mtg-pmi"
                label="Monthly mortgage insurance"
                prefix={curMeta.symbol}
                value={form.monthlyPmi}
                onChange={(v) => updateField('monthlyPmi', v)}
                error={outcome.errors.monthlyPmi}
              />
            </div>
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
              <div className="rounded-xl glass-navy text-[#F7F6F1] p-6 sm:p-7">
                <p className="text-xs font-medium tracking-wide text-[#EBD095]">
                  Estimated total monthly housing payment
                </p>
                <div className="mt-2 font-serif-display text-4xl sm:text-5xl font-semibold tabular-nums">
                  {formatMoney(res.totalMonthlyHousing, currency)}
                </div>
                <div className="mt-4 pt-4 border-t border-[#234852] grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <span className="text-[#9AB0B6] block">Principal &amp; interest</span>
                    <span className="font-mono tabular-nums text-[#F7F6F1] font-medium">
                      {formatMoney(res.monthlyPrincipalAndInterest, currency)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#9AB0B6] block">Property tax</span>
                    <span className="font-mono tabular-nums text-[#F7F6F1] font-medium">
                      {formatMoney(res.monthlyPropertyTax, currency)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#9AB0B6] block">Insurance</span>
                    <span className="font-mono tabular-nums text-[#F7F6F1] font-medium">
                      {formatMoney(res.monthlyHomeInsurance, currency)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#9AB0B6] block">HOA &amp; PMI</span>
                    <span className="font-mono tabular-nums text-[#F7F6F1] font-medium">
                      {formatMoney(res.monthlyHoa + res.monthlyPmi, currency)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Loan amount</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#102D35]">
                    {formatMoney(res.loanAmount, currency, { decimals: 0 })}
                  </div>
                  <div className="text-[11px] text-[#667A80] mt-0.5 tabular-nums">
                    LTV {formatPercent(res.ltvPercent, 1)}
                  </div>
                </div>
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Total interest</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#236F68]">
                    {formatMoney(res.totalInterest, currency, { decimals: 0 })}
                  </div>
                </div>
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Cash at closing</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#B58B42]">
                    {formatMoney(res.cashDueAtClosing, currency, { decimals: 0 })}
                  </div>
                </div>
                <div className="metric-tile-3d rounded-lg p-4">
                  <div className="text-xs text-[#667A80]">Total loan repayment</div>
                  <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#102D35]">
                    {formatMoney(res.totalRepayment, currency, { decimals: 0 })}
                  </div>
                </div>
              </div>

              {res.highLtvNote && (
                <div role="note" className="rounded-lg border border-[#E5D3A8] bg-[#FAF4E6] px-4 py-3 text-xs text-[#5B451B]">
                  <strong>High LTV note ({formatPercent(res.ltvPercent, 1)}):</strong> When borrowing above 80% of property value, many lenders charge mortgage insurance or higher interest tiers. Check local rules for your market.
                </div>
              )}

              <div className="glass-panel rounded-xl p-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif-display text-base font-semibold text-[#102D35]">
                    Mortgage loan cost breakdown (P&amp;I + closing fees)
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowSchedule((s) => !s)}
                    className="text-xs font-semibold text-[#236F68] hover:text-[#102D35] underline underline-offset-4 cursor-pointer"
                  >
                    {showSchedule ? 'Hide amortization table' : 'View amortization table'}
                  </button>
                </div>
                <CostBreakdownBar
                  principal={res.loanAmount}
                  interest={res.totalInterest}
                  fees={res.upfrontFees}
                  currency={currency}
                />
                <Chart3DColumns
                  title="Monthly payment components"
                  subtitle="Principal & interest alongside recurring taxes, insurance, HOA, and PMI"
                  currency={currency}
                  items={[
                    { label: 'Principal & interest', value: res.monthlyPrincipalAndInterest, tone: 'navy', decimals: 0 },
                    { label: 'Property tax', value: res.monthlyPropertyTax, tone: 'teal', decimals: 0 },
                    { label: 'Insurance', value: res.monthlyHomeInsurance, tone: 'gold', decimals: 0 },
                    { label: 'HOA & PMI', value: res.monthlyHoa + res.monthlyPmi, tone: 'teal', decimals: 0 },
                  ]}
                />
                <p className="text-xs text-[#667A80] leading-relaxed">
                  Note: Standard monthly compounding is used. Some markets (such as Canadian fixed mortgages) apply semi-annual compounding conventions by law—always confirm lender contract calculations.
                </p>
              </div>
            </>
          ) : (
            <div role="alert" className="card-surface rounded-lg p-6 text-sm text-[#9A3324]">
              Review the highlighted mortgage inputs and click Calculate to update your estimate.
            </div>
          )}
        </div>
      </div>

      {res && showSchedule && (
        <AmortizationTable yearly={res.yearly} schedule={res.schedule} currency={currency} />
      )}
    </div>
  );
}
