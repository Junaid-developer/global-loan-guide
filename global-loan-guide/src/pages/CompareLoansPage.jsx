import { CompareOffersCalculator } from '../components/calculators/CompareOffersCalculator';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { AdSenseSlot } from '../components/AdSenseSlot';

export function CompareLoansPage({ currency, onCurrencyChange, onNavigate }) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold tracking-wider text-[#236F68]">
          Side-by-Side Evaluation
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#102D35] leading-tight">
          Compare Hypothetical Loan Offers
        </h1>
        <p className="text-base leading-relaxed text-[#4C6268]">
          To compare two quotes fairly, principal and loan term must remain identical. Enter two hypothetical interest rates and upfront fee amounts below to measure true monthly and lifetime repayment differences.
        </p>
      </div>

      <div className="pt-2">
        <CompareOffersCalculator currency={currency} onCurrencyChange={onCurrencyChange} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel hover-lift-3d rounded-xl p-6 space-y-2">
          <h2 className="font-serif-display text-xl font-semibold text-[#102D35]">
            01. Keep terms locked
          </h2>
          <p className="text-sm text-[#4C6268] leading-relaxed">
            Stretching one offer across more years shrinks the monthly figure while inflating cumulative interest. Comparing equal terms prevents distorted conclusions.
          </p>
        </div>
        <div className="glass-panel hover-lift-3d rounded-xl p-6 space-y-2">
          <h2 className="font-serif-display text-xl font-semibold text-[#102D35]">
            02. Include upfront fees
          </h2>
          <p className="text-sm text-[#4C6268] leading-relaxed">
            Origination charges, arrangement fees, and discount points directly raise your effective borrowing rate—especially if you refinance early.
          </p>
        </div>
        <div className="glass-panel hover-lift-3d rounded-xl p-6 space-y-2">
          <h2 className="font-serif-display text-xl font-semibold text-[#102D35]">
            03. Check contract flexibility
          </h2>
          <p className="text-sm text-[#4C6268] leading-relaxed">
            Numbers alone do not show prepayment penalties, variable-rate caps, or late-fee terms. Always review written lender disclosure sheets.
          </p>
        </div>
      </div>

      <AdSenseSlot label="Compare Loans reserved display advertising area" />
      <DisclaimerBanner onNavigate={onNavigate} />
    </div>
  );
}
