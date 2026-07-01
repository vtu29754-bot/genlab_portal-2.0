import { useSearchParams, useNavigate } from 'react-router-dom';

const MESSAGES = {
  payment_failed: 'Your payment could not be completed. No amount has been deducted.',
  db_error:       'Payment was received but we had trouble saving your record. Please contact us with your Transaction ID.',
  server_error:   'A server error occurred. Please try again or contact support.',
  no_response:    'No response received from payment gateway. Please try again.',
};

export default function FailurePage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const reason = params.get('reason') || 'unknown';
  const msg    = MESSAGES[reason] || 'Something went wrong with your payment. Please try again.';

  return (
    <div className="result-page failure-page">
      <div className="result-card">
        <div className="result-icon">❌</div>
        <h1>Payment Failed</h1>
        <p className="result-subtitle">{msg}</p>
        <p style={{ color: '#888', fontSize: '14px', marginTop: '10px' }}>
          No amount has been deducted from your account.
        </p>
        <button
          className="back-btn retry-btn"
          style={{ marginTop: '24px' }}
          onClick={() => navigate('/')}
        >
          ← Try Again
        </button>
      </div>
    </div>
  );
}
