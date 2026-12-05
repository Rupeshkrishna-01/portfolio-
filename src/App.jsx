import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import GrainOverlay from './components/GrainOverlay';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import LaptopIntro from './components/LaptopIntro';
import Hero from './components/Hero';
import ProjectSection from './components/ProjectSection';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Languages from './components/Languages';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { useActiveSection, useScrollReveal } from './hooks/useScrollReveal';

const SECTION_IDS = ['home', 'projects', 'about', 'skills', 'education', 'contact'];

export default function App() {
  useScrollReveal();
  const activeSection = useActiveSection(SECTION_IDS);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <GrainOverlay />
      <CustomCursor />
      <Navbar activeSection={activeSection} />
      <LaptopIntro />

      <main className="grid-container">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <ProjectSection />
        <About />
        <Skills />
        <Education />
        <Languages />
      </main>

      <div className="footer-dark">
        <div className="grid-container">
          <Contact />
          <Footer onOpenResume={() => setResumeOpen(true)} />
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
