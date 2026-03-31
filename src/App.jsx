import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Artists from './components/Artists';
import Testimonials from './components/Testimonials';
import Portfolio from './components/Portfolio';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StickyBookingCTA from './components/StickyBookingCTA';

function App() {
  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <About />
      <Artists />
      <Testimonials />
      <Portfolio />
      <Booking />
      <Contact />
      <Footer />
      <StickyBookingCTA />
    </div>
  );
}

export default App;
