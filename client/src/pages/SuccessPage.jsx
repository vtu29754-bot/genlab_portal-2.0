import { useSearchParams, useNavigate } from 'react-router-dom';

export default function SuccessPage() {
  const [params]  = useSearchParams();
  const navigate  = useNavigate();

  const name          = params.get('name')          || 'Donor';
  const amount        = params.get('amount')         || '0';
  const transactionId = params.get('transactionId')  || '';

  const amountFmt = Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const now = new Date().toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div className="result-page success-page">
      <div className="result-card">
        <div className="result-icon">✅</div>
        <h1>Thank You, {name}!</h1>
        <p className="result-subtitle">Your donation was successful.</p>

        <div className="receipt-box">
          <div className="receipt-row">
            <span>Amount Donated</span>
            <strong>₹{amountFmt}</strong>
          </div>
          <div className="receipt-row">
            <span>Transaction ID</span>
            <code>{transactionId || 'N/A'}</code>
          </div>
          <div className="receipt-row">
            <span>Payment Gateway</span>
            <span>CCAvenue</span>
          </div>
          <div className="receipt-row">
            <span>Date &amp; Time</span>
            <span>{now}</span>
          </div>
          <div className="receipt-row">
            <span>Status</span>
            <span className="status-badge success">Credited ✓</span>
          </div>
        </div>

        <p className="email-note">📧 A receipt has been sent to your email address.</p>

        <button className="back-btn" onClick={() => navigate('/')}>
          ← Make Another Donation
        </button>
      </div>
    </div>
  );
}
