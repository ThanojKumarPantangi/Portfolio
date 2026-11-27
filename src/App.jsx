import { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Architecture from './sections/Architecture';
import GitHubActivity from './sections/GitHubActivity';
import Journey from './sections/Journey';
import Contact from './sections/Contact';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const reducedMotion = useReducedMotion();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#08090D] text-[#09090B] dark:text-[#F5F5F5] transition-colors duration-200">
      <CustomCursor />
      <Navbar theme={theme} setTheme={setTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Architecture />
        <GitHubActivity />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

