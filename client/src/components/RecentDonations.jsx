import { useState, useEffect } from 'react';

export default function RecentDonations() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    fetch('/api/donate/recent')
      .then(r => r.json())
      .then(data => setDonations(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  return (
    <section className="recent-section">
      <h2>Recent Donations</h2>
      <div className="donations-list">
        {donations.length === 0 ? (
          <p style={{ color: '#888', textAlign: 'center', padding: '20px' }}>
            Be the first to donate!
          </p>
        ) : (
          donations.map((d, i) => (
            <div className="donation-item" key={i}>
              <div className="donor-avatar">
                {d.donor_name.charAt(0).toUpperCase()}
              </div>
              <div className="donor-info">
                <span className="donor-name">{d.donor_name}</span>
                <span className="donor-time">
                  {new Date(d.created_at).toLocaleDateString('en-IN', {
                    day: '2-digit', month: 'short', year: 'numeric',
                  })}
                </span>
              </div>
              <div className="donor-amount">
                ₹{Number(d.amount).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
