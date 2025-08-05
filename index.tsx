import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Process from '../components/Process';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-purple-100 to-white min-h-screen">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Services />
        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
