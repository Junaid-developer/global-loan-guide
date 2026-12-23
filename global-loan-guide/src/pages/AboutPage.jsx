import { ArrowRight } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export function AboutPage({ onNavigate }) {
  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <div className="space-y-4">
        <p className="text-xs font-semibold tracking-wider text-[#236F68]">Our Mission</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#102D35] leading-tight">
          Independent Clarity for Global Borrowers
        </h1>
        <p className="text-lg leading-relaxed text-[#4C6268] max-w-2xl">
          Global Loan Guide is an independent financial education website built to demystify standard loan mathematics, upfront fee structures, and consumer credit disclosures across English-speaking markets.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-surface rounded-lg p-6 space-y-2">
          <h2 className="font-serif-display text-xl font-semibold text-[#102D35]">Not a lender</h2>
          <p className="text-sm text-[#4C6268] leading-relaxed">
            We do not issue loans, broker credit agreements, sell personal leads to lenders, or promise credit approvals.
          </p>
        </div>
        <div className="card-surface rounded-lg p-6 space-y-2">
          <h2 className="font-serif-display text-xl font-semibold text-[#102D35]">Browser-first privacy</h2>
          <p className="text-sm text-[#4C6268] leading-relaxed">
            Every calculation executes directly inside your browser. We never request bank credentials, card numbers, identity documents, or credit scores.
          </p>
        </div>
        <div className="card-surface rounded-lg p-6 space-y-2">
          <h2 className="font-serif-display text-xl font-semibold text-[#102D35]">Equal-term rigor</h2>
          <p className="text-sm text-[#4C6268] leading-relaxed">
            Our comparison methodology locks principal and repayment length so upfront fees and true interest costs cannot be masked by longer terms.
          </p>
        </div>
      </div>

      <section className="card-surface rounded-xl p-6 sm:p-9 space-y-5">
        <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#102D35]">
          Why we built Global Loan Guide
        </h2>
        <p className="text-[15px] leading-[1.8] text-[#3D5258]">
          Loan advertisements routinely emphasize a single manageable monthly figure while burying total cumulative interest, origination fees, and prepayment restrictions in footnotes. Borrowers comparing offers across countries face an added challenge: terminology differs from APR and Loan Estimates in the United States to Representative APR in the United Kingdom, Comparison Rates in Australia, and Effective Interest Rates in Singapore.
        </p>
        <p className="text-[15px] leading-[1.8] text-[#3D5258]">
          This platform pairs transparent, standard-formula calculators with structured educational primers so visitors can verify the numbers themselves before committing to any agreement.
        </p>

        <div className="pt-4 border-t border-[#EAE8E0] flex flex-wrap gap-4">
          <a
            href="/editorial-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/editorial-policy');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#236F68] hover:text-[#102D35]"
          >
            Read our Editorial Policy
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="/affiliate-disclosure"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/affiliate-disclosure');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#236F68] hover:text-[#102D35]"
          >
            Read our Affiliate Disclosure
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <DisclaimerBanner onNavigate={onNavigate} />
    </div>
  );
}
