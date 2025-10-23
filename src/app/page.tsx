import HeaderBar from '../components/HeaderBar';
import TopNotice from '../components/TopNotice';
import MainNav from '../components/MainNav';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

export default function Page() {
  return (
    <main className="popmart">
      <TopNotice />
      <HeaderBar />
      <MainNav />
      <Hero />
      <Footer />
    </main>
  );
}
