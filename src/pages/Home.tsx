import Navbar from '../sections/Navbar';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Gallery from '../sections/Gallery';
import Menu from '../sections/Menu';
import OthersBanner from '../sections/OthersBanner';
import Contact from '../sections/Contact';
import Footer from '../sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Menu />
      <OthersBanner />
      <Contact />
      <Footer />
    </main>
  );
}
