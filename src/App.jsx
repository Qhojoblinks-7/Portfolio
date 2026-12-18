import { MotionConfig, motion, useMotionTemplate, useMotionValue } from 'motion/react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import BentoGrid from './components/BentoGrid.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const cursorX = useMotionValue(-600);
  const cursorY = useMotionValue(-600);

  function handlePointerMove(event) {
    cursorX.set(event.clientX);
    cursorY.set(event.clientY);
  }

  const ambientSpotlight = useMotionTemplate`radial-gradient(650px circle at ${cursorX}px ${cursorY}px, rgba(0, 229, 255, 0.055), rgba(99, 102, 241, 0.03) 45%, transparent 75%)`;

  function scrollToSection(selector) {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        onPointerMove={handlePointerMove}
        className="relative min-h-screen bg-[#050505] text-zinc-100"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-dot-matrix opacity-70"
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{ background: ambientSpotlight }}
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar onNavigateContact={() => scrollToSection('#contact')} />

          <main className="flex-1">
            <Hero
              onScrollToWork={() => scrollToSection('#work')}
              onScrollToContact={() => scrollToSection('#contact')}
            />
            <BentoGrid />
            <ProjectsSection />
          </main>

          <Contact />
        </div>
      </div>
    </MotionConfig>
  );
}
