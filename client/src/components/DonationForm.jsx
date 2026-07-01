import { useState, useRef } from 'react';

const QUICK_AMOUNTS = [100, 250, 500, 1000];

// ---------------------------------------------------------------
// CCAvenue redirect component
// Renders a hidden form and auto-submits it to the CCAvenue URL
// ---------------------------------------------------------------
function CCavenueRedirect({ encRequest, accessCode, ccavenueUrl }) {
  const formRef = useRef(null);

  // Auto-submit after mounting
  useState(() => {
    const timer = setTimeout(() => {
      if (formRef.current) formRef.current.submit();
    }, 600);
    return () => clearTimeout(timer);
  });

  return (
    <div className="redirect-overlay">
      <div className="spinner" />
      <p style={{ color: '#555', fontSize: '15px' }}>
        Redirecting to secure CCAvenue payment page…
        <br />
        <small>Please do not close this window.</small>
      </p>
      <form
        ref={formRef}
        method="POST"
        action={ccavenueUrl}
        style={{ display: 'none' }}
      >
        <input type="hidden" name="encRequest"  value={encRequest} />
        <input type="hidden" name="access_code" value={accessCode} />
      </form>
    </div>
  );
}

// ---------------------------------------------------------------
// Main DonationForm component
// ---------------------------------------------------------------
export default function DonationForm() {
  const [amount,      setAmount]      = useState('');
  const [activeAmt,   setActiveAmt]   = useState(null);
  const [donorName,   setDonorName]   = useState('');
  const [donorEmail,  setDonorEmail]  = useState('');
  const [donorPhone,  setDonorPhone]  = useState('');
  const [message,     setMessage]     = useState('');
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState('');
  const [ccPayload,   setCcPayload]   = useState(null);  // { encRequest, accessCode, ccavenueUrl }

  function handleQuickAmount(val) {
    setAmount(String(val));
    setActiveAmt(val);
  }

  function handleAmountInput(e) {
    setAmount(e.target.value);
    setActiveAmt(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!amount || Number(amount) < 1) {
      setError('Please enter a valid donation amount (minimum ₹1).');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/donate/initiate', {
        method:      'POST',
        headers:     { 'Content-Type': 'application/json' },
        credentials: 'include',
        body:        JSON.stringify({ donorName, donorEmail, donorPhone, amount, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong. Please try again.');
        setLoading(false);
        return;
      }

      // Set payload → triggers CCavenueRedirect render → form auto-submits
      setCcPayload(data);
    } catch {
      setError('Network error. Please check your connection and try again.');
      setLoading(false);
    }
  }

  // Show CCAvenue redirect overlay once we have the payload
  if (ccPayload) {
    return (
      <CCavenueRedirect
        encRequest={ccPayload.encRequest}
        accessCode={ccPayload.accessCode}
        ccavenueUrl={ccPayload.ccavenueUrl}
      />
    );
  }

  return (
    <section className="form-section">
      <div className="form-card">
        <h2>Donate Now</h2>

        {error && <div className="alert alert-error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit}>

          {/* Quick amount buttons */}
          <div className="form-group">
            <label>Select Amount (₹)</label>
            <div className="amount-buttons">
              {QUICK_AMOUNTS.map(val => (
                <button
                  key={val}
                  type="button"
                  className={`amt-btn${activeAmt === val ? ' active' : ''}`}
                  onClick={() => handleQuickAmount(val)}
                >
                  ₹{val}
                </button>
              ))}
            </div>
            <input
              type="number"
              className="form-input"
              placeholder="Or enter custom amount"
              min="1"
              required
              value={amount}
              onChange={handleAmountInput}
            />
          </div>

          <div className="form-group">
            <label htmlFor="donorName">Full Name *</label>
            <input
              id="donorName"
              type="text"
              className="form-input"
              placeholder="Your full name"
              required
              value={donorName}
              onChange={e => setDonorName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="donorEmail">Email Address *</label>
            <input
              id="donorEmail"
              type="email"
              className="form-input"
              placeholder="you@example.com"
              required
              value={donorEmail}
              onChange={e => setDonorEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="donorPhone">Phone Number (optional)</label>
            <input
              id="donorPhone"
              type="tel"
              className="form-input"
              placeholder="9876543210"
              value={donorPhone}
              onChange={e => setDonorPhone(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message (optional)</label>
            <textarea
              id="message"
              className="form-textarea"
              placeholder="Leave a message of support..."
              rows={3}
              value={message}
              onChange={e => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" className="donate-btn" disabled={loading}>
            {loading
              ? 'Processing…'
              : `Proceed to Pay ₹${Number(amount) > 0 ? Number(amount).toLocaleString('en-IN') : '0'}`}
          </button>

        </form>
      </div>
    </section>
  );
}
