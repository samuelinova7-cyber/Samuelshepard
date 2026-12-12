import { useEffect, useState } from 'react';
import { ActivityToast } from './components/ActivityToast';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ManifestoSection } from './components/ManifestoSection';
import { Navbar } from './components/Navbar';
import { ParticleBackground } from './components/ParticleBackground';
import { ProjectsSection } from './components/ProjectsSection';
import { QuoteSection } from './components/QuoteSection';
import { ServicesSection } from './components/ServicesSection';
import { StatsSection } from './components/StatsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { playClickSound, playHoverSound } from './utils/soundEffects';

export default function App() {
  const [preselectedInterest, setPreselectedInterest] = useState<string | undefined>(undefined);

  useEffect(() => {
    let lastHoveredEl: EventTarget | null = null;

    const handlePointerOver = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('button, a[href]');
      if (target && target !== lastHoveredEl) {
        lastHoveredEl = target;
        playHoverSound();
      } else if (!target) {
        lastHoveredEl = null;
      }
    };

    const handleClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('button, a[href]');
      if (target) {
        playClickSound();
      }
    };

    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.addEventListener('click', handleClick, { passive: true });
    return () => {
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  const scrollToQuote = (interest?: string) => {
    if (interest) {
      setPreselectedInterest(interest);
    }
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030303] text-[#F1F1F1]">
      <ParticleBackground />

      <div className="relative z-10">
        <Navbar onOpenQuote={() => scrollToQuote()} />

        <main>
          <HeroSection onRequestQuote={() => scrollToQuote()} />
          <ManifestoSection />
          <ServicesSection onSelectServiceForQuote={(serviceTitle) => scrollToQuote(serviceTitle)} />
          <StatsSection />
          <ProjectsSection onRequestSimilarProject={(projectTitle) => scrollToQuote(projectTitle)} />
          <TestimonialsSection onRequestQuote={() => scrollToQuote()} />
          <QuoteSection preselectedInterest={preselectedInterest} />
        </main>

        <Footer />
      </div>

      <ActivityToast />
      <FloatingWhatsApp />
    </div>
  );
}
