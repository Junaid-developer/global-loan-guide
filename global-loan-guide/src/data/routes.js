import { EDUCATIONAL_GUIDES } from './guidesData';

/**
 * Canonical route registry and SEO metadata for Global Loan Guide pages.
 */
export const ROUTES = {
  home: {
    path: '/',
    label: 'Home',
    title: 'Global Loan Guide – Smart Loan Calculators & Financial Education',
    description:
      'Compare hypothetical loan offers, calculate monthly payments, review amortization schedules, and explore neutral borrowing guides for English-speaking markets worldwide.',
  },
  compare: {
    path: '/compare-loans',
    label: 'Compare Loans',
    title: 'Compare Two Loan Offers Calculator',
    description:
      'Compare two hypothetical loan offers side by side with equal principal and equal loan terms. Measure monthly payments, total interest, upfront fees, and total repayment.',
  },
  calculators: {
    path: '/calculators',
    label: 'Calculators',
    title: 'Loan & Mortgage Calculators Suite',
    description:
      'Five accurate browser-based financial calculators: Monthly Payment, Loan Repayment, Compare Two Offers, Mortgage Payment, and Loan Affordability. No data leaves your device.',
  },
  personal: {
    path: '/personal-loans',
    label: 'Personal Loans',
    title: 'Personal Loans Guide – Terms, Fees & Cost Structure',
    description:
      'Understand fixed vs. variable personal loans, origination fees, prepayment terms, and how to evaluate total borrowing cost before approaching any lender.',
  },
  business: {
    path: '/business-loans',
    label: 'Business Loans',
    title: 'Business Loans Guide – Term Financing & Working Capital',
    description:
      'Learn how term loans, equipment financing, lines of credit, and SBA-style backed facilities work, including collateral, covenants, and fee comparisons.',
  },
  mortgage: {
    path: '/mortgage-loans',
    label: 'Mortgage Loans',
    title: 'Mortgage Loans Guide – Amortization, LTV & Closing Costs',
    description:
      'Explore fixed-rate and adjustable mortgages, down payment ratios, escrow costs, closing fees, and long-term interest amortization fundamentals.',
  },
  student: {
    path: '/student-loans',
    label: 'Student Loans',
    title: 'Student Loans Guide – Repayment Plans & Interest Capitalization',
    description:
      'Understand government-backed versus private education financing, grace periods, interest accrual during study, and income-driven repayment frameworks.',
  },
  guides: {
    path: '/guides',
    label: 'Guides',
    title: 'Educational Borrowing Guides & Glossary',
    description:
      'Independent long-form articles covering amortization math, APR versus nominal rates, loan origination fees, early payoff strategies, and borrower checklists.',
  },
  countries: {
    path: '/country-guides',
    label: 'Country Guides',
    title: 'Country Borrowing Guides – Global Regulatory Overviews',
    description:
      'High-level overview of consumer lending disclosures, currencies, and primary financial regulators across the US, UK, Canada, Australia, New Zealand, Singapore, and Ireland.',
  },
  about: {
    path: '/about-us',
    label: 'About Us',
    title: 'About Us – Independent Mission & Standards',
    description:
      'Global Loan Guide is an independent educational resource built to help borrowers understand loan mathematics without lender bias or hidden lead collection.',
  },
  editorial: {
    path: '/editorial-policy',
    label: 'Editorial Policy',
    title: 'Editorial Policy – Research & Verification Standards',
    description:
      'Read how Global Loan Guide produces educational guides, verifies standard amortization math, labels estimates clearly, and maintains editorial independence.',
  },
  privacy: {
    path: '/privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy – Browser-Only Calculator Processing',
    description:
      'All financial calculator inputs stay strictly inside your browser. Global Loan Guide does not collect bank credentials, card numbers, identity documents, or credit scores.',
  },
  disclaimer: {
    path: '/disclaimer',
    label: 'Disclaimer',
    title: 'Financial Disclaimer – Educational Estimates Only',
    description:
      'Calculations and guides on Global Loan Guide are illustrative educational estimates, not lender quotes, credit approvals, or regulated financial advice.',
  },
  affiliate: {
    path: '/affiliate-disclosure',
    label: 'Affiliate Disclosure',
    title: 'Affiliate Disclosure – Transparent Monetization Standards',
    description:
      'Learn how Global Loan Guide approaches future display advertising and potential referral relationships without compromising calculator neutrality.',
  },
};

export const ROUTE_LIST = Object.values(ROUTES);

export function findRouteByPath(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const exactRoute = ROUTE_LIST.find((r) => r.path === clean);
  if (exactRoute) return exactRoute;
  const guidePrefix = '/guides/';
  if (clean.startsWith(guidePrefix)) {
    const guide = EDUCATIONAL_GUIDES.find((item) => item.id === clean.slice(guidePrefix.length));
    if (guide) {
      return {
        path: clean,
        label: guide.title,
        title: guide.title,
        description: guide.summary,
      };
    }
  }
  return ROUTES.home;
}
