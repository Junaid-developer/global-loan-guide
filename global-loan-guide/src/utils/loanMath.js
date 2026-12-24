/**
 * Pure financial amortization and loan calculation engine.
 * Zero external dependencies — deterministic and safe for browser and Node.
 */

export function parseStrictNumber(raw) {
  if (raw === null || raw === undefined) return NaN;
  let str = String(raw).trim().replace(/[\\s\\u00a0]/g, '');
  if (!str) return NaN;

  const hasComma = str.includes(',');
  const hasDot = str.includes('.');
  if (hasComma && hasDot) {
    // The last separator is treated as the decimal separator.
    const decimalSeparator = str.lastIndexOf(',') > str.lastIndexOf('.') ? ',' : '.';
    const groupingSeparator = decimalSeparator === ',' ? '.' : ',';
    str = str.split(groupingSeparator).join('');
    if (decimalSeparator === ',') str = str.replace(',', '.');
  } else if (hasComma) {
    const groups = str.split(',');
    const isThousandsGrouping = groups.length > 1 && groups.slice(1).every((part) => /^\\d{3}$/.test(part));
    if (isThousandsGrouping) {
      str = groups.join('');
    } else if (groups.length === 2 && /^\\d{1,2}$/.test(groups[1])) {
      str = groups[0] + '.' + groups[1];
    } else {
      return NaN;
    }
  }

  const num = Number(str);
  return Number.isFinite(num) ? num : NaN;
}

/**
 * Standard fixed-rate monthly payment formula:
 * M = P * [ r(1+r)^n ] / [ (1+r)^n - 1 ]
 * When annualRatePercent === 0, M = P / n.
 */
export function computeMonthlyPayment(principal, annualRatePercent, totalMonths) {
  if (!Number.isFinite(principal) || principal <= 0) return NaN;
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0) return NaN;
  if (!Number.isFinite(totalMonths) || totalMonths <= 0) return NaN;

  const monthlyRate = annualRatePercent / 100 / 12;
  if (monthlyRate === 0) {
    return principal / totalMonths;
  }
  const factor = Math.pow(1 + monthlyRate, totalMonths);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

/**
 * Estimates effective annualized percentage rate (APR) accounting for upfront fees
 * deducted from net loan proceeds using bisection search.
 * Solves sum_{k=1..n} payment / (1 + r)^k = principal - upfrontFees.
 */
