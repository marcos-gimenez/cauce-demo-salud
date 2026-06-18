import { Outlet } from 'react-router-dom';
import Footer from './Footer.jsx';
import FinalCTA from './FinalCTA.jsx';
import Navbar from './Navbar.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
