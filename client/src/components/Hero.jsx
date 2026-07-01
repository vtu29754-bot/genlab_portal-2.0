import { useState, useEffect } from 'react';

export default function Hero() {
  const [stats, setStats] = useState({ totalAmount: 0, totalCount: 0 });

  useEffect(() => {
    fetch('/api/donate/stats')
      .then(r => r.json())
      .then(data => setStats(data))
      .catch(() => {});
  }, []);

  const formatted = Number(stats.totalAmount).toLocaleString('en-IN', {
    maximumFractionDigits: 0,
  });

  return (
    <section className="hero">
      <h1>Make a Difference Today</h1>
      <p>Your donation helps us continue our mission. Every rupee counts.</p>
      <div className="hero-stats">
        <div className="stat">
          <span className="stat-num">₹{formatted}</span>
          <span className="stat-label">Total Raised</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <span className="stat-num">{stats.totalCount}</span>
          <span className="stat-label">Donations</span>
        </div>
      </div>
    </section>
  );
}
