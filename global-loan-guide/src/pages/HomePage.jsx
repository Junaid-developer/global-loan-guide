import { useState } from 'react';
import { ArrowRight, Calculator, Scale, Home as HomeIcon, Wallet, TrendingDown } from 'lucide-react';
import { LOAN_CATEGORIES } from '../data/loanCategoriesData';
import { EDUCATIONAL_GUIDES } from '../data/guidesData';
import { COUNTRY_GUIDES } from '../data/countriesData';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { AdSenseSlot } from '../components/AdSenseSlot';
import { Hero3DStage } from '../components/Hero3DStage';
import { TiltCard } from '../components/TiltCard';
import { MonthlyLoanCalculator } from '../components/calculators/MonthlyLoanCalculator';
import { LoanRepaymentCalculator } from '../components/calculators/LoanRepaymentCalculator';
import { CompareOffersCalculator } from '../components/calculators/CompareOffersCalculator';
import { MortgageCalculator } from '../components/calculators/MortgageCalculator';
import { AffordabilityCalculator } from '../components/calculators/AffordabilityCalculator';

const FEATURED_TABS = [
  { id: 'monthly', label: 'Monthly Payment', icon: Calculator },
  { id: 'repayment', label: 'Loan Repayment', icon: TrendingDown },
  { id: 'compare', label: 'Compare Two Offers', icon: Scale },
  { id: 'mortgage', label: 'Mortgage Payment', icon: HomeIcon },
  { id: 'affordability', label: 'Affordability', icon: Wallet },
];

