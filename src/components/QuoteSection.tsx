import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, MessageCircle, Rocket } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  HERO_DEFAULT_WHATSAPP_MESSAGE,
  NEXT_LEVEL_VIDEO_URL,
} from '../data/portfolioData';
import { playSuccessSound } from '../utils/soundEffects';

interface QuoteSectionProps {
  preselectedInterest?: string;
}

const INTEREST_OPTIONS = [
  'Ecossistema Digital Completo (Google + Site + Instagram + Avaliações)',
  'Google Meu Negócio',
  'Site / Página de Vendas',
  'Instagram',
  'Sistema de Avaliações',
];

const SEGMENT_OPTIONS = [
  'Comércio local',
  'Gastronomia / Restaurante / Hamburgueria',
  'Estética Automotiva / Mobilidade',
  'Praia, Turismo ou Esporte',
  'Saúde, clínica ou estética',
  'Outro segmento',
];

export function QuoteSection({ preselectedInterest }: QuoteSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [segment, setSegment] = useState(SEGMENT_OPTIONS[0]);
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [bannerVideoError, setBannerVideoError] = useState(false);

  useEffect(() => {
    if (!preselectedInterest) return;
    const matched = INTEREST_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(preselectedInterest.toLowerCase())
    );
    if (matched) {
      setInterest(matched);
    } else {
      setNotes(
        `Gostaria de solicitar uma proposta inspirada no projeto ${preselectedInterest}.`
      );
    }
    setSubmittedMessage(null);
  }, [preselectedInterest]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage('');

    const trimmedName = name.trim();
    const trimmedCompany = company.trim();
    const trimmedPhone = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMessage('Informe seu nome para preparar a proposta.');
      return;
    }

    if (trimmedCompany.length < 2) {
      setErrorMessage('Informe o nome da sua empresa.');
      return;
    }

    if (trimmedPhone.length < 8) {
      setErrorMessage('Informe um número de WhatsApp válido com DDD.');
      return;
    }

    const lines = [
      'Olá Samuel Shepard! Quero levar minha empresa para o próximo nível e solicitar uma proposta personalizada.',
      '',
      `Nome: ${trimmedName}`,
      `Empresa: ${trimmedCompany}`,
      `Segmento: ${segment}`,
      `WhatsApp: ${phone.trim()}`,
      `Serviço de interesse: ${interest}`,
      notes.trim() ? `Detalhes: ${notes.trim()}` : '',
    ].filter(Boolean);

    playSuccessSound();
    setSubmittedMessage(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contato" className="relative py-14 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-red card-bottom-red-glow relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-60 w-96 -translate-x-1/2 rounded-full bg-[#FF1010]/25 blur-[95px]"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FF2020]/70 bg-[#FF1010]/20 shadow-[0_0_28px_rgba(255,16,16,0.5)]">
                <Rocket className="h-7 w-7 text-[#FF2020]" aria-hidden="true" />
              </div>

              <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                PRONTO PARA LEVAR SEU NEGÓCIO PARA O{' '}
                <span className="text-[#FF2020] red-text-glow">PRÓXIMO NÍVEL?</span>
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F1F1F1]">
                Fale agora mesmo e receba uma proposta personalizada!
              </p>

              <a
                href={buildWhatsAppUrl(HERO_DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neon-red mt-7 inline-flex min-h-[54px] items-center justify-center gap-3 rounded-xl px-8 py-4 text-sm font-extrabold tracking-wide text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap sm:text-base"
              >
                <MessageCircle className="h-5 w-5 text-white" aria-hidden="true" />
                FALAR NO WHATSAPP
                <ArrowRight className="h-5 w-5 text-white" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#FF2020]/50 bg-[#080808] shadow-[0_0_32px_rgba(255,16,16,0.28)]">
                {!bannerVideoError ? (
                  <video
                    src={NEXT_LEVEL_VIDEO_URL}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    onError={() => setBannerVideoError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#190808] to-[#050505] p-6 text-center">
                    <Rocket className="h-10 w-10 text-[#FF2020]" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-extrabold text-white">
                      Samuel Shepard · Marketing Digital
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030303]/45 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#FF2020] uppercase">
                ATENDIMENTO PERSONALIZADO
              </p>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-white">
                Monte o briefing rápido da sua empresa
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C5C5C5]">
                Se preferir enviar os detalhes do seu negócio antes da conversa, preencha os campos
                ao lado para gerar sua mensagem pronta para o WhatsApp.
              </p>
            </div>

            <div className="mt-8 space-y-4 border-t border-white/15 pt-6">
              <div>
                <p className="text-xs font-semibold text-[#FFC247]">WhatsApp de orçamentos</p>
                <a
                  href={buildWhatsAppUrl(HERO_DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm font-medium text-white transition-colors hover:text-[#FF2020]"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#FFC247]">E-mail profissional</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-1 inline-block text-sm font-medium text-white transition-colors hover:text-[#FF2020]"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#FFC247]">Formato de entrega</p>
                <p className="mt-1 text-sm text-[#C5C5C5]">
                  Ecossistema completo ou contratação modular por serviço
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-panel-red rounded-2xl p-6 sm:p-8">
              {!submittedMessage ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="quote-name" className="block text-xs font-semibold text-white">
                        Seu nome
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex: Marcos Oliveira"
                        className="mt-2 w-full rounded-xl border border-white/15 bg-[#080808]/90 px-4 py-3 text-sm text-white placeholder-[#7A7A7A] transition-colors focus:border-[#FF2020] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-company"
                        className="block text-xs font-semibold text-white"
                      >
                        Nome da empresa
                      </label>
                      <input
                        id="quote-company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Ex: Divina Gula"
                        className="mt-2 w-full rounded-xl border border-white/15 bg-[#080808]/90 px-4 py-3 text-sm text-white placeholder-[#7A7A7A] transition-colors focus:border-[#FF2020] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-xs font-semibold text-white"
                      >
                        WhatsApp com DDD
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(82) 99999-9999"
                        className="mt-2 w-full rounded-xl border border-white/15 bg-[#080808]/90 px-4 py-3 text-sm text-white placeholder-[#7A7A7A] transition-colors focus:border-[#FF2020] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-segment"
                        className="block text-xs font-semibold text-white"
                      >
                        Segmento
                      </label>
                      <select
                        id="quote-segment"
                        value={segment}
                        onChange={(e) => setSegment(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-white/15 bg-[#080808]/90 px-4 py-3 text-sm text-white transition-colors focus:border-[#FF2020] focus:outline-none"
                      >
                        {SEGMENT_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-[#080808]">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-interest"
                      className="block text-xs font-semibold text-white"
                    >
                      Solução desejada
                    </label>
                    <select
                      id="quote-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#080808]/90 px-4 py-3 text-sm text-white transition-colors focus:border-[#FF2020] focus:outline-none"
                    >
                      {INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#080808]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quote-notes" className="block text-xs font-semibold text-white">
                      Objetivo ou observações (opcional)
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Conte brevemente sobre sua empresa ou o resultado que deseja alcançar."
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#080808]/90 px-4 py-3 text-sm text-white placeholder-[#7A7A7A] transition-colors focus:border-[#FF2020] focus:outline-none"
                    />
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[#FF2020]/60 bg-[#8B0000]/30 px-4 py-2.5 text-xs font-semibold text-white"
                    >
                      Erro de preenchimento: {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-neon-red inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
                  >
                    <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
                    Solicitar proposta personalizada
                    <ArrowRight className="h-4 w-4 text-white" aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFC247]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Proposta pronta para envio
                      </p>
                      <h4 className="mt-1 font-display text-xl font-bold text-white">
                        Resumo do seu atendimento
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedMessage(null)}
                      className="cursor-pointer text-xs font-semibold text-[#C5C5C5] underline-offset-4 hover:text-white hover:underline"
                    >
                      Editar
                    </button>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-xl border border-white/15 bg-[#080808] p-4 font-sans text-sm leading-relaxed text-[#F1F1F1]">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(submittedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-neon-red inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
                    >
                      <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
                      Falar pelo WhatsApp
                      <ArrowRight className="h-4 w-4 text-white" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="glass-panel inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF2020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#FF2020]" aria-hidden="true" />
                          Copiar resumo
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
