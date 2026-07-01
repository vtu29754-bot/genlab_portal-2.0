import { useState, useEffect } from 'react';

function fmt(amount) {
  return Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function fmtDate(dateStr) {
  if (!dateStr) return '—';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

function fmtTime(timeStr) {
  if (!timeStr) return '—';
  try {
    // timeStr is "HH:MM:SS" from MySQL
    const [h, m] = timeStr.split(':');
    const d = new Date();
    d.setHours(Number(h), Number(m));
    return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return timeStr;
  }
}

export default function AdminDashboard({ onLogout }) {
  const [stats,     setStats]     = useState(null);
  const [donations, setDonations] = useState([]);
  const [search,    setSearch]    = useState('');
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/stats',     { credentials: 'include' }).then(r => r.json()),
      fetch('/api/admin/donations', { credentials: 'include' }).then(r => r.json()),
    ])
      .then(([s, d]) => {
        setStats(s);
        setDonations(Array.isArray(d) ? d : []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function handleLogout() {
    await fetch('/api/admin/logout', { credentials: 'include' });
    onLogout();
  }

  const filtered = donations.filter(d => {
    const q = search.toLowerCase();
    return (
      d.donor_name?.toLowerCase().includes(q) ||
      d.donor_email?.toLowerCase().includes(q) ||
      d.transaction_id?.toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#f4f6f9' }}>
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="dashboard" style={{ background: '#f4f6f9', minHeight: '100vh' }}>
      <div className="dash-header">
        <h1 style={{ color: '#1565C0' }}>📊 Donation Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      {/* Stats cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="num green">₹{fmt(stats?.totalAmount ?? 0)}</div>
          <div className="lbl">Total Amount Raised</div>
        </div>
        <div className="stat-card">
          <div className="num blue">{stats?.successCount ?? 0}</div>
          <div className="lbl">Successful Donations</div>
        </div>
        <div className="stat-card">
          <div className="num red">{stats?.failedCount ?? 0}</div>
          <div className="lbl">Failed Payments</div>
        </div>
        <div className="stat-card">
          <div className="num gray">{stats?.totalCount ?? 0}</div>
          <div className="lbl">Total Transactions</div>
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        className="search-bar"
        placeholder="Search by name, email or transaction ID…"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Table */}
      <div className="table-wrap">
        <table className="donations-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Donor Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Amount</th>
              <th>Transaction ID</th>
              <th>Status</th>
              <th>Tx Date</th>
              <th>Tx Time</th>
              <th>Gateway</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr className="empty-row">
                <td colSpan={10}>No donations found.</td>
              </tr>
            ) : (
              filtered.map(d => (
                <tr key={d.id}>
                  <td>{d.id}</td>
                  <td><strong>{d.donor_name}</strong></td>
                  <td>{d.donor_email}</td>
                  <td>{d.donor_phone || '—'}</td>
                  <td className="amount-cell">₹{fmt(d.amount)}</td>
                  <td className="mono">{d.transaction_id || '—'}</td>
                  <td>
                    {d.payment_status === 'success'
                      ? <span className="badge-success">✓ Success</span>
                      : d.payment_status === 'failed'
                      ? <span className="badge-failed">✗ Failed</span>
                      : <span className="badge-pending">⏳ Pending</span>}
                  </td>
                  <td>{fmtDate(d.transaction_date) !== '—' ? fmtDate(d.transaction_date) : fmtDate(d.created_at)}</td>
                  <td>{fmtTime(d.transaction_time) !== '—' ? fmtTime(d.transaction_time) : '—'}</td>
                  <td>
                    <span className="gateway-badge">
                      {d.payment_gateway || 'CCAvenue'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
