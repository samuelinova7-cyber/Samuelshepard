import { useState } from 'react';
import { Instagram, Mail, MapPin, MessageCircle, Phone, Printer } from 'lucide-react';
import {
  BRAND_LOGO_URL,
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_PHONE_DISPLAY,
  HERO_DEFAULT_WHATSAPP_MESSAGE,
} from '../data/portfolioData';

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <footer className="relative z-10 border-t border-[#FF2020]/50 bg-[#030303] shadow-[0_-8px_30px_rgba(255,16,16,0.12)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              {!logoError && (
                <img
                  src={BRAND_LOGO_URL}
                  alt="Logo Samuel Shepard"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="logo-glow-ring h-12 w-12 rounded-full border border-[#FF2020]/80 object-cover"
                />
              )}
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight text-white">
                  Samuel Shepard
                </p>
                <p className="mt-0.5 text-xs font-bold tracking-[0.18em] text-[#FF2020] uppercase">
                  Marketing Digital
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C5C5C5]">
              Ecossistema Digital Completo para empresas que querem fortalecer sua presença online,
              conquistar clientes e vender mais.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl(HERO_DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Samuel Shepard"
                className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF2020]/45 text-[#FF2020] transition-all hover:border-[#FF2020] hover:bg-[#FF1010]/20 hover:shadow-[0_0_16px_rgba(255,16,16,0.45)]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="#servicos"
                aria-label="Serviços para Instagram"
                className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF2020]/45 text-[#FF2020] transition-all hover:border-[#FF2020] hover:bg-[#FF1010]/20 hover:shadow-[0_0_16px_rgba(255,16,16,0.45)]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label="E-mail de Samuel Shepard"
                className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF2020]/45 text-[#FF2020] transition-all hover:border-[#FF2020] hover:bg-[#FF1010]/20 hover:shadow-[0_0_16px_rgba(255,16,16,0.45)]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="space-y-3 md:col-span-4">
            <p className="text-xs font-bold tracking-[0.14em] text-[#FFC247] uppercase">
              Contato Direto
            </p>
            <div className="flex items-center gap-2.5 text-sm text-[#F1F1F1]">
              <Phone className="h-4 w-4 shrink-0 text-[#FF2020]" aria-hidden="true" />
              <a
                href={buildWhatsAppUrl(HERO_DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FF2020]"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#F1F1F1]">
              <Mail className="h-4 w-4 shrink-0 text-[#FF2020]" aria-hidden="true" />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="transition-colors hover:text-[#FF2020]"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#C5C5C5]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2020]" aria-hidden="true" />
              <span>{CONTACT_LOCATION}</span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 md:col-span-3">
            <div className="space-y-2 text-sm text-[#C5C5C5]">
              <p className="text-xs font-bold tracking-[0.14em] text-[#FFC247] uppercase">
                Navegação
              </p>
              <nav className="flex flex-col gap-1.5">
                <a href="#inicio" className="transition-colors hover:text-white">
                  Início
                </a>
                <a href="#servicos" className="transition-colors hover:text-white">
                  Serviços
                </a>
                <a href="#portfolio" className="transition-colors hover:text-white">
                  Portfólio
                </a>
                <a href="#depoimentos" className="transition-colors hover:text-white">
                  Depoimentos
                </a>
                <a
                  href="#como-ganhar-dinheiro"
                  className="font-semibold text-[#F5C451] transition-colors hover:text-[#FFE29A]"
                >
                  Como Ganhar Dinheiro
                </a>
                <a href="#contato" className="transition-colors hover:text-white">
                  Contato
                </a>
              </nav>
            </div>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="no-print glass-panel inline-flex min-h-[42px] w-fit cursor-pointer items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FF2020] whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5 text-[#FF2020]" aria-hidden="true" />
              Salvar Apresentação (PDF)
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-[#C5C5C5] sm:flex-row sm:items-center">
          <p>© 2026 Samuel Shepard — Marketing Digital. Todos os direitos reservados.</p>
          <p className="text-[#FFC247]">Ecossistema Digital de Vendas</p>
        </div>
      </div>
    </footer>
  );
}