export function estimateEffectiveApr(principal, upfrontFees, monthlyPayment, totalMonths) {
  const netProceeds = principal - upfrontFees;
  if (
    !Number.isFinite(netProceeds) ||
    netProceeds <= 0 ||
    !Number.isFinite(monthlyPayment) ||
    monthlyPayment <= 0 ||
    !Number.isFinite(totalMonths) ||
    totalMonths <= 0
  ) {
    return NaN;
  }

  // If total paid is less than or equal to net proceeds, effective APR is 0
  if (monthlyPayment * totalMonths <= netProceeds + 1e-6) {
    return 0;
  }

  const pv = (monthlyRate) => {
    if (monthlyRate === 0) return monthlyPayment * totalMonths;
    const factor = Math.pow(1 + monthlyRate, -totalMonths);
    return (monthlyPayment * (1 - factor)) / monthlyRate;
  };

  let low = 0;
  let high = 1; // 100% per month upper bound fallback
  while (pv(high) > netProceeds && high < 10) {
    high *= 2;
  }

  for (let i = 0; i < 80; i += 1) {
    const mid = (low + high) / 2;
    if (pv(mid) > netProceeds) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return ((low + high) / 2) * 12 * 100;
}

/**
 * Generates a full month-by-month amortization schedule and annual roll-ups.
 * Supports optional extra monthly principal payment.
 */
export function buildAmortizationSchedule(principal, annualRatePercent, totalMonths, extraMonthly = 0) {
  const scheduledPayment = computeMonthlyPayment(principal, annualRatePercent, totalMonths);
  if (!Number.isFinite(scheduledPayment)) {
    return { schedule: [], yearly: [], totalInterest: NaN, totalPrincipalPaid: NaN, monthsPaid: 0 };
  }

  const monthlyRate = annualRatePercent / 100 / 12;
  const safeExtra = Number.isFinite(extraMonthly) && extraMonthly > 0 ? extraMonthly : 0;

  let balance = principal;
  let cumulativeInterest = 0;
  let cumulativePrincipal = 0;
  const schedule = [];
  const yearlyMap = new Map();

  const maxIterations = Math.ceil(totalMonths) + 1;
  for (let month = 1; month <= maxIterations && balance > 0.005; month += 1) {
    const openingBalance = balance;
    const interest = monthlyRate === 0 ? 0 : openingBalance * monthlyRate;
    const targetPrincipal = scheduledPayment - interest + safeExtra;

    let principalPaid = Math.min(openingBalance, Math.max(0, targetPrincipal));
    if (month === Math.ceil(totalMonths) && safeExtra === 0) {
      principalPaid = openingBalance;
    }
    const payment = principalPaid + interest;
    balance = Math.max(0, openingBalance - principalPaid);
    cumulativeInterest += interest;
    cumulativePrincipal += principalPaid;

    const year = Math.ceil(month / 12);
    schedule.push({
      month,
      year,
      openingBalance,
      payment,
      principal: principalPaid,
      interest,
      extraApplied: Math.min(safeExtra, Math.max(0, principalPaid - (scheduledPayment - interest))),
      closingBalance: balance,
      cumulativeInterest,
      cumulativePrincipal,
    });

    if (!yearlyMap.has(year)) {
      yearlyMap.set(year, {
        year,
        payment: 0,
        principal: 0,
        interest: 0,
        closingBalance: balance,
      });
    }
    const yr = yearlyMap.get(year);
    yr.payment += payment;
    yr.principal += principalPaid;
    yr.interest += interest;
    yr.closingBalance = balance;
  }

  return {
    schedule,
    yearly: Array.from(yearlyMap.values()),
    totalInterest: cumulativeInterest,
    totalPrincipalPaid: cumulativePrincipal,
    monthsPaid: schedule.length,
    scheduledPayment,
  };
}

/**
 * 1. Monthly Loan Payment Calculator
 */
export function calculateMonthlyLoan({ principal, annualRate, termYears, upfrontFees = 0 }) {
  const errors = {};
  const p = parseStrictNumber(principal);
  const r = parseStrictNumber(annualRate);
  const y = parseStrictNumber(termYears);
  const f = upfrontFees === '' || upfrontFees === null || upfrontFees === undefined ? 0 : parseStrictNumber(upfrontFees);

  if (!Number.isFinite(p) || p <= 0) {
    errors.principal = 'Enter a loan amount greater than 0.';
  } else if (p > 100000000) {
    errors.principal = 'Enter a loan amount up to 100,000,000.';
  }

  if (!Number.isFinite(r) || r < 0 || r > 100) {
    errors.annualRate = 'Enter an annual interest rate between 0% and 100%.';
  }

  if (!Number.isFinite(y) || y <= 0 || y > 50) {
    errors.termYears = 'Enter a loan term between 0.25 and 50 years.';
  } else if (Math.abs(y * 12 - Math.round(y * 12)) > 0.01) {
    errors.termYears = 'Use whole years or quarter-year steps (e.g., 3, 5, or 2.5 years).';
  }

  if (!Number.isFinite(f) || f < 0) {
    errors.upfrontFees = 'Upfront fees must be 0 or greater.';
  } else if (Number.isFinite(p) && f >= p) {
    errors.upfrontFees = 'Upfront fees must be smaller than the loan amount.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors, result: null };
  }

  const totalMonths = Math.round(y * 12);
  const monthlyPayment = computeMonthlyPayment(p, r, totalMonths);
  const amort = buildAmortizationSchedule(p, r, totalMonths, 0);
  const totalPayments = amort.totalPrincipalPaid + amort.totalInterest;
  const totalRepayment = totalPayments + f;
  const effectiveApr = estimateEffectiveApr(p, f, monthlyPayment, totalMonths);

  return {
    valid: true,
    errors: {},
    result: {
      principal: p,
      annualRate: r,
      termYears: y,
      totalMonths,
      upfrontFees: f,
      monthlyPayment,
      totalInterest: amort.totalInterest,
      totalPayments,
      totalRepayment,
      effectiveApr,
      firstMonthInterest: amort.schedule[0]?.interest ?? 0,
      firstMonthPrincipal: amort.schedule[0]?.principal ?? 0,
      yearly: amort.yearly,
      schedule: amort.schedule,
    },
  };
}

/**
 * 2. Loan Repayment Calculator (with optional extra monthly payment)
 */
export function calculateLoanRepayment({ principal, annualRate, termYears, upfrontFees = 0, extraMonthly = 0 }) {
  const base = calculateMonthlyLoan({ principal, annualRate, termYears, upfrontFees });
  const extra = extraMonthly === '' || extraMonthly === null || extraMonthly === undefined ? 0 : parseStrictNumber(extraMonthly);

  const errors = { ...base.errors };
  if (!Number.isFinite(extra) || extra < 0) {
    errors.extraMonthly = 'Extra monthly payment must be 0 or greater.';
  } else if (Number.isFinite(parseStrictNumber(principal)) && extra > parseStrictNumber(principal)) {
    errors.extraMonthly = 'Extra payment exceeds the loan principal.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors, result: null };
  }

  const b = base.result;
  if (extra === 0) {
    return {
      valid: true,
      errors: {},
      result: {
        ...b,
        extraMonthly: 0,
        actualMonths: b.totalMonths,
        monthsSaved: 0,
        interestSaved: 0,
        effectiveMonthlyPayment: b.monthlyPayment,
        totalInterestWithExtra: b.totalInterest,
        totalRepaymentWithExtra: b.totalRepayment,
        scheduleWithExtra: b.schedule,
        yearlyWithExtra: b.yearly,
      },
    };
  }

  const accelerated = buildAmortizationSchedule(b.principal, b.annualRate, b.totalMonths, extra);
  const totalInterestWithExtra = accelerated.totalInterest;
  const interestSaved = Math.max(0, b.totalInterest - totalInterestWithExtra);
  const monthsSaved = Math.max(0, b.totalMonths - accelerated.monthsPaid);
  const totalRepaymentWithExtra = b.principal + totalInterestWithExtra + b.upfrontFees;

  return {
    valid: true,
    errors: {},
    result: {
      ...b,
      extraMonthly: extra,
      actualMonths: accelerated.monthsPaid,
      monthsSaved,
      interestSaved,
      effectiveMonthlyPayment: b.monthlyPayment + extra,
      totalInterestWithExtra,
      totalRepaymentWithExtra,
      scheduleWithExtra: accelerated.schedule,
      yearlyWithExtra: accelerated.yearly,
    },
  };
}

/**
 * 3. Compare Two Loan Offers Calculator
 * Enforces identical principal and identical term across Offer A and Offer B.
 */
export function compareTwoLoanOffers({
  principal,
  termYears,
  offerA = {},
  offerB = {},
}) {
  const errors = {};
  const p = parseStrictNumber(principal);
  const y = parseStrictNumber(termYears);

  if (!Number.isFinite(p) || p <= 0) {
    errors.principal = 'Enter a shared loan amount greater than 0.';
  } else if (p > 100000000) {
    errors.principal = 'Enter a shared loan amount up to 100,000,000.';
  }

  if (!Number.isFinite(y) || y <= 0 || y > 50) {
    errors.termYears = 'Enter a shared loan term between 0.25 and 50 years.';
  } else if (Math.abs(y * 12 - Math.round(y * 12)) > 0.01) {
    errors.termYears = 'Use whole years or quarter-year steps (e.g., 3, 5, or 7.5 years).';
  }

  // Enforce equal principal/term check if caller passes mismatched overrides
  if (offerA.principal !== undefined && offerB.principal !== undefined) {
    const pA = parseStrictNumber(offerA.principal);
    const pB = parseStrictNumber(offerB.principal);
    if (Number.isFinite(pA) && Number.isFinite(pB) && Math.abs(pA - pB) > 0.001) {
      errors.equalTerms = 'Both offers must use the exact same loan principal for a fair comparison.';
    }
  }
  if (offerA.termYears !== undefined && offerB.termYears !== undefined) {
    const yA = parseStrictNumber(offerA.termYears);
    const yB = parseStrictNumber(offerB.termYears);
    if (Number.isFinite(yA) && Number.isFinite(yB) && Math.abs(yA - yB) > 0.001) {
      errors.equalTerms = 'Both offers must use the exact same loan term for a fair comparison.';
    }
  }

  const rateA = parseStrictNumber(offerA.annualRate);
  const rateB = parseStrictNumber(offerB.annualRate);
  const feeA = offerA.upfrontFees === '' || offerA.upfrontFees === undefined || offerA.upfrontFees === null ? 0 : parseStrictNumber(offerA.upfrontFees);
  const feeB = offerB.upfrontFees === '' || offerB.upfrontFees === undefined || offerB.upfrontFees === null ? 0 : parseStrictNumber(offerB.upfrontFees);

  if (!Number.isFinite(rateA) || rateA < 0 || rateA > 100) {
    errors.offerARate = 'Enter an annual rate between 0% and 100% for Offer A.';
  }
  if (!Number.isFinite(rateB) || rateB < 0 || rateB > 100) {
    errors.offerBRate = 'Enter an annual rate between 0% and 100% for Offer B.';
  }
  if (!Number.isFinite(feeA) || feeA < 0 || (Number.isFinite(p) && feeA >= p)) {
    errors.offerAFees = 'Enter valid upfront fees (0 to less than loan amount) for Offer A.';
  }
  if (!Number.isFinite(feeB) || feeB < 0 || (Number.isFinite(p) && feeB >= p)) {
    errors.offerBFees = 'Enter valid upfront fees (0 to less than loan amount) for Offer B.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors, result: null };
  }

  const calcA = calculateMonthlyLoan({ principal: p, annualRate: rateA, termYears: y, upfrontFees: feeA });
  const calcB = calculateMonthlyLoan({ principal: p, annualRate: rateB, termYears: y, upfrontFees: feeB });

  if (!calcA.valid || !calcB.valid) {
    return { valid: false, errors: { ...calcA.errors, ...calcB.errors }, result: null };
  }

  const a = { ...calcA.result, label: offerA.label || 'Offer A' };
  const b = { ...calcB.result, label: offerB.label || 'Offer B' };

  const diffTotal = a.totalRepayment - b.totalRepayment;
  let lowerTotalCost = 'tie';
  if (Math.abs(diffTotal) > 0.01) {
    lowerTotalCost = diffTotal > 0 ? 'B' : 'A';
  }

  // Calculate simple breakeven month when one offer has lower monthly payment but higher upfront fees
  let breakevenMonths = null;
  if (a.monthlyPayment < b.monthlyPayment && a.upfrontFees > b.upfrontFees) {
    breakevenMonths = Math.ceil((a.upfrontFees - b.upfrontFees) / (b.monthlyPayment - a.monthlyPayment));
  } else if (b.monthlyPayment < a.monthlyPayment && b.upfrontFees > a.upfrontFees) {
    breakevenMonths = Math.ceil((b.upfrontFees - a.upfrontFees) / (a.monthlyPayment - b.monthlyPayment));
  }

  return {
    valid: true,
    errors: {},
    result: {
      principal: p,
      termYears: y,
      totalMonths: a.totalMonths,
      offerA: a,
      offerB: b,
      lowerTotalCost,
      totalCostSavings: Math.abs(diffTotal),
      monthlyDifference: Math.abs(a.monthlyPayment - b.monthlyPayment),
      lowerMonthlyOffer:
        Math.abs(a.monthlyPayment - b.monthlyPayment) <= 0.01
          ? 'tie'
          : a.monthlyPayment < b.monthlyPayment
          ? 'A'
          : 'B',
      interestDifference: Math.abs(a.totalInterest - b.totalInterest),
      feesDifference: Math.abs(a.upfrontFees - b.upfrontFees),
      breakevenMonths,
    },
  };
}

/**
 * 4. Mortgage Payment Calculator
 */
export function calculateMortgage({
  homePrice,
  downPayment,
  annualRate,
  termYears,
  upfrontFees = 0,
  annualPropertyTax = 0,
  annualHomeInsurance = 0,
  monthlyHoa = 0,
  monthlyPmi = 0,
}) {
  const errors = {};
  const price = parseStrictNumber(homePrice);
  const dp = downPayment === '' || downPayment === null || downPayment === undefined ? 0 : parseStrictNumber(downPayment);
  const rate = parseStrictNumber(annualRate);
  const years = parseStrictNumber(termYears);
  const fees = upfrontFees === '' || upfrontFees === null || upfrontFees === undefined ? 0 : parseStrictNumber(upfrontFees);
  const propTax = annualPropertyTax === '' || annualPropertyTax === null || annualPropertyTax === undefined ? 0 : parseStrictNumber(annualPropertyTax);
  const homeIns = annualHomeInsurance === '' || annualHomeInsurance === null || annualHomeInsurance === undefined ? 0 : parseStrictNumber(annualHomeInsurance);
  const hoa = monthlyHoa === '' || monthlyHoa === null || monthlyHoa === undefined ? 0 : parseStrictNumber(monthlyHoa);
  const pmi = monthlyPmi === '' || monthlyPmi === null || monthlyPmi === undefined ? 0 : parseStrictNumber(monthlyPmi);

  if (!Number.isFinite(price) || price <= 0) {
    errors.homePrice = 'Enter a property price greater than 0.';
  } else if (price > 100000000) {
    errors.homePrice = 'Enter a property price up to 100,000,000.';
  }

  if (!Number.isFinite(dp) || dp < 0) {
    errors.downPayment = 'Down payment must be 0 or greater.';
  } else if (Number.isFinite(price) && dp >= price) {
    errors.downPayment = 'Down payment must be less than the property price.';
  }

  if (!Number.isFinite(rate) || rate < 0 || rate > 50) {
    errors.annualRate = 'Enter an annual interest rate between 0% and 50%.';
  }

  if (!Number.isFinite(years) || years <= 0 || years > 50) {
    errors.termYears = 'Enter a mortgage term between 1 and 50 years.';
  }

  if (!Number.isFinite(fees) || fees < 0) {
    errors.upfrontFees = 'Upfront closing fees must be 0 or greater.';
  }
  if (!Number.isFinite(propTax) || propTax < 0) {
    errors.annualPropertyTax = 'Annual property tax must be 0 or greater.';
  }
  if (!Number.isFinite(homeIns) || homeIns < 0) {
    errors.annualHomeInsurance = 'Annual home insurance must be 0 or greater.';
  }
  if (!Number.isFinite(hoa) || hoa < 0) {
    errors.monthlyHoa = 'Monthly HOA / strata fee must be 0 or greater.';
  }
  if (!Number.isFinite(pmi) || pmi < 0) {
    errors.monthlyPmi = 'Monthly mortgage insurance must be 0 or greater.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors, result: null };
  }

  const loanAmount = price - dp;
  const downPaymentPercent = (dp / price) * 100;
  const ltvPercent = (loanAmount / price) * 100;
  const baseLoan = calculateMonthlyLoan({ principal: loanAmount, annualRate: rate, termYears: years, upfrontFees: fees });
  if (!baseLoan.valid) {
    return { valid: false, errors: baseLoan.errors, result: null };
  }

  const monthlyPropertyTax = propTax / 12;
  const monthlyHomeInsurance = homeIns / 12;
  const monthlyExtras = monthlyPropertyTax + monthlyHomeInsurance + hoa + pmi;
  const totalMonthlyHousing = baseLoan.result.monthlyPayment + monthlyExtras;
  const cashDueAtClosing = dp + fees;

  return {
    valid: true,
    errors: {},
    result: {
      ...baseLoan.result,
      homePrice: price,
      downPayment: dp,
      downPaymentPercent,
      ltvPercent,
      loanAmount,
      monthlyPrincipalAndInterest: baseLoan.result.monthlyPayment,
      monthlyPropertyTax,
      monthlyHomeInsurance,
      monthlyHoa: hoa,
      monthlyPmi: pmi,
      monthlyExtras,
      totalMonthlyHousing,
      cashDueAtClosing,
      highLtvNote: ltvPercent > 80,
    },
  };
}

/**
 * 5. Loan Affordability Calculator
 * Computes estimated maximum borrowing amount from income, debts, target DTI ratio, rate, and term.
 */
export function calculateAffordability({
  grossMonthlyIncome,
  existingMonthlyDebts = 0,
  targetDtiPercent = 36,
  annualRate,
  termYears,
  upfrontFees = 0,
  downPayment = 0,
}) {
  const errors = {};
  const income = parseStrictNumber(grossMonthlyIncome);
  const debts = existingMonthlyDebts === '' || existingMonthlyDebts === null || existingMonthlyDebts === undefined ? 0 : parseStrictNumber(existingMonthlyDebts);
  const dti = parseStrictNumber(targetDtiPercent);
  const rate = parseStrictNumber(annualRate);
  const years = parseStrictNumber(termYears);
  const fees = upfrontFees === '' || upfrontFees === null || upfrontFees === undefined ? 0 : parseStrictNumber(upfrontFees);
  const dp = downPayment === '' || downPayment === null || downPayment === undefined ? 0 : parseStrictNumber(downPayment);

  if (!Number.isFinite(income) || income <= 0) {
    errors.grossMonthlyIncome = 'Enter a monthly gross income greater than 0.';
  }
  if (!Number.isFinite(debts) || debts < 0) {
    errors.existingMonthlyDebts = 'Existing monthly debts must be 0 or greater.';
  }
  if (!Number.isFinite(dti) || dti < 5 || dti > 65) {
    errors.targetDtiPercent = 'Choose a target debt-to-income ratio between 5% and 65%.';
  }
  if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
    errors.annualRate = 'Enter an annual interest rate between 0% and 100%.';
  }
  if (!Number.isFinite(years) || years <= 0 || years > 50) {
    errors.termYears = 'Enter a loan term between 0.25 and 50 years.';
  }
  if (!Number.isFinite(fees) || fees < 0) {
    errors.upfrontFees = 'Upfront fees must be 0 or greater.';
  }
  if (!Number.isFinite(dp) || dp < 0) {
    errors.downPayment = 'Down payment must be 0 or greater.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors, result: null };
  }

  const maxTotalMonthlyDebt = income * (dti / 100);
  const maxNewMonthlyPayment = maxTotalMonthlyDebt - debts;

  if (maxNewMonthlyPayment <= 0) {
    return {
      valid: false,
      errors: {
        existingMonthlyDebts:
          'Existing monthly debt payments already meet or exceed your selected debt-to-income cap. Reduce debts or review a different ratio.',
      },
      result: null,
    };
  }

  const totalMonths = Math.round(years * 12);
  const monthlyRate = rate / 100 / 12;
  const maxLoanAmount =
    monthlyRate === 0
      ? maxNewMonthlyPayment * totalMonths
      : maxNewMonthlyPayment * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)));

  const totalPurchaseBudget = maxLoanAmount + dp;
  const totalPayments = maxNewMonthlyPayment * totalMonths;
  const totalInterest = Math.max(0, totalPayments - maxLoanAmount);
  const totalRepayment = maxLoanAmount + totalInterest + fees;
  const existingDtiPercent = (debts / income) * 100;
  const projectedDtiPercent = ((debts + maxNewMonthlyPayment) / income) * 100;

  return {
    valid: true,
    errors: {},
    result: {
      grossMonthlyIncome: income,
      existingMonthlyDebts: debts,
      targetDtiPercent: dti,
      existingDtiPercent,
      projectedDtiPercent,
      annualRate: rate,
      termYears: years,
      totalMonths,
      upfrontFees: fees,
      downPayment: dp,
      maxTotalMonthlyDebt,
      monthlyPayment: maxNewMonthlyPayment,
      maxLoanAmount,
      totalPurchaseBudget,
      totalInterest,
      totalRepayment,
      conservativePayment: maxNewMonthlyPayment * 0.8,
      conservativeLoanAmount: maxLoanAmount * 0.8,
    },
  };
}
