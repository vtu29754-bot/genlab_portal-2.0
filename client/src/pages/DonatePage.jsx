import Header          from '../components/Header.jsx';
import Hero            from '../components/Hero.jsx';
import DonationForm    from '../components/DonationForm.jsx';
import RecentDonations from '../components/RecentDonations.jsx';

export default function HomePage() {
  return (
    <div className="page-wrapper">
      <Header />
      <Hero />
      <DonationForm />
      <RecentDonations />
    </div>
  );
}
