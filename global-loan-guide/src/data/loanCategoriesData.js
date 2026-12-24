export const HERO_IMAGE = '/src/assets/images/hero_financial_architecture_1797919357284.jpg';
export const HERO_3D_SCULPTURE = '/src/assets/images/hero_3d_fintech_sculpture_1797920726744.jpg';
export const IMG_MORTGAGE = '/src/assets/images/guide_mortgage_home_1797919360030.jpg';
export const IMG_BUSINESS = '/src/assets/images/guide_business_capital_1797919359986.jpg';
export const IMG_EDUCATION = '/src/assets/images/guide_education_campus_1797919359296.jpg';
export const IMG_MARKETS = '/src/assets/images/guide_global_markets_1797919358295.jpg';

export const LOAN_CATEGORIES = [
  {
    id: 'personal',
    sources: [{ label: 'US CFPB: Personal loan basics and costs', url: 'https://www.consumerfinance.gov/consumer-tools/personal-loans/' }, { label: 'UK MoneyHelper: Personal loans', url: 'https://www.moneyhelper.org.uk/en/everyday-money/credit/personal-loans' }],
    path: '/personal-loans',
    title: 'Personal Loans',
    kicker: 'Unsecured & Fixed-Term',
    summary:
      'General-purpose installment loans repaid in fixed monthly amounts over 1 to 7 years, typically without property collateral.',
    calculatorTab: 'monthly',
    image: IMG_MARKETS,
    imageAlt: 'Minimalist desk flatlay with brass compass, teal leather journal, and fountain pen representing personal loan planning',
    keyMetrics: [
      { label: 'Typical structure', value: 'Fixed or variable installment' },
      { label: 'Common terms', value: '1 – 7 years (12 – 84 months)' },
      { label: 'Fees to check', value: 'Origination, late, prepayment' },
      { label: 'Collateral', value: 'Usually unsecured' },
    ],
    sections: [
      {
        heading: 'How personal installment loans work',
        body: 'A personal loan provides a single lump sum disbursed at closing and repaid through scheduled monthly installments covering both interest and principal. Because most personal loans are unsecured, lenders typically price them higher than secured mortgages or auto loans to compensate for greater default risk.',
      },
      {
        heading: 'Understanding origination fees and net proceeds',
        body: 'Some lenders charge an origination or arrangement fee calculated as a flat figure or percentage of the loan amount. When this fee is deducted upfront from the disbursed balance, you still repay interest on the full borrowed principal. Always compare effective annual cost—not solely the advertised headline rate.',
      },
      {
        heading: 'When a personal loan may or may not fit',
        body: 'Structured installment loans can simplify multi-balance repayments or fund defined one-time expenses when the monthly payment comfortably fits your budget. They are generally less suitable for ongoing variable cash-flow gaps, where recurring debt accumulation can compound total interest costs.',
      },
    ],
    checklist: [
      'Request the total amount repayable, not just the monthly installment.',
      'Confirm whether the fee is added to the loan balance or deducted from payout.',
      'Check for early repayment or partial prepayment penalties.',
      'Verify whether the interest rate is fixed for the entire term or subject to reset.',
      'Compare two offers using the exact same loan principal and repayment term.',
    ],
    cautions: [
      'Longer terms lower the monthly payment but substantially increase cumulative interest paid.',
      'Optional credit insurance policies bundled into agreements can inflate total cost.',
    ],
  },
  {
    id: 'business',
    sources: [{ label: 'US Small Business Administration: Loans', url: 'https://www.sba.gov/funding-programs/loans' }],
    path: '/business-loans',
    title: 'Business Loans',
    kicker: 'Commercial & Working Capital',
    summary:
      'Financing designed for operating expenses, equipment purchases, expansion, or commercial property, evaluated on cash flow and collateral.',
    calculatorTab: 'repayment',
    image: IMG_BUSINESS,
    imageAlt: 'Quiet sunlit independent studio oak desk beside tall dark steel windows representing business capital planning',
    keyMetrics: [
      { label: 'Typical structure', value: 'Term loan, line of credit, or equipment' },
      { label: 'Common terms', value: '1 – 15 years (longer for property)' },
      { label: 'Fees to check', value: 'Arrangement, commitment, valuation' },
      { label: 'Collateral', value: 'Assets, receivables, or personal guarantee' },
    ],
    sections: [
      {
        heading: 'Matching loan duration to asset life',
        body: 'A core discipline in commercial borrowing is aligning repayment terms with the useful life of what you finance. Short-term inventory or seasonal cash needs generally pair with revolving facilities, whereas machinery, renovations, or owner-occupied premises align with longer amortizing term loans.',
      },
      {
        heading: 'Comparing factor rates, flat rates, and APR',
        body: 'Not all commercial financing quotes express cost as a standard amortizing annual percentage rate. Some short-term products quote a factor rate (for example, multiplying principal by 1.25). Converting any offer into total cash repaid and comparing against an equal-term amortizing loan helps expose true cost differences.',
      },
      {
        heading: 'Covenants, guarantees, and prepayment mechanics',
        body: 'Commercial agreements frequently include personal guarantees from founders, minimum debt-service coverage ratios, or make-whole prepayment clauses. Reviewing legal documentation with a qualified accountant or attorney before signing is essential.',
      },
    ],
    checklist: [
      'Separate working capital needs from long-term capital expenditures.',
      'Model monthly debt service against conservative—not optimistic—revenue.',
      'Ask for all arrangement, legal, valuation, and annual review fees in writing.',
      'Clarify whether a personal guarantee places personal assets at risk.',
      'Check if paying off the balance early triggers yield-maintenance fees.',
    ],
    cautions: [
      'Short repayment frequencies (daily or weekly debits) can strain uneven business cash flow.',
      'Variable-rate business debt exposes operating margins to central bank rate increases.',
    ],
  },
  {
    id: 'mortgage',
    sources: [{ label: 'US CFPB: Owning a home and mortgage resources', url: 'https://www.consumerfinance.gov/owning-a-home/' }, { label: 'UK MoneyHelper: Mortgages', url: 'https://www.moneyhelper.org.uk/en/homes/buying-a-home' }],
    path: '/mortgage-loans',
    title: 'Mortgage Loans',
    kicker: 'Secured Property Financing',
    summary:
      'Long-term loans secured by residential or commercial real estate, where small rate or closing-fee differences accumulate significantly over decades.',
    calculatorTab: 'mortgage',
    image: IMG_MORTGAGE,
    imageAlt: 'Timeless cream limestone modern residence with dark window frames representing residential mortgage financing',
    keyMetrics: [
      { label: 'Typical structure', value: 'Fixed, tracker, or adjustable rate' },
      { label: 'Common terms', value: '15 – 35 years' },
      { label: 'Fees to check', value: 'Closing, appraisal, legal, insurance' },
      { label: 'Security', value: 'First charge / lien on property' },
    ],
    sections: [
      {
        heading: 'Why early mortgage years skew heavily toward interest',
        body: 'Under standard amortization, each monthly payment first covers interest accrued on the outstanding balance, with the remainder reducing principal. On a 30-year mortgage, interest dominates the early years—meaning even modest extra principal payments made early can trim years off the schedule.',
      },
      {
        heading: 'Beyond principal and interest: full housing outlay',
        body: 'Borrowers comparing renting versus owning—or choosing between two property budgets—must account for ongoing non-loan costs: property taxes, home insurance, strata or HOA dues, maintenance reserves, and mortgage insurance when loan-to-value exceeds common thresholds such as 80%.',
      },
      {
        heading: 'Fixed-period resets and international differences',
        body: 'In the United States, 15- and 30-year fixed mortgages are widespread. In the United Kingdom, Canada, Australia, and Singapore, borrowers more commonly encounter 2- to 5-year fixed introductory terms that subsequently reset to a lender variable or benchmark-linked rate.',
      },
    ],
    checklist: [
      'Test your budget at an interest rate 1.5% to 2.0% higher than today’s quote.',
      'Compare total cash required at closing, including taxes, legal, and valuation fees.',
      'Evaluate how long you expect to keep the mortgage before paying high upfront points.',
      'Confirm annual overpayment allowances and break-fee rules during fixed terms.',
      'Keep emergency savings intact after funding your down payment and closing costs.',
    ],
    cautions: [
      'Zero-down or high-LTV mortgages often carry recurring mortgage insurance until equity builds.',
      'Refinancing repeatedly can reset amortization and add closing fees every cycle.',
    ],
  },
  {
    id: 'student',
    sources: [{ label: 'US Federal Student Aid: Understand student loans', url: 'https://studentaid.gov/understand-aid/types/loans' }, { label: 'UK Student Loans Company: Repaying your student loan', url: 'https://www.gov.uk/repaying-your-student-loan' }],
    path: '/student-loans',
    title: 'Student Loans',
    kicker: 'Education & Repayment Rules',
    summary:
      'Government-backed and private loans funding tuition and study expenses, each governed by distinct interest accrual and repayment protections.',
    calculatorTab: 'repayment',
    image: IMG_EDUCATION,
    imageAlt: 'Classic limestone university library courtyard in warm morning light representing education financing',
    keyMetrics: [
      { label: 'Typical structure', value: 'Public income-linked or private fixed' },
      { label: 'Common terms', value: '10 – 30 years (varies by country)' },
      { label: 'Fees to check', value: 'Disbursement fees, capitalization' },
      { label: 'Key distinction', value: 'Subsidized vs. unsubsidized interest' },
    ],
    sections: [
      {
        heading: 'Public systems versus private education loans',
        body: 'National student loan programs—such as US federal Direct Loans, UK Plan-based repayments, Australia’s HELP system, or Canada’s provincial/federal loans—often tie repayment thresholds to post-graduation income and carry statutory protections. Private loans generally operate like standard amortizing debt with credit underwriting.',
      },
      {
        heading: 'How interest capitalization works',
        body: 'When a loan accrues interest during study or a grace period and that unpaid interest is added directly to the principal balance upon entering repayment, interest subsequently charges on top of prior interest. Paying accruing interest early, when feasible, slows balance growth.',
      },
      {
        heading: 'Evaluating total projected balance against career income',
        body: 'Before committing to multi-year borrowing, model the cumulative principal across every year of study—including expected interest accrual—rather than evaluating one semester at a time. Compare estimated monthly repayment against conservative entry-level after-tax earnings.',
      },
    ],
    checklist: [
      'Exhaust non-repayable grants, scholarships, and national programs before private loans.',
      'Verify whether interest accrues while enrolled full time.',
      'Note the length of any post-graduation grace period.',
      'Confirm whether refinancing a public loan would forfeit income-based protections.',
      'Calculate projected full-degree debt, not just year-one tuition.',
    ],
    cautions: [
      'Cosigners on private student loans typically share full legal liability for repayment.',
      'Minimum income-based payments that fall below monthly interest can cause balances to grow.',
    ],
  },
];
