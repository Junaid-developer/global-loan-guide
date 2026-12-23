import { Calculator, Scale, Home as HomeIcon, Wallet, TrendingDown } from 'lucide-react';
import { MonthlyLoanCalculator } from '../components/calculators/MonthlyLoanCalculator';
import { LoanRepaymentCalculator } from '../components/calculators/LoanRepaymentCalculator';
import { CompareOffersCalculator } from '../components/calculators/CompareOffersCalculator';
import { MortgageCalculator } from '../components/calculators/MortgageCalculator';
import { AffordabilityCalculator } from '../components/calculators/AffordabilityCalculator';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { AdSenseSlot } from '../components/AdSenseSlot';

const TABS = [
  { id: 'monthly', label: 'Monthly Payment', icon: Calculator },
  { id: 'repayment', label: 'Loan Repayment', icon: TrendingDown },
  { id: 'compare', label: 'Compare Offers', icon: Scale },
  { id: 'mortgage', label: 'Mortgage Payment', icon: HomeIcon },
  { id: 'affordability', label: 'Loan Affordability', icon: Wallet },
];

export function CalculatorsPage({ activeTab, onTabChange, currency, onCurrencyChange, onNavigate }) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold tracking-wider text-[#236F68]">
          Browser-Based Financial Toolkit
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#102D35] leading-tight">
          Loan &amp; Mortgage Calculators
        </h1>
        <p className="text-base leading-relaxed text-[#4C6268]">
          Five independent calculators running strictly inside your browser using standard fixed-rate amortization formulas. Currency selection changes display formatting only and does not convert currencies.
        </p>
      </div>

      <div className="card-elevated rounded-xl overflow-hidden bg-white">
        <div
          role="tablist"
          aria-label="Choose a financial calculator"
          className="flex overflow-x-auto border-b border-[#DFDCD0] bg-[#FAF9F5] p-1.5 gap-1"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#102D35] text-[#F7F6F1]'
                    : 'text-[#4C6268] hover:text-[#102D35] hover:bg-[#ECEAE0]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-8 bg-gradient-to-br from-white/80 via-[#FAF9F5]/75 to-white/85">
          {activeTab === 'monthly' && (
            <MonthlyLoanCalculator currency={currency} onCurrencyChange={onCurrencyChange} />
          )}
          {activeTab === 'repayment' && (
            <LoanRepaymentCalculator currency={currency} onCurrencyChange={onCurrencyChange} />
          )}
          {activeTab === 'compare' && (
            <CompareOffersCalculator currency={currency} onCurrencyChange={onCurrencyChange} />
          )}
          {activeTab === 'mortgage' && (
            <MortgageCalculator currency={currency} onCurrencyChange={onCurrencyChange} />
          )}
          {activeTab === 'affordability' && (
            <AffordabilityCalculator currency={currency} onCurrencyChange={onCurrencyChange} />
          )}
        </div>
      </div>

      <AdSenseSlot label="Calculators page reserved display advertising area" />
      <DisclaimerBanner onNavigate={onNavigate} />
    </div>
  );
}
