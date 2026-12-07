export function calculateEmi({ amount, annualRate, years, months }) {
  const principal = Number(amount);
  const rate = Number(annualRate);
  const totalMonths = Number(years) * 12 + Number(months);

  if (!Number.isFinite(principal) || principal <= 0) throw new Error('Enter a loan amount greater than ₹0.');
  if (!Number.isFinite(rate) || rate < 0 || rate > 50) throw new Error('Interest rate must be between 0% and 50%.');
  if (!Number.isFinite(totalMonths) || totalMonths <= 0) throw new Error('Loan tenure must be greater than zero.');
  if (totalMonths > 360) throw new Error('Maximum loan tenure is 30 years.');

  const monthlyRate = rate / 12 / 100;
  const emi = monthlyRate === 0
    ? principal / totalMonths
    : (principal * monthlyRate * (1 + monthlyRate) ** totalMonths) / ((1 + monthlyRate) ** totalMonths - 1);
  const totalPayment = emi * totalMonths;
  return { emi, principal, interest: Math.max(0, totalPayment - principal), totalPayment, totalMonths };
}
