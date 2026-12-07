import { useState } from 'react';
import { CalendarDays, IndianRupee, Percent, RotateCcw, Sparkles } from 'lucide-react';

const initialValues = { amount: '2500000', annualRate: '8.5', years: '20', months: '0' };

export default function LoanForm({ onCalculate, onReset }) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState('');

  const change = (event) => {
    const { name, value } = event.target;
    if (value !== '' && !(name === 'years' || name === 'months' ? /^\d*$/.test(value) : /^\d*\.?\d*$/.test(value))) return;
    setValues((current) => ({ ...current, [name]: value, ...(name === 'years' && Number(value) === 30 ? { months: '0' } : {}) }));
    if (error) setError('');
  };

  const submit = (event) => {
    event.preventDefault();
    const amount = Number(values.amount);
    const rate = Number(values.annualRate);
    const years = Number(values.years);
    const months = Number(values.months);
    if (!values.amount || amount <= 0) return setError('Enter a loan amount greater than ₹0.');
    if (values.annualRate === '' || rate < 0 || rate > 50) return setError('Interest rate must be between 0% and 50%.');
    if ((values.years === '' && values.months === '') || years * 12 + months <= 0) return setError('Loan tenure must be greater than zero.');
    if (years * 12 + months > 360 || months > 11) return setError('Enter years and 0–11 months, up to a maximum of 30 years.');
    setError('');
    onCalculate(values);
  };

  const reset = () => { setValues({ amount: '', annualRate: '', years: '', months: '' }); setError(''); onReset(); };

  return (
    <form className="loan-form" onSubmit={submit} noValidate>
      <div className="form-heading"><div><p className="eyebrow">YOUR LOAN DETAILS</p><h2>Tell us about your loan</h2></div><span className="step-badge">01</span></div>
      <div className="field-group">
        <label htmlFor="amount">Loan amount</label>
        <div className="input-wrap"><IndianRupee size={18} aria-hidden="true"/><input id="amount" name="amount" type="text" inputMode="decimal" placeholder="e.g. 25,00,000" value={values.amount} onChange={change} aria-describedby="amount-hint" /></div>
        <div className="field-meta"><span id="amount-hint">Enter the amount you wish to borrow</span><span>INR</span></div>
      </div>
      <div className="field-group">
        <label htmlFor="annualRate">Interest rate</label>
        <div className="input-wrap"><Percent size={18} aria-hidden="true"/><input id="annualRate" name="annualRate" type="text" inputMode="decimal" placeholder="e.g. 8.5" value={values.annualRate} onChange={change} /></div>
        <div className="field-meta"><span>Annual interest rate offered by lender</span><span>0–50%</span></div>
      </div>
      <fieldset className="field-group tenure-group"><legend>Loan tenure</legend><div className="tenure-inputs"><div className="input-wrap tenure-picker"><CalendarDays size={18} aria-hidden="true"/><select aria-label="Loan tenure in years" name="years" value={values.years} onChange={change}><option value="">Years</option>{Array.from({ length: 31 }, (_, year) => <option key={year} value={year}>{year} {year === 1 ? 'year' : 'years'}</option>)}</select></div><div className="input-wrap tenure-picker"><select aria-label="Loan tenure in months" name="months" value={values.months} onChange={change}><option value="">Months</option>{Array.from({ length: Number(values.years) === 30 ? 1 : 12 }, (_, month) => <option key={month} value={month}>{month} {month === 1 ? 'month' : 'months'}</option>)}</select></div></div><div className="field-meta"><span>Choose a repayment duration</span><span>Max 30 years</span></div></fieldset>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="primary-button" type="submit"><Sparkles size={17}/> Calculate my EMI <span aria-hidden="true">→</span></button>
      <button className="reset-button" type="button" onClick={reset}><RotateCcw size={15}/> Reset calculator</button>
    </form>
  );
}
