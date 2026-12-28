export const EDUCATIONAL_GUIDES = [
  {
    id: 'amortization-explained',
    title: 'How Standard Loan Amortization Works (With Formulas)',
    category: 'Fundamentals',
    readTime: '8 min read',
    published: 'Updated Dec 2026',
    summary:
      'A clear walkthrough of how fixed monthly payments split between interest and principal over time—and why early years carry most of the interest cost.',
    takeaways: [
      'Standard fixed-rate loans keep the combined principal-and-interest payment constant while shifting the mix every month.',
      'Each month’s interest equals the remaining principal multiplied by the periodic monthly rate (annual rate divided by 12).',
      'Extra principal payments bypass future compounding interest and shorten total payoff duration.',
    ],
    paragraphs: [
      'Amortization simply means paying off a debt over time through scheduled installments. Under the classic fixed-rate formula used by banks worldwide, your monthly payment remains identical from month one until the final payment—assuming no extra payments, rate resets, or late fees occur.',
      'At the start of the term, your remaining balance is at its peak, so the interest share of your first payment is also at its peak. For example, on a 200,000 loan at 6.0% annual interest over 30 years, the scheduled monthly payment is 1,199.10. In month one, 1,000.00 covers interest (200,000 × 0.005) and only 199.10 reduces principal.',
      'By month two, the balance has dropped to 199,800.90, so interest dips slightly to 999.00 while principal repayment nudges up to 200.10. That gradual shift compounds in your favor throughout the second half of the schedule.',
      'Mathematically, the standard payment formula is M = P × [r(1 + r)^n] ÷ [(1 + r)^n − 1], where P is principal, r is the monthly interest rate as a decimal, and n is the total number of monthly payments. When r equals zero, M simplifies cleanly to P ÷ n.',
      'The same example also shows why the loan term matters. A payment of about 1,199.10 over 360 months means total scheduled payments of about 431,676.38. Subtracting the original 200,000 principal leaves approximately 231,676.38 in interest over the full term. These figures exclude taxes, insurance, lender fees, and any optional charges, so they are not the complete cost of owning a property or taking out a loan.',
      'An amortization schedule lists this calculation for every payment period. Useful columns include the opening balance, scheduled payment, interest charged, principal repaid, and closing balance. To check a row, multiply the opening balance by the periodic rate to estimate that period’s interest; subtract that interest from the payment to find the principal portion. The closing balance should equal the opening balance minus principal repaid, subject to rounding.',
      'A longer term usually lowers the required monthly payment because repayment is spread over more months, but it generally increases total interest when the rate and principal are unchanged. A shorter term usually does the opposite: higher required payments but less time for interest to accrue. Compare both the monthly commitment and total repayment before choosing a term.',
      'This formula assumes a fixed rate, equal monthly payments, monthly interest periods, and no extra charges or missed payments. Real loan contracts may use daily interest, different payment frequencies, variable rates, fees, or rounding rules. Use the lender’s repayment schedule and contract as the authoritative figures, and treat an online calculator as an estimate.'
    ],
    relatedCalculator: 'repayment',
    sources: [{ label: 'CFPB: How mortgage payments reduce principal', url: 'https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/' }, { label: 'CFPB: How monthly mortgage payments are calculated', url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-mortgage-lenders-calculate-monthly-payments-en-1965/' }],
  },
  {
    id: 'interest-rate-vs-apr',
    title: 'Interest Rate vs. APR vs. Comparison Rate',
    category: 'Pricing & Fees',
    readTime: '5 min read',
    published: 'Updated Dec 2026',
    summary:
      'Why two loans advertising the same headline interest rate can have meaningfully different total costs once upfront fees are included.',
    takeaways: [
      'The nominal interest rate measures only the cost of borrowing principal before fees.',
      'APR (and Australia’s comparison rate) rolls specified upfront fees into an annualized effective percentage.',
      'APR assumes you hold the loan to its full term; if you refinance early, high upfront fees cost more per year.',
    ],
    paragraphs: [
      'Comparing loan offers using only the headline interest rate is one of the most common borrowing mistakes. A lender charging a slightly lower interest rate alongside a large origination, arrangement, or closing fee can ultimately cost more than an offer with a slightly higher rate and zero upfront fees.',
      'Jurisdictions address this through standardized disclosure metrics. In the United States, lenders disclose the Annual Percentage Rate (APR). In the United Kingdom and European Union, consumers see APRC or Representative APR. Australia mandates a Comparison Rate calculated on a standardized loan size and term.',
      'Even standardized metrics carry assumptions. Most assume you retain the loan for its full scheduled maturity. If you plan to repay or refinance in 3 years, compare total cash outlay over 3 years—including upfront fees—and calculate the fee breakeven month inside our Compare Two Loan Offers calculator.',
    ],
    relatedCalculator: 'compare',
    sources: [{ label: 'CFPB: APR and mortgage key terms', url: 'https://www.consumerfinance.gov/consumer-tools/mortgages/answers/key-terms/' }, { label: 'MoneyHelper: Understanding borrowing costs and APR', url: 'https://www.moneyhelper.org.uk/en/everyday-money/credit/managing-credit-well' }],
  },
  {
    id: 'equal-terms-comparison',
    title: 'Why You Must Compare Offers on Equal Principal and Terms',
    category: 'Comparison Method',
    readTime: '4 min read',
    published: 'Updated Dec 2026',
    summary:
      'Stretching a loan term artificially shrinks monthly payments while concealing thousands in extra cumulative interest.',
    takeaways: [
      'Always hold principal and term constant when ranking two competing loan quotes.',
      'A lower monthly payment does not mean a cheaper loan if the repayment period is longer.',
      'Review monthly payment, total interest, upfront fees, and total repayment side by side.',
    ],
    paragraphs: [
      'Suppose two lenders quote the same principal over the same repayment term, but one offers a lower interest rate with a larger upfront fee. Comparing only the monthly payment may make the lower-rate offer look cheaper, while ignoring the fee can reverse the result. Keep the amount borrowed, term, payment frequency, and fee treatment consistent before comparing total cost.',
      'An equal-term comparison isolates the effect of pricing rather than confusing it with a longer repayment period. If the offers have different terms, compare them separately and make the difference explicit; do not treat the smaller monthly payment as proof of a lower overall cost.',
      'Once you identify the most cost-effective pricing structure, you can separately test different term lengths in the Monthly Payment or Repayment calculators to find a monthly commitment that fits safely inside your household cash flow.',
    ],
    relatedCalculator: 'compare',
    sources: [{ label: 'CFPB: Review and compare Loan Estimates', url: 'https://www.consumerfinance.gov/owning-a-home/compare/review-loan-estimates/' }, { label: 'MoneyHelper: Understanding borrowing costs and APR', url: 'https://www.moneyhelper.org.uk/en/everyday-money/credit/managing-credit-well' }],
  },
  {
    id: 'hidden-fees-checklist',
    title: 'Common Upfront and Ongoing Loan Fees Explained',
    category: 'Pricing & Fees',
    readTime: '5 min read',
    published: 'Updated Dec 2026',
    summary:
      'A practical breakdown of origination fees, discount points, valuation charges, early repayment fees, and recurring escrow costs.',
    takeaways: [
      'Distinguish between one-time upfront fees, contingent penalties, and ongoing recurring charges.',
      'Ask whether an origination fee is paid out of pocket or deducted from loan proceeds.',
      'Property loans often require third-party legal, valuation, and insurance costs outside the loan quote.',
    ],
    paragraphs: [
      'Loan costs extend well beyond periodic interest. Before comparing quotes, categorize every listed charge into one of three buckets: upfront mandatory fees, ongoing recurring charges, and contingent penalties triggered by specific events.',
      'Upfront fees include origination fees, mortgage arrangement fees, appraisal or valuation costs, title insurance, legal disbursements, and optional discount points paid to lower the interest rate. Recurring costs include annual facility fees, monthly account maintenance, property taxes, HOA dues, and mortgage insurance.',
      'Contingent penalties apply only under specific actions—such as late payment charges, returned-payment fees, or early repayment and break fees on fixed-rate products. Reading the key facts sheet or loan estimate line by line prevents unpleasant surprises after signing.',
    ],
    relatedCalculator: 'mortgage',
    sources: [{ label: 'CFPB: What a Loan Estimate includes', url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-loan-estimate-en-1995/' }, { label: 'CFPB: Review loan costs and penalties', url: 'https://www.consumerfinance.gov/owning-a-home/compare/review-loan-estimates/' }],
  },
  {
    id: 'debt-to-income-guide',
    title: 'Debt-to-Income (DTI) Ratios and Safe Borrowing Limits',
    category: 'Affordability',
    readTime: '5 min read',
    published: 'Updated Dec 2026',
    summary:
      'How lenders measure repayment capacity using gross income—and why a prudent personal budget is often stricter than a maximum approval cap.',
    takeaways: [
      'Debt-to-income equals total recurring monthly debt payments divided by gross monthly income.',
      'A lower ratio leaves breathing room for taxes, utilities, savings, and unexpected expenses.',
      'Always stress-test variable-rate affordability at a higher hypothetical interest rate.',
    ],
    paragraphs: [
      'Lenders routinely use the debt-to-income (DTI) ratio as a first-pass filter for affordability. It compares total monthly debt obligations—housing payments, auto loans, student loans, minimum card repayments, and any proposed new loan—against gross (pre-tax) monthly income.',
      'Debt-to-income limits and lender calculations vary by country, product, and underwriting rules; there is no single percentage that is safe or universally accepted. A lender’s approval threshold is not a personal spending target. Build a household budget using take-home income and essential expenses before deciding what repayment is manageable.',
      'Use an affordability calculator as an estimate, not a lending decision. Test the result against realistic take-home income, irregular expenses, existing commitments, and a possible rise in variable interest rates.',
    ],
    relatedCalculator: 'affordability',
    sources: [{ label: 'CFPB: Ability-to-repay rule overview', url: 'https://www.consumerfinance.gov/consumer-tools/mortgages/answers/key-terms/' }, { label: 'MoneyHelper: Check what you can afford before borrowing', url: 'https://www.moneyhelper.org.uk/en/everyday-money/credit/apply-to-borrow-for-credit-card-or-loan' }],
  },
  {
    id: 'extra-payments-strategy',
    title: 'How Extra Principal Payments Cut Interest and Time',
    category: 'Repayment Strategy',
    readTime: '4 min read',
    published: 'Updated Dec 2026',
    summary:
      'See how redirecting even modest recurring sums toward principal shrinks future compounding interest across multi-year loans.',
    takeaways: [
      'Ensure extra payments are explicitly applied to principal—not treated as paid-ahead future installments.',
      'Extra payments produce larger lifetime savings on higher-rate loans and earlier in the amortization schedule.',
      'Maintain an emergency cash reserve before locking extra money into illiquid loan prepayments.',
    ],
    paragraphs: [
      'Every extra unit of currency applied directly to principal stops accruing interest for every remaining month of the loan. On a long-term mortgage or higher-rate personal loan, steady extra monthly principal contributions can save a substantial share of total interest cost.',
      'Before initiating automatic overpayments, verify two contractual rules with your lender: first, that there is no prepayment or early-settlement penalty; second, that overpayments reduce outstanding principal immediately rather than simply holding funds to advance next month’s due date.',
      'Use the Loan Repayment Calculator on this site to test adding a modest extra monthly sum and review the exact number of months and cumulative interest saved.',
    ],
    relatedCalculator: 'repayment',
    sources: [{ label: 'CFPB: Understand mortgage prepayment and loan terms', url: 'https://www.consumerfinance.gov/owning-a-home/loan-options/' }, { label: 'CFPB: Review loan terms and prepayment information', url: 'https://www.consumerfinance.gov/owning-a-home/compare/review-loan-estimates/' }],
  },
];
