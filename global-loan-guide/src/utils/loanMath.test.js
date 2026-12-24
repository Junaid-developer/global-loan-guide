import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeMonthlyPayment,
  calculateMonthlyLoan,
  calculateLoanRepayment,
  compareTwoLoanOffers,
  calculateMortgage,
  calculateAffordability,
  estimateEffectiveApr,
} from './loanMath.js';

function approxEqual(actual, expected, tolerance = 0.05) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `Expected ${actual} to be within ${tolerance} of ${expected}`
  );
}

test('computeMonthlyPayment matches standard amortization formula', () => {
  // $100,000 at 6% APR for 30 years => $599.55/mo
  approxEqual(computeMonthlyPayment(100000, 6, 360), 599.55, 0.01);
  // $25,000 at 8.5% APR for 5 years => $512.91/mo
  approxEqual(computeMonthlyPayment(25000, 8.5, 60), 512.91, 0.01);
  // 0% APR special case
  approxEqual(computeMonthlyPayment(12000, 0, 24), 500.0, 0.01);
});

test('calculateMonthlyLoan computes total interest, fees, total repayment, and validation errors', () => {
  const ok = calculateMonthlyLoan({ principal: 20000, annualRate: 7.5, termYears: 5, upfrontFees: 500 });
  assert.equal(ok.valid, true);
  approxEqual(ok.result.monthlyPayment, 400.76, 0.02);
  approxEqual(ok.result.totalRepayment, ok.result.principal + ok.result.totalInterest + 500, 0.02);
  assert.ok(ok.result.effectiveApr > 7.5, 'Effective APR must exceed nominal rate when upfront fees apply');

  const bad = calculateMonthlyLoan({ principal: -500, annualRate: 120, termYears: 0, upfrontFees: -10 });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.principal);
  assert.ok(bad.errors.annualRate);
  assert.ok(bad.errors.termYears);
  assert.ok(bad.errors.upfrontFees);
});

test('calculateLoanRepayment reduces months and interest with extra payments', () => {
  const res = calculateLoanRepayment({
    principal: 30000,
    annualRate: 6.5,
    termYears: 5,
    upfrontFees: 250,
    extraMonthly: 150,
  });
  assert.equal(res.valid, true);
  assert.ok(res.result.actualMonths < res.result.totalMonths);
  assert.ok(res.result.monthsSaved > 0);
  assert.ok(res.result.interestSaved > 0);
  assert.ok(res.result.scheduleWithExtra.at(-1).closingBalance < 0.01);
});

test('compareTwoLoanOffers enforces equal principal and terms and finds breakeven month', () => {
  const mismatched = compareTwoLoanOffers({
    principal: 25000,
    termYears: 5,
    offerA: { annualRate: 7.0, upfrontFees: 100, principal: 25000, termYears: 5 },
    offerB: { annualRate: 6.2, upfrontFees: 900, principal: 30000, termYears: 5 },
  });
  assert.equal(mismatched.valid, false);
  assert.ok(mismatched.errors.equalTerms);

  const valid = compareTwoLoanOffers({
    principal: 200000,
    termYears: 30,
    offerA: { label: 'Offer A', annualRate: 6.75, upfrontFees: 1000 },
    offerB: { label: 'Offer B', annualRate: 6.25, upfrontFees: 4500 },
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.result.lowerTotalCost, 'B');
  assert.ok(valid.result.totalCostSavings > 10000);
  assert.ok(valid.result.breakevenMonths > 0 && valid.result.breakevenMonths < 360);
});

test('calculateMortgage calculates LTV, monthly P&I, escrow items, and closing cash', () => {
  const res = calculateMortgage({
    homePrice: 400000,
    downPayment: 80000,
    annualRate: 6.5,
    termYears: 30,
    upfrontFees: 6500,
    annualPropertyTax: 4800,
    annualHomeInsurance: 1800,
    monthlyHoa: 150,
    monthlyPmi: 0,
  });
  assert.equal(res.valid, true);
  approxEqual(res.result.loanAmount, 320000, 0.01);
  approxEqual(res.result.ltvPercent, 80, 0.01);
  approxEqual(res.result.monthlyPrincipalAndInterest, 2022.62, 0.05);
  approxEqual(res.result.totalMonthlyHousing, 2022.62 + 400 + 150 + 150, 0.05);
  approxEqual(res.result.cashDueAtClosing, 86500, 0.01);
  assert.equal(res.result.highLtvNote, false);
});

test('calculateAffordability respects DTI limit and rejects over-leveraged debt', () => {
  const res = calculateAffordability({
    grossMonthlyIncome: 8000,
    existingMonthlyDebts: 600,
    targetDtiPercent: 36,
    annualRate: 6.5,
    termYears: 30,
    upfrontFees: 3000,
    downPayment: 40000,
  });
  assert.equal(res.valid, true);
  approxEqual(res.result.monthlyPayment, 2280, 0.01);
  approxEqual(res.result.projectedDtiPercent, 36, 0.01);
  approxEqual(res.result.maxLoanAmount, 360725, 10);

  const tooHighDebt = calculateAffordability({
    grossMonthlyIncome: 4000,
    existingMonthlyDebts: 1800,
    targetDtiPercent: 36,
    annualRate: 8,
    termYears: 5,
  });
  assert.equal(tooHighDebt.valid, false);
  assert.ok(tooHighDebt.errors.existingMonthlyDebts);
});

test('estimateEffectiveApr converges cleanly when fees are zero or positive', () => {
  const m = computeMonthlyPayment(50000, 8, 60);
  approxEqual(estimateEffectiveApr(50000, 0, m, 60), 8.0, 0.02);
  const aprWithFees = estimateEffectiveApr(50000, 1500, m, 60);
  assert.ok(aprWithFees > 9.0 && aprWithFees < 10.5);
});


test('parseStrictNumber handles decimal commas and grouped thousands safely', async () => {
  const { parseStrictNumber } = await import('./loanMath.js');
  assert.equal(parseStrictNumber('7,5'), 7.5);
  assert.equal(parseStrictNumber('12,75'), 12.75);
  assert.equal(parseStrictNumber('1,234'), 1234);
  assert.equal(parseStrictNumber('1,234.56'), 1234.56);
  assert.equal(parseStrictNumber('1.234,56'), 1234.56);
  assert.ok(Number.isNaN(parseStrictNumber('1,2,3')));
});

test('quarter-year loan terms produce three monthly instalments, not zero', () => {
  const result = calculateMonthlyLoan({ principal: '1200', annualRate: '0', termYears: '0.25' });
  assert.equal(result.valid, true);
  assert.equal(result.result.totalMonths, 3);
  assert.equal(result.result.schedule.length, 3);
});

test('rejects terms shorter than a supported quarter year', () => {
  const result = calculateMonthlyLoan({ principal: '1200', annualRate: '5', termYears: '0.1' });
  assert.equal(result.valid, false);
  assert.ok(result.errors.termYears);
});
