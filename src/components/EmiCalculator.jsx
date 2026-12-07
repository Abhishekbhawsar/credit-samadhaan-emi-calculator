import { useState } from 'react';
import { Calculator, ShieldCheck } from 'lucide-react';
import LoanForm from './LoanForm.jsx';
import EmiResult from './EmiResult.jsx';
import { calculateEmi } from '../utils/emiCalculator.js';

export default function EmiCalculator() {
  const [result, setResult] = useState(null);
  const [calculationError, setCalculationError] = useState('');
  const calculate = (values) => {
    try { setResult(calculateEmi(values)); setCalculationError(''); }
    catch (error) { setResult(null); setCalculationError(error.message); }
  };
  const reset = () => { setResult(null); setCalculationError(''); };
  return <main className="app-shell"><header className="topbar"><a className="brand" href="#top" aria-label="Credit Samadhaan home"><span className="brand-mark"><Calculator size={19}/></span><span className="brand-text">credit<span>samadhaan</span></span></a><div className="secure-label"><ShieldCheck size={15}/> SIMPLE. CLEAR. CONFIDENT.</div></header>
    <section id="top" className="hero"><div className="hero-copy"><span className="hero-kicker"><span/> SMARTER BORROWING STARTS HERE</span><h1>Plan your loan.<br/><span>Own your future.</span></h1><p>Get a clear view of your monthly commitment and make your next financial move with confidence.</p></div><div className="hero-visual" aria-hidden="true"><div className="visual-orbit"/><div className="visual-coin coin-back">₹</div><div className="visual-card"><div className="visual-card-head"><span className="visual-card-icon"><Calculator size={15}/></span><span>LOAN SNAPSHOT</span><i>•••</i></div><div className="visual-card-label">A plan that adds up</div><div className="visual-card-amount">₹ 25,00,000</div><div className="visual-chart"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="visual-card-footer"><span>MONTHLY EMI</span><b>₹ 21,696</b></div></div><div className="visual-coin coin-front">₹</div><div className="visual-sparkle sparkle-one">✦</div><div className="visual-sparkle sparkle-two">✧</div></div></section>
    <section className="calculator-card" aria-label="Loan EMI calculator"><LoanForm onCalculate={calculate} onReset={reset}/><div className="panel-divider"/><div>{calculationError && <p className="form-error result-error" role="alert">{calculationError}</p>}<EmiResult result={result}/></div></section>
    <footer className="footer"><span>© 2025 Credit Samadhaan</span><span>Made for better financial decisions <i>✦</i></span></footer>
  </main>;
}
