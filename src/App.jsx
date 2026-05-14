import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Story from './sections/Story';
import Products from './sections/Products';
import Gallery from './sections/Gallery';
import Contact from './sections/Contact';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Story />
        <Products />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
