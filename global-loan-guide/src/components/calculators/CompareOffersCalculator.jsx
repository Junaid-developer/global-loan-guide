import { useState } from 'react';
import { RotateCcw, Scale, Lock } from 'lucide-react';
import { compareTwoLoanOffers } from '../../utils/loanMath';
import { formatMoney, formatPercent, formatMonthsAsYears, getCurrencyMeta } from '../../utils/currency';
import { CalculatorInput } from '../CalculatorInput';
import { CurrencySelect } from '../CurrencySelect';
import { Chart3DColumns } from '../Chart3DColumns';

const DEFAULTS = {
  principal: '50000',
  termYears: '5',
  offerALabel: 'Offer A (Lower fee)',
  offerARate: '7.4',
  offerAFees: '200',
  offerBLabel: 'Offer B (Lower rate)',
  offerBRate: '6.6',
  offerBFees: '1400',
};

export function CompareOffersCalculator({ currency, onCurrencyChange }) {
  const [form, setForm] = useState(DEFAULTS);
  const [outcome, setOutcome] = useState(() =>
    compareTwoLoanOffers({
      principal: DEFAULTS.principal,
      termYears: DEFAULTS.termYears,
      offerA: {
        label: DEFAULTS.offerALabel,
        annualRate: DEFAULTS.offerARate,
        upfrontFees: DEFAULTS.offerAFees,
      },
      offerB: {
        label: DEFAULTS.offerBLabel,
        annualRate: DEFAULTS.offerBRate,
        upfrontFees: DEFAULTS.offerBFees,
      },
    })
  );

  const curMeta = getCurrencyMeta(currency);

  function updateField(key, val) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  function handleCalculate(e) {
    e.preventDefault();
    setOutcome(
      compareTwoLoanOffers({
        principal: form.principal,
        termYears: form.termYears,
        offerA: {
          label: form.offerALabel.trim() || 'Offer A',
          annualRate: form.offerARate,
          upfrontFees: form.offerAFees,
        },
        offerB: {
          label: form.offerBLabel.trim() || 'Offer B',
          annualRate: form.offerBRate,
          upfrontFees: form.offerBFees,
        },
      })
    );
  }

  function handleReset() {
    setForm(DEFAULTS);
    setOutcome(
      compareTwoLoanOffers({
        principal: DEFAULTS.principal,
        termYears: DEFAULTS.termYears,
        offerA: {
          label: DEFAULTS.offerALabel,
          annualRate: DEFAULTS.offerARate,
          upfrontFees: DEFAULTS.offerAFees,
        },
        offerB: {
          label: DEFAULTS.offerBLabel,
          annualRate: DEFAULTS.offerBRate,
          upfrontFees: DEFAULTS.offerBFees,
        },
      })
    );
  }

  const res = outcome.valid ? outcome.result : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#EAE8E0]">
        <div>
          <h3 className="font-serif-display text-2xl font-semibold text-[#102D35]">
            Compare Two Loan Offers Calculator
          </h3>
          <p className="text-sm text-[#4C6268] mt-1 max-w-2xl">
            Rank two hypothetical offers fairly by locking both to the exact same loan principal and repayment term, exposing fee-versus-rate trade-offs.
          </p>
        </div>
        <CurrencySelect id="compare-currency" value={currency} onChange={onCurrencyChange} />
      </div>

      <form onSubmit={handleCalculate} noValidate className="space-y-5">
        {/* Shared Equal Terms Strip */}
        <div className="glass-panel rounded-xl p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#102D35] mb-4">
            <Lock className="w-3.5 h-3.5 text-[#2D8C83]" aria-hidden="true" />
            <span>Shared comparison terms (equal principal &amp; equal term enforced)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CalculatorInput
              id="cmp-principal"
              label="Shared loan amount (both offers)"
              prefix={curMeta.symbol}
              value={form.principal}
              onChange={(v) => updateField('principal', v)}
              error={outcome.errors.principal}
            />
            <CalculatorInput
              id="cmp-term"
              label="Shared loan term (both offers)"
              suffix="yrs"
              value={form.termYears}
              onChange={(v) => updateField('termYears', v)}
              error={outcome.errors.termYears}
            />
          </div>
          {outcome.errors.equalTerms && (
            <p role="alert" className="mt-2 text-xs font-medium text-[#9A3324]">
              {outcome.errors.equalTerms}
            </p>
          )}
        </div>

        {/* Offer A & Offer B side-by-side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="glass-panel hover-lift-3d rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#EAE8E0] pb-3">
              <span className="font-serif-display text-lg font-semibold text-[#102D35]">Offer A</span>
              <span className="text-xs text-[#667A80]">Fixed terms synced above</span>
            </div>
            <CalculatorInput
              id="cmp-a-label"
              label="Offer name (optional)"
              type="text"
              value={form.offerALabel}
              onChange={(v) => updateField('offerALabel', v)}
            />
            <CalculatorInput
              id="cmp-a-rate"
              label="Annual interest rate"
              suffix="%"
              value={form.offerARate}
              onChange={(v) => updateField('offerARate', v)}
              error={outcome.errors.offerARate}
            />
            <CalculatorInput
              id="cmp-a-fees"
              label="Upfront fees"
              prefix={curMeta.symbol}
              value={form.offerAFees}
              onChange={(v) => updateField('offerAFees', v)}
              error={outcome.errors.offerAFees}
              hint="Origination, arrangement, or closing charges."
            />
          </div>

          <div className="glass-panel hover-lift-3d rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#EAE8E0] pb-3">
              <span className="font-serif-display text-lg font-semibold text-[#102D35]">Offer B</span>
              <span className="text-xs text-[#667A80]">Fixed terms synced above</span>
            </div>
            <CalculatorInput
              id="cmp-b-label"
              label="Offer name (optional)"
              type="text"
              value={form.offerBLabel}
              onChange={(v) => updateField('offerBLabel', v)}
            />
            <CalculatorInput
              id="cmp-b-rate"
              label="Annual interest rate"
              suffix="%"
              value={form.offerBRate}
              onChange={(v) => updateField('offerBRate', v)}
              error={outcome.errors.offerBRate}
            />
            <CalculatorInput
              id="cmp-b-fees"
              label="Upfront fees"
              prefix={curMeta.symbol}
              value={form.offerBFees}
              onChange={(v) => updateField('offerBFees', v)}
              error={outcome.errors.offerBFees}
              hint="Origination, arrangement, or closing charges."
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#102D35] px-6 py-2.5 text-sm font-semibold text-[#F7F6F1] hover:bg-[#1C424D] transition-colors cursor-pointer"
          >
            <Scale className="w-4 h-4" aria-hidden="true" />
            Calculate comparison
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CFCBC0] bg-white px-5 py-2.5 text-sm font-medium text-[#3D5258] hover:bg-[#F7F6F1] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </form>

      {res ? (
        <div className="space-y-5 pt-2">
          {/* Summary Banner */}
          <div className="rounded-xl glass-navy text-[#F7F6F1] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium tracking-wide text-[#EBD095]">
                Lower estimated total repayment (held to full {res.termYears}-year term)
              </p>
              <h4 className="font-serif-display text-2xl sm:text-3xl font-semibold">
                {res.lowerTotalCost === 'tie'
                  ? 'Both offers carry the same total repayment cost'
                  : `${res.lowerTotalCost === 'A' ? res.offerA.label : res.offerB.label} costs less overall`}
              </h4>
              {res.breakevenMonths && res.breakevenMonths <= res.totalMonths && (
                <p className="text-xs text-[#C2D1D5] pt-1">
                  Cash-flow fee crossover: approximately{' '}
                  <strong className="text-[#F7F6F1]">{res.breakevenMonths} months</strong> ({formatMonthsAsYears(res.breakevenMonths)}).
                  This compares upfront fees plus monthly instalments only; it is not an early-settlement or remaining-balance calculation.
                </p>
              )}
            </div>

            {res.lowerTotalCost !== 'tie' && (
              <div className="shrink-0 md:text-right border-t md:border-t-0 md:border-l border-[#234852] pt-4 md:pt-0 md:pl-6">
                <div className="text-xs text-[#C2D1D5]">Estimated total difference</div>
                <div className="font-mono tabular-nums text-3xl font-semibold text-[#D6AC62] mt-1">
                  {formatMoney(res.totalCostSavings, currency)}
                </div>
                <div className="text-xs text-[#9AB0B6] mt-1">
                  {formatMoney(res.monthlyDifference, currency)}/mo difference
                </div>
              </div>
            )}
          </div>

          {/* Comparison Table */}
          <div className="card-surface rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F5] border-b border-[#EAE8E0] text-xs font-semibold text-[#4C6268]">
                    <th className="px-5 py-3.5">Metric ({formatMoney(res.principal, currency, { decimals: 0 })} · {res.termYears} yrs)</th>
                    <th className="px-5 py-3.5 text-right">{res.offerA.label}</th>
                    <th className="px-5 py-3.5 text-right">{res.offerB.label}</th>
                    <th className="px-5 py-3.5 text-right">Difference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EEE7]">
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#102D35]">Monthly payment</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#102D35]">
                      {formatMoney(res.offerA.monthlyPayment, currency)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#102D35]">
                      {formatMoney(res.offerB.monthlyPayment, currency)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#4C6268]">
                      {formatMoney(res.monthlyDifference, currency)}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#102D35]">Nominal interest rate</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#102D35]">
                      {formatPercent(res.offerA.annualRate, 2)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#102D35]">
                      {formatPercent(res.offerB.annualRate, 2)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#4C6268]">
                      {formatPercent(Math.abs(res.offerA.annualRate - res.offerB.annualRate), 2)}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#102D35]">Effective rate incl. fees</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#236F68]">
                      {formatPercent(res.offerA.effectiveApr, 2)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#236F68]">
                      {formatPercent(res.offerB.effectiveApr, 2)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#4C6268]">
                      {formatPercent(Math.abs(res.offerA.effectiveApr - res.offerB.effectiveApr), 2)}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#102D35]">Total interest</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#102D35]">
                      {formatMoney(res.offerA.totalInterest, currency)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#102D35]">
                      {formatMoney(res.offerB.totalInterest, currency)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#4C6268]">
                      {formatMoney(res.interestDifference, currency)}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#102D35]">Upfront fees</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#B58B42]">
                      {formatMoney(res.offerA.upfrontFees, currency)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#B58B42]">
                      {formatMoney(res.offerB.upfrontFees, currency)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#4C6268]">
                      {formatMoney(res.feesDifference, currency)}
                    </td>
                  </tr>
                  <tr className="bg-[#FAF9F5] font-semibold">
                    <td className="px-5 py-3.5 text-[#102D35]">Total repayment cost</td>
                    <td className={`px-5 py-3.5 text-right font-mono tabular-nums ${res.lowerTotalCost === 'A' ? 'text-[#236F68]' : 'text-[#102D35]'}`}>
                      {formatMoney(res.offerA.totalRepayment, currency)}
                      {res.lowerTotalCost === 'A' && (
                        <span className="block text-[11px] font-sans font-medium text-[#236F68]">Lower total cost</span>
                      )}
                    </td>
                    <td className={`px-5 py-3.5 text-right font-mono tabular-nums ${res.lowerTotalCost === 'B' ? 'text-[#236F68]' : 'text-[#102D35]'}`}>
                      {formatMoney(res.offerB.totalRepayment, currency)}
                      {res.lowerTotalCost === 'B' && (
                        <span className="block text-[11px] font-sans font-medium text-[#236F68]">Lower total cost</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono tabular-nums text-[#102D35]">
                      {formatMoney(res.totalCostSavings, currency)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Visual 3D Cost Column Comparison */}
          <div className="glass-panel rounded-xl p-5 sm:p-6">
            <Chart3DColumns
              title="3D borrowing cost comparison"
              subtitle="Side-by-side comparison of total interest plus upfront fees (excluding shared principal)"
              currency={currency}
              items={[
                {
                  label: res.offerA.label,
                  value: res.offerA.totalInterest + res.offerA.upfrontFees,
                  tone: res.lowerTotalCost === 'A' ? 'teal' : 'navy',
                  sublabel: `Fees ${formatMoney(res.offerA.upfrontFees, currency, { decimals: 0 })}`,
                },
                {
                  label: res.offerB.label,
                  value: res.offerB.totalInterest + res.offerB.upfrontFees,
                  tone: res.lowerTotalCost === 'B' ? 'teal' : 'navy',
                  sublabel: `Fees ${formatMoney(res.offerB.upfrontFees, currency, { decimals: 0 })}`,
                },
                {
                  label: 'Cost difference',
                  value: res.totalCostSavings,
                  tone: 'gold',
                  sublabel: res.lowerTotalCost === 'tie' ? 'Tied total cost' : `${res.lowerTotalCost === 'A' ? 'Offer A' : 'Offer B'} lower`,
                },
              ]}
            />
          </div>
        </div>
      ) : (
        <div role="alert" className="card-surface rounded-lg p-6 text-sm text-[#9A3324]">
          Fix the highlighted inputs above to compare both loan offers accurately.
        </div>
      )}
    </div>
  );
}
