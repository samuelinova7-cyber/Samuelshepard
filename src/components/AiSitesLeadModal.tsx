import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Mail, MessageCircle, Sparkles, User, X } from 'lucide-react';
import {
  AI_SITES_MODAL_IMAGE_URL,
  buildWhatsAppUrl,
} from '../data/portfolioData';
import { playClickSound, playSuccessSound } from '../utils/soundEffects';

interface AiSitesLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToSection: () => void;
}

function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AiSitesLeadModal({
  isOpen,
  onClose,
  onGoToSection,
}: AiSitesLeadModalProps) {
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [gmail, setGmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [imageError, setImageError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 120);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const digitsOnlyPhone = whatsapp.replace(/\D/g, '');
    const trimmedEmail = gmail.trim().toLowerCase();

    if (trimmedName.length < 3 || !trimmedName.includes(' ')) {
      setErrorMsg('Informe seu nome completo para garantir sua vaga.');
      return;
    }

    if (digitsOnlyPhone.length < 10) {
      setErrorMsg('Informe um número de WhatsApp válido com DDD.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMsg('Informe um endereço de Gmail / e-mail válido.');
      return;
    }

    const message = [
      'Olá Samuel Shepard! Quero garantir minha vaga com 7 dias de garantia no método passo a passo para ganhar até R$ 5.000 por mês com AI Sites.',
      '',
      `Nome completo: ${trimmedName}`,
      `WhatsApp: ${whatsapp.trim()}`,
      `Gmail: ${trimmedEmail}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(message);
    playSuccessSound();
    setSubmitted(true);

    // Trigger external WhatsApp link via anchor click without window.open
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 450);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-sites-modal-title"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-5"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="glass-panel-gold relative max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-3xl text-white"
      >
        <button
          type="button"
          onClick={() => {
            playClickSound();
            onClose();
          }}
          aria-label="Fechar janela"
          className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F5C451]/45 bg-[#0B0906]/85 text-[#FFE29A] backdrop-blur-md transition-colors hover:border-[#FFE29A] hover:bg-[#1E170A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080705]">
          {!imageError ? (
            <img
              src={AI_SITES_MODAL_IMAGE_URL}
              alt="Notebook e celular exibindo criação de sites profissionais com IA e faturamento em dourado"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#241A08] via-[#0E0B06] to-[#050505] p-6 text-center">
              <Sparkles className="h-10 w-10 text-[#F5C451]" aria-hidden="true" />
              <p className="mt-2 font-display text-lg font-extrabold text-[#FFE29A]">
                AI Sites · Samuel Shepard
              </p>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0A06] via-[#0D0A06]/35 to-transparent"
          />
        </div>

        <div className="p-5 sm:p-6">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-[#F5C451] uppercase">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FFE29A]" aria-hidden="true" />
            <span>OPORTUNIDADE EXCLUSIVA • 7 DIAS DE GARANTIA</span>
          </p>

          <h2
            id="ai-sites-modal-title"
            className="mt-2.5 font-display text-xl font-extrabold leading-tight tracking-tight text-white sm:text-2xl"
          >
            Transforme seu Celular ou Notebook em uma{' '}
            <span className="text-[#F5C451] gold-text-glow">Máquina de Renda com IA</span>
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-[#D4D0C5] sm:text-sm">
            Aprenda passo a passo como ganhar até <strong>R$ 5.000 por mês</strong> criando e
            vendendo sites profissionais com IA no celular ou notebook — com{' '}
            <strong>7 dias de garantia</strong> e sem programar nada.
          </p>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              window.setTimeout(() => nameInputRef.current?.focus(), 250);
            }}
            className="mt-3.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#F5C451]/45 bg-[#D99A28]/12 px-3 py-2 text-xs font-semibold text-[#FFE29A] transition-colors hover:border-[#FFE29A] hover:bg-[#D99A28]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
          >
            <ChevronDown className="h-4 w-4 shrink-0 animate-bounce text-[#F5C451]" aria-hidden="true" />
            <span>Arraste para baixo para preencher as informações</span>
            <ChevronDown className="h-4 w-4 shrink-0 animate-bounce text-[#F5C451]" aria-hidden="true" />
          </button>

          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
            <div>
              <label
                htmlFor="lead-full-name"
                className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#F1EDE2]"
              >
                <User className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden="true" />
                <span>Nome completo</span>
              </label>
              <input
                ref={nameInputRef}
                id="lead-full-name"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Ex.: Maria Oliveira"
                className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#090806]/90 px-3.5 py-2.5 text-base text-white placeholder:text-[#7E786A] transition-colors focus:border-[#F5C451] focus:outline-none focus:ring-2 focus:ring-[#F5C451]/35 sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="lead-whatsapp"
                className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#F1EDE2]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden="true" />
                <span>Número do WhatsApp</span>
              </label>
              <input
                id="lead-whatsapp"
                type="tel"
                inputMode="numeric"
                required
                autoComplete="tel"
                value={whatsapp}
                onChange={(e) => {
                  setWhatsapp(formatBrazilPhone(e.target.value));
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="(41) 99999-9999"
                className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#090806]/90 px-3.5 py-2.5 text-base text-white placeholder:text-[#7E786A] transition-colors focus:border-[#F5C451] focus:outline-none focus:ring-2 focus:ring-[#F5C451]/35 sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="lead-gmail"
                className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#F1EDE2]"
              >
                <Mail className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden="true" />
                <span>Gmail que mais utiliza</span>
              </label>
              <input
                id="lead-gmail"
                type="email"
                required
                autoComplete="email"
                value={gmail}
                onChange={(e) => {
                  setGmail(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="voce@gmail.com"
                className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#090806]/90 px-3.5 py-2.5 text-base text-white placeholder:text-[#7E786A] transition-colors focus:border-[#F5C451] focus:outline-none focus:ring-2 focus:ring-[#F5C451]/35 sm:text-sm"
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-lg border border-[#FF2020]/50 bg-[#FF1010]/15 px-3 py-2 text-xs font-medium text-[#FFD1D1]"
              >
                {errorMsg}
              </p>
            )}

            {submitted && (
              <p
                role="status"
                className="flex items-center gap-2 rounded-lg border border-[#F5C451]/55 bg-[#D99A28]/15 px-3 py-2 text-xs font-semibold text-[#FFE29A]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Abrindo seu atendimento no WhatsApp...</span>
              </p>
            )}

            <div className="flex flex-col gap-2.5 pt-1.5">
              <button
                type="submit"
                className="btn-gold-metallic inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE29A]"
              >
                <span>Quero Garantir no WhatsApp</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  onGoToSection();
                }}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-xl border border-[#F5C451]/35 bg-[#141008]/75 px-4 py-2.5 text-xs font-semibold text-[#FFE29A] transition-colors hover:border-[#F5C451] hover:bg-[#241B0B]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] sm:text-sm"
              >
                Ir Direto para Como Ganhar Dinheiro
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
