import { useState } from 'react';
import About from './components/About';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Education from './components/Education';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import ResumeModal from './components/ResumeModal';
import ScrollProgress from './components/ScrollProgress';
import Skills from './components/Skills';
import TechnicalNetworkCanvas from './components/TechnicalNetworkCanvas';

/**
 * Root portfolio application in Warm Beige palette with full-page interactive technical network.
 */
export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <TechnicalNetworkCanvas />
      <ScrollProgress />
      <Navbar />

      <main id="main-content" className="relative z-10">
        <Hero onOpenResumePreview={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <Footer />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
