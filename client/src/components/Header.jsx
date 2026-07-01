import { useNavigate } from 'react-router-dom';

export default function Header({ siteName = 'HelpHand Donation Portal' }) {
  const navigate = useNavigate();
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="logo">❤️ {siteName}</div>
        <button className="admin-link" onClick={() => navigate('/admin')}>
          Admin Dashboard →
        </button>
      </div>
    </header>
  );
}
