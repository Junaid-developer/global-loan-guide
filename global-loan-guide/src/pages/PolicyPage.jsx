import { DisclaimerBanner } from '../components/DisclaimerBanner';

const POLICY_DOCS = {
  editorial: {
    kicker: 'Standards & Methodology',
    title: 'Editorial Policy',
    updated: 'Last reviewed: December 2026',
    intro:
      'Global Loan Guide exists to give English-speaking borrowers accurate, vendor-neutral education about how consumer and commercial loans work.',
    sections: [
      {
        heading: 'Formula integrity and verification',
        body: 'All five calculators rely on standard, publicly documented fixed-rate amortization equations. Calculations are unit-tested against reference benchmarks including zero-interest edge cases, early payoff adjustments, upfront fee effective-rate estimates, and equal-term offer comparisons.',
      },
      {
        heading: 'No invented rates or approval promises',
        body: 'Sample figures pre-loaded in calculators are strictly illustrative defaults meant to demonstrate how the tools operate. Global Loan Guide never publishes fabricated lender quotes, guarantees loan approval, or implies endorsement of any financial institution.',
      },
      {
        heading: 'Jurisdiction verification requirement',
        body: 'Country borrowing summaries reflect general regulatory concepts—such as APR, Representative APR, Comparison Rates, and Effective Interest Rates. Because laws evolve, readers and editors must verify local statutes directly against official central banks and consumer protection authorities before relying on country-specific statements.',
      },
      {
        heading: 'Separation from future monetization',
        body: 'Should display advertising or referral links be introduced in the future, they will never influence calculator formulas, comparison rankings, default values, or editorial conclusions.',
      },
    ],
  },
  privacy: {
    kicker: 'Data Minimization',
    title: 'Privacy Policy',
    updated: 'Last reviewed: December 2026',
    intro:
      'Global Loan Guide is engineered to respect borrower privacy through strict browser-only calculation processing.',
    sections: [
      {
        heading: 'Calculator inputs stay on your device',
        body: 'Every number you enter into the Monthly Loan Payment, Loan Repayment, Compare Two Loan Offers, Mortgage Payment, and Loan Affordability calculators is processed strictly in memory inside your browser. No loan amounts, rates, incomes, or debt figures are transmitted to a server.',
      },
      {
        heading: 'Information we never collect',
        body: 'We do not request, store, or process bank login credentials, account numbers, payment card details, government identity documents, tax identification numbers, or credit bureau scores.',
      },
      {
        heading: 'Analytics and advertising technologies',
        body: 'We use Google Analytics 4 to understand aggregate website usage, including page views, interactions, device and browser information, approximate location, and traffic sources. Google Analytics may use cookies or similar identifiers to measure visits. We do not intentionally send loan amounts, rates, incomes, debt figures, or other calculator inputs to Google Analytics. Google AdSense or other advertising providers may also use cookies or similar technologies to serve, measure, and personalize ads, subject to their own policies and applicable law. Visitors can review Google\'s advertising and privacy controls at https://policies.google.com/technologies/ads and https://myadcenter.google.com/. Where required by law, appropriate consent choices will be presented before relevant advertising technologies are used.',
      },
      {
        heading: 'External links',
        body: 'Our Country Guides link directly to official national financial regulators. Visiting external sites is governed by those agencies’ own privacy policies.',
      },
    ],
  },
  disclaimer: {
    kicker: 'Important Notice',
    title: 'Financial Disclaimer',
    updated: 'Last reviewed: December 2026',
    intro:
      'Please read this disclaimer carefully before using any calculator, chart, or educational guide on Global Loan Guide.',
    sections: [
      {
        heading: 'Educational estimates only',
        body: 'All calculations, amortization tables, breakeven months, and debt-to-income outputs are illustrative mathematical estimates based solely on the assumptions you enter. They are not lender quotes, legally binding offers, underwriting decisions, or guarantees of eligibility or interest rates.',
      },
      {
        heading: 'Not a lender, broker, or licensed advisor',
        body: 'Global Loan Guide does not arrange, originate, underwrite, or service loans. Content on this website does not constitute regulated financial, mortgage, tax, or legal advice. Consult a qualified, licensed professional in your jurisdiction before making borrowing decisions.',
      },
      {
        heading: 'Rounding, compounding, and fee exclusions',
        body: 'Real-world lender contracts may use different compounding periods (such as semi-annual compounding in Canada or daily interest accrual on reducing balances), tiered rates, statutory taxes, stamp duties, or contingent penalties not modeled here.',
      },
      {
        heading: 'Currency formatting notice',
        body: 'Changing the display currency updates symbols and number formatting only. It does not convert amounts using live or historical foreign exchange rates.',
      },
    ],
  },
  affiliate: {
    kicker: 'Monetization Transparency',
    title: 'Affiliate Disclosure',
    updated: 'Last reviewed: December 2026',
    intro:
      'Transparency matters in personal finance. This page explains how Global Loan Guide plans to remain free to use without compromising independence.',
    sections: [
      {
        heading: 'Current status: zero active ads or affiliate links',
        body: 'At the time of this policy review, Global Loan Guide displays no paid advertisements and contains no active affiliate referral links. Outbound links on the Country Guides page point to public financial regulators and consumer-information sources. This statement must be updated if the site begins displaying ads or using compensated links.',
      },
      {
        heading: 'Prepared future advertising placement areas',
        body: 'No advertising placeholders or ad units are currently displayed. If display advertising (such as Google AdSense) is added in the future, it will be integrated only after the relevant account and site requirements are met. We do not claim that any advertising network approval is guaranteed.',
      },
      {
        heading: 'Future referral link standards',
        body: 'If affiliate partnerships are ever added, every compensated link will be plainly labeled adjacent to the link. Our calculators will continue to evaluate offers strictly using identical math regardless of any commercial relationship.',
      },
    ],
  },
};

export function PolicyPage({ docKey, onNavigate }) {
  const doc = POLICY_DOCS[docKey] || POLICY_DOCS.disclaimer;

  return (
    <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="space-y-3 pb-6 border-b border-[#DFDCD0]">
        <p className="text-xs font-semibold tracking-wider text-[#236F68]">{doc.kicker}</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#102D35] leading-tight">
          {doc.title}
        </h1>
        <p className="text-xs text-[#667A80]">{doc.updated}</p>
        <p className="text-base leading-relaxed text-[#4C6268] pt-2">{doc.intro}</p>
      </div>

      <div className="space-y-8">
        {doc.sections.map((section) => (
          <section key={section.heading} className="space-y-2.5">
            <h2 className="font-serif-display text-2xl font-semibold text-[#102D35]">
              {section.heading}
            </h2>
            <p className="text-[15px] leading-[1.8] text-[#3D5258]">{section.body}</p>
          </section>
        ))}
      </div>

      <div className="pt-4 border-t border-[#DFDCD0] flex flex-wrap gap-5 text-xs font-semibold text-[#236F68]">
        {[
          { path: '/editorial-policy', label: 'Editorial Policy' },
          { path: '/privacy-policy', label: 'Privacy Policy' },
          { path: '/disclaimer', label: 'Disclaimer' },
          { path: '/affiliate-disclosure', label: 'Affiliate Disclosure' },
        ].map((item) => (
          <a
            key={item.path}
            href={item.path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.path);
            }}
            className="hover:text-[#102D35] underline underline-offset-4"
          >
            {item.label}
          </a>
        ))}
      </div>

      {docKey !== 'disclaimer' && <DisclaimerBanner compact onNavigate={onNavigate} />}
    </div>
  );
}
