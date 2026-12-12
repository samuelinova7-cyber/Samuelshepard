import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_LOGO_URL } from '../data/portfolioData';

interface NavbarProps {
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'servicos', label: 'Serviços', href: '#servicos' },
  { id: 'portfolio', label: 'Portfólio', href: '#portfolio' },
  { id: 'depoimentos', label: 'Depoimentos', href: '#depoimentos' },
  { id: 'contato', label: 'Contato', href: '#contato' },
];

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);

    const updateActiveOnScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'inicio';

      for (const id of sectionIds) {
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
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-[#0A0505]/75 shadow-[0_6px_28px_rgba(255,16,16,0.12)] backdrop-blur-[18px]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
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
          className="hidden items-center gap-1.5 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#FF1010] text-white shadow-[0_0_18px_rgba(255,16,16,0.6)]'
                    : 'text-[#C5C5C5] hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="btn-neon-red hidden cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            Solicitar proposta
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#140A0A]/80 text-white transition-colors hover:border-[#FF2020]/70 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/15 bg-[#0B0505]/95 px-4 py-4 backdrop-blur-[18px] md:hidden">
          <nav aria-label="Menu mobile" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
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
