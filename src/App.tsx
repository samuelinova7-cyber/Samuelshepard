import { useEffect, useRef, useState } from 'react';
import { ActivityToast } from './components/ActivityToast';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ManifestoSection } from './components/ManifestoSection';
import { Navbar } from './components/Navbar';
import { ParticleBackground } from './components/ParticleBackground';
import { ProjectsSection } from './components/ProjectsSection';
import { PromoCountdownBar } from './components/PromoCountdownBar';
import { QuoteSection } from './components/QuoteSection';
import { ServicesSection } from './components/ServicesSection';
import { StatsSection } from './components/StatsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { initSoundEffects, playClickSound, playHoverSound } from './utils/soundEffects';

export default function App() {
  const [preselectedInterest, setPreselectedInterest] = useState<string | undefined>(undefined);
  const topBarRef = useRef<HTMLDivElement | null>(null);
  const [topBarHeight, setTopBarHeight] = useState(118);

  useEffect(() => {
    const el = topBarRef.current;
    if (!el) return;

    const updateHeight = () => {
      setTopBarHeight(el.getBoundingClientRect().height);
    };

    updateHeight();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  useEffect(() => {
    const cleanupAudioInit = initSoundEffects();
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
      cleanupAudioInit();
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

      <div
        ref={topBarRef}
        className="no-print fixed top-0 right-0 left-0 z-40 shadow-[0_8px_32px_rgba(255,16,16,0.18)]"
      >
        <Navbar onOpenQuote={() => scrollToQuote()} />
        <PromoCountdownBar
          onClaimOffer={() =>
            scrollToQuote('Ecossistema Digital Completo (Google + Site + Instagram + Avaliações)')
          }
        />
      </div>

      <div aria-hidden="true" className="no-print" style={{ height: `${topBarHeight}px` }} />

      <div className="relative z-10">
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