export function HomePage({ currency, onCurrencyChange, onNavigate, onOpenCalculator }) {
  const [activeTab, setActiveTab] = useState('monthly');

  return (
    <div className="space-y-20">
      {/* HERO SECTION */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-xs font-semibold tracking-wider text-[#236F68] mb-4">
              Independent Financial Education · Browser-Based Tools
            </p>
            <h1 className="font-serif-display text-[clamp(2.5rem,4.6vw,3.85rem)] font-semibold leading-[1.06] tracking-tight text-[#102D35]">
              Loan Payment Calculator & Loan Comparison Tools
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4C6268] max-w-xl">
              Understand true borrowing costs before speaking with any lender. Calculate monthly installments, inspect full amortization schedules, and compare hypothetical offers on equal principal and terms.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/compare-loans"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/compare-loans');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#102D35] px-6 py-3 text-sm font-semibold text-[#F7F6F1] hover:bg-[#1C424D] transition-colors whitespace-nowrap"
              >
                Compare Loan Offers
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/calculators"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/calculators');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CFCBC0] bg-white px-5 py-3 text-sm font-semibold text-[#102D35] hover:bg-[#ECEAE0]/70 transition-colors whitespace-nowrap"
              >
                Explore all calculators
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center">
            <div className="w-full">
              <Hero3DStage currency={currency} />
            </div>
          </div>
        </div>

        {/* Full-width factual principle strip below hero split */}
        <div className="mt-10 pt-6 border-t border-[#DFDCD0] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="font-mono tabular-nums text-2xl font-semibold text-[#102D35]">5 Tools</div>
            <p className="text-xs text-[#667A80] mt-1">Payment, repayment, comparison, mortgage &amp; affordability</p>
          </div>
          <div>
            <div className="font-mono tabular-nums text-2xl font-semibold text-[#102D35]">8 Currencies</div>
            <p className="text-xs text-[#667A80] mt-1">Formatting symbols only — no FX conversion claims</p>
          </div>
          <div>
            <div className="font-mono tabular-nums text-2xl font-semibold text-[#102D35]">7 Markets</div>
            <p className="text-xs text-[#667A80] mt-1">High-level regulatory guides across English-speaking regions</p>
          </div>
          <div>
            <div className="font-mono tabular-nums text-2xl font-semibold text-[#102D35]">0 Uploads</div>
            <p className="text-xs text-[#667A80] mt-1">No bank logins, IDs, credit scores, or backend tracking</p>
          </div>
        </div>
      </section>

      {/* FEATURED CALCULATORS WORKBENCH */}
      <section id="featured-calculators" className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#236F68] mb-2">Interactive Suite</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#102D35]">
              Featured Loan Calculators
            </h2>
          </div>
          <a
            href="/calculators"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/calculators');
            }}
            className="text-sm font-semibold text-[#236F68] hover:text-[#102D35] underline underline-offset-4 whitespace-nowrap"
          >
            Open full calculator hub
          </a>
        </div>

        <div className="card-elevated rounded-xl overflow-hidden">
          <div
            role="tablist"
            aria-label="Featured loan calculators"
            className="flex overflow-x-auto border-b border-[#DFDCD0] bg-[#FAF9F5] p-1.5 gap-1"
          >
            {FEATURED_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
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
      </section>

      {/* LOAN CATEGORIES */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#236F68] mb-2">Product Architecture</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#102D35]">
              Explore Loan Categories
            </h2>
          </div>
          <p className="text-sm text-[#4C6268] max-w-md">
            Learn how core structures, collateral rules, and fee mechanics differ across major borrowing types.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LOAN_CATEGORIES.map((cat) => (
            <TiltCard key={cat.id} className="rounded-xl h-full" maxTilt={2.2}>
              <article className="card-surface hover-lift-3d rounded-xl overflow-hidden flex flex-col h-full">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEAE0]">
                  <img
                    src={cat.image}
                    alt={cat.imageAlt}
                    width="800"
                    height="500"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#667A80] mb-1.5">{cat.kicker}</p>
                  <h3 className="font-serif-display text-2xl font-semibold text-[#102D35]">
                    {cat.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4C6268] flex-1">
                    {cat.summary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#EAE8E0] flex items-center justify-between gap-4">
                    <a
                      href={cat.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(cat.path);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102D35] hover:text-[#236F68] transition-colors"
                    >
                      Read {cat.title.toLowerCase()} guide
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenCalculator(cat.calculatorTab)}
                      className="text-xs font-medium text-[#236F68] hover:text-[#102D35] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      Open calculator
                    </button>
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* UNOBTRUSIVE RESERVED ADSENSE SLOT */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <AdSenseSlot label="Homepage reserved display advertising area" />
      </section>

      {/* EDUCATIONAL GUIDES */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#236F68] mb-2">Independent Research</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#102D35]">
              Educational Guides
            </h2>
          </div>
          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/guides');
            }}
            className="text-sm font-semibold text-[#236F68] hover:text-[#102D35] underline underline-offset-4 whitespace-nowrap"
          >
            Browse all {EDUCATIONAL_GUIDES.length} guides
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATIONAL_GUIDES.slice(0, 3).map((guide, idx) => (
            <TiltCard key={guide.id} className="rounded-lg h-full" maxTilt={2.5}>
              <article className="glass-panel hover-lift-3d rounded-lg p-6 flex flex-col h-full">
                <div className="text-xs text-[#667A80] flex items-center gap-2 mb-3">
                  <span>0{idx + 1}. {guide.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{guide.readTime}</span>
                </div>
                <h3 className="font-serif-display text-xl font-semibold leading-snug text-[#102D35]">
                  {guide.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4C6268] flex-1">
                  {guide.summary}
                </p>
                <div className="mt-5 pt-4 border-t border-[#EAE8E0]">
                  <a
                    href={`/guides/${guide.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/guides/${guide.id}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#236F68] hover:text-[#102D35]"
                  >
                    Read article
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* COUNTRY INFORMATION */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[#DFDCD0] bg-white p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#EAE8E0]">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#236F68] mb-2">Global Context</p>
              <h2 className="font-serif-display text-3xl font-semibold text-[#102D35]">
                Borrowing Standards by Country
              </h2>
              <p className="mt-2 text-sm text-[#4C6268] max-w-2xl">
                Disclosure rules, comparison metrics, and mortgage conventions differ sharply across jurisdictions. Always confirm current rules with national regulators before signing any contract.
              </p>
            </div>
            <a
              href="/country-guides"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/country-guides');
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CFCBC0] bg-[#FAF9F5] px-4 py-2 text-sm font-semibold text-[#102D35] hover:bg-[#ECEAE0] transition-colors whitespace-nowrap shrink-0"
            >
              View country guides
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5">
            {COUNTRY_GUIDES.slice(0, 4).map((country) => (
              <div key={country.code} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif-display text-lg font-semibold text-[#102D35]">
                    {country.name}
                  </h3>
                  <span className="font-mono text-xs text-[#667A80]">{country.currencyCode}</span>
                </div>
                <p className="text-xs font-medium text-[#236F68]">{country.disclosureMetric}</p>
                <p className="text-xs text-[#4C6268] leading-relaxed">{country.regulator}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <DisclaimerBanner onNavigate={onNavigate} />
      </section>
    </div>
  );
}
