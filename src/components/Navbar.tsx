import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Sparkles, X } from 'lucide-react';
import { BRAND_LOGO_URL } from '../data/portfolioData';
import { playClickSound, playSuccessSound } from '../utils/soundEffects';

interface NavbarProps {
  onOpenQuote: () => void;
  onSelectAiSites: () => void;
  aiSitesActive?: boolean;
}

const NAV_LINKS = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'servicos', label: 'Serviços', href: '#servicos' },
  { id: 'portfolio', label: 'Portfólio', href: '#portfolio' },
  { id: 'depoimentos', label: 'Depoimentos', href: '#depoimentos' },
  { id: 'contato', label: 'Contato', href: '#contato' },
];

export function Navbar({
  onOpenQuote,
  onSelectAiSites,
  aiSitesActive = false,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const trackedIds = [...NAV_LINKS.map((item) => item.id), 'como-ganhar-dinheiro'];

    const updateActiveOnScroll = () => {
      const scrollY = window.scrollY + 150;
      let current = 'inicio';

      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveOnScroll);
  }, []);

  const handleNavClick = (id: string) => {
    playClickSound();
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  const handleAiSitesClick = () => {
    playSuccessSound();
    setActiveSection('como-ganhar-dinheiro');
    setMobileMenuOpen(false);
    onSelectAiSites();
  };

  const isAiHighlighted = aiSitesActive || activeSection === 'como-ganhar-dinheiro';

  return (
    <header className="border-b border-white/15 bg-[#0A0505]/85 backdrop-blur-[18px]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        <a
          href="#inicio"
          onClick={() => handleNavClick('inicio')}
          className="flex items-center gap-3 font-display text-lg font-extrabold tracking-tight text-white transition-colors hover:text-[#FF2020] whitespace-nowrap shrink-0"
        >
          {!logoError && (
            <img
              src={BRAND_LOGO_URL}
              alt="Logo Samuel Shepard"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="logo-glow-ring h-10 w-10 rounded-full border border-[#FF2020]/80 object-cover"
            />
          )}
          <span>Samuel Shepard</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 lg:flex xl:gap-1.5"
        >
          {NAV_LINKS.map((link) => {
            const isActive = !isAiHighlighted && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap shrink-0 xl:px-3 ${
                  isActive
                    ? 'bg-[#FF1010] text-white shadow-[0_0_18px_rgba(255,16,16,0.6)]'
                    : 'text-[#C5C5C5] hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={handleAiSitesClick}
            className={`ml-1 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-[#FFE29A] transition-all duration-200 hover:scale-[1.02] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] whitespace-nowrap shrink-0 ${
              isAiHighlighted ? 'nav-gold-glow-active' : 'nav-gold-glow'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
            <span>Como Ganhar Dinheiro</span>
            <span className="rounded bg-[#F5C451] px-1.5 py-0.5 text-[9px] font-extrabold leading-none tracking-wider text-[#0B0803] uppercase">
              7 DIAS GARANTIA
            </span>
          </button>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleAiSitesClick}
            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-[#FFE29A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] whitespace-nowrap shrink-0 sm:px-3 lg:hidden ${
              isAiHighlighted ? 'nav-gold-glow-active' : 'nav-gold-glow'
            }`}
          >
            <Sparkles className="h-3 w-3 shrink-0 text-[#F5C451]" aria-hidden="true" />
            <span className="hidden sm:inline">Como Ganhar Dinheiro</span>
            <span className="sm:hidden">Ganhar $</span>
            <span className="rounded bg-[#F5C451] px-1 py-0.5 text-[8px] font-extrabold leading-none text-[#0B0803] uppercase">
              7 DIAS
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              onOpenQuote();
            }}
            className="btn-neon-red hidden cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap shrink-0 xl:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            Solicitar proposta
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#140A0A]/80 text-white transition-colors hover:border-[#FF2020]/70 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/15 bg-[#0B0505]/95 px-4 py-4 backdrop-blur-[18px] lg:hidden">
          <nav aria-label="Menu mobile" className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleAiSitesClick}
              className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 text-sm font-bold text-[#FFE29A] ${
                isAiHighlighted ? 'nav-gold-glow-active' : 'nav-gold-glow'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#F5C451]" aria-hidden="true" />
                Como Ganhar Dinheiro
              </span>
              <span className="rounded bg-[#F5C451] px-2 py-0.5 text-[10px] font-extrabold leading-none text-[#0B0803] uppercase">
                7 DIAS GARANTIA
              </span>
            </button>

            {NAV_LINKS.map((link) => {
              const isActive = !isAiHighlighted && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FF1010] text-white shadow-[0_0_16px_rgba(255,16,16,0.5)]'
                      : 'text-[#C5C5C5] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                playClickSound();
                onOpenQuote();
              }}
              className="btn-neon-red mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
              Solicitar proposta
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
