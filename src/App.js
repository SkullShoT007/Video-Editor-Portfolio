
import './App.css';
import {Navbar} from './components/navbar/Navbar';
import { Home } from './components/Home/Home';
import { Work } from './components/Work/Work';
import { Skills } from './components/skills/Skills';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { About } from './components/about/About';
import { Contact } from './components/contact/Contact';
import { Footer } from './components/footer/Footer';
import { SmoothScroll } from './components/scroll/SmoothScroll';
import Lenis from "@studio-freight/lenis";
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
  easing: (t) => 1 - Math.pow(1 - t, 4),
  smoothWheel: true,
  smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);
  return (
    <div className="App min-h-screen bg-offwhite
    bg-[repeating-linear-gradient(to_right,rgba(0,0,0,0.00001)_0,rgba(0,0,0,0.10)_24px,transparent_24px,transparent_200px)]
    bg-blend-normal">
      <SmoothScroll />
      <Navbar />
      <Home />
      <Work />
      <Skills />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
