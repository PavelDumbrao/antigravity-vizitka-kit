import { useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CaseModal } from './components/CaseModal';
import { CasesSection } from './components/CasesSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MotionShowcaseSection } from './components/MotionShowcaseSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import type { CaseStudy } from './content/site';
import { useSiteMotion } from './hooks/useSiteMotion';
import { useTheme } from './hooks/useTheme';

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  useSiteMotion(rootRef);

  return (
    <div ref={rootRef} className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-fg)]"
      >
        Перейти к основному содержанию
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <MotionShowcaseSection />
        <CasesSection onSelectCase={setSelectedCase} />
        <ServicesSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />

      <CaseModal item={selectedCase} onClose={() => setSelectedCase(null)} />
    </div>
  );
}

export default App;
