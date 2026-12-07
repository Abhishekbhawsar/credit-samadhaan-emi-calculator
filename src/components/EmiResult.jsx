import { ArrowUpRight, BadgeIndianRupee, CircleHelp, Landmark, Wallet } from 'lucide-react';

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const compactMoney = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

export default function EmiResult({ result }) {
  if (!result) return <section className="result-panel empty-result"><div className="empty-art"><div className="empty-circle"><BadgeIndianRupee size={34}/></div><span className="orbit orbit-one"/><span className="orbit orbit-two"/></div><p className="eyebrow">YOUR REPAYMENT PLAN</p><h2>Your numbers,<br/>made simple.</h2><p className="empty-copy">Enter your loan details and calculate your EMI to see a clear picture of your monthly payments.</p><div className="empty-note"><CircleHelp size={16}/> Your estimate updates when you calculate again</div></section>;

  const principalPct = (result.principal / result.totalPayment) * 100;
  const interestPct = 100 - principalPct;
  return <section className="result-panel" aria-live="polite"><div className="result-topline"><div><p className="eyebrow">YOUR MONTHLY COMMITMENT</p><h2>Here’s your estimate</h2></div><span className="live-pill"><i/> Calculated</span></div>
    <div className="emi-highlight"><div className="emi-icon"><Wallet size={21}/></div><div><p>Monthly EMI</p><strong>{money.format(result.emi)}</strong></div><span className="highlight-arrow"><ArrowUpRight size={18}/></span></div>
    <div className="summary-label"><span>Repayment summary</span><span>{result.totalMonths} monthly payments</span></div>
    <div className="summary-list"><div className="summary-row"><span><i className="legend-dot principal-dot"/>Total principal</span><strong>{money.format(result.principal)}</strong></div><div className="summary-row"><span><i className="legend-dot interest-dot"/>Total interest</span><strong>{money.format(result.interest)}</strong></div><div className="summary-row total-row"><span><Landmark size={16}/> Total amount payable</span><strong>{money.format(result.totalPayment)}</strong></div></div>
    <div className="breakdown"><div className="breakdown-title"><span>Principal vs. interest</span><span>{principalPct.toFixed(0)}% / {interestPct.toFixed(0)}%</span></div><div className="progress-track" role="img" aria-label={`Principal ${principalPct.toFixed(0)}%, interest ${interestPct.toFixed(0)}%`}><span className="progress-principal" style={{width:`${principalPct}%`}}/><span className="progress-interest" style={{width:`${interestPct}%`}}/></div><div className="breakdown-values"><span>Principal <b>₹{compactMoney.format(result.principal)}</b></span><span>Interest <b>₹{compactMoney.format(result.interest)}</b></span></div></div>
    <p className="disclaimer">This estimate is for illustration. Your lender may apply fees, taxes, or different repayment terms.</p>
  </section>;
}
