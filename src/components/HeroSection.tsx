import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  MessageCircle,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { HERO_VIDEO_URL, STRATEGIST_PORTRAIT_URL } from '../data/portfolioData';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

const HERO_BENEFITS = [
  { icon: Eye, label: 'Mais visibilidade' },
  { icon: Users, label: 'Mais clientes' },
  { icon: TrendingUp, label: 'Mais vendas' },
];

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [videoError, setVideoError] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#FF2020] uppercase red-text-glow">
                ECOSSISTEMA DIGITAL COMPLETO
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.2rem,4.1vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-white">
                TRANSFORME SUA PRESENÇA ONLINE EM{' '}
                <span className="text-[#FF2020] red-text-glow">MAIS CLIENTES!</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#C5C5C5] sm:text-lg">
                Sites, Google Meu Negócio, Instagram e muito mais, em uma estratégia completa para
                fazer sua empresa vender ainda mais.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="btn-neon-red inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold tracking-wide text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
                  SOLICITAR PROPOSTA
                  <ArrowRight className="h-4 w-4 text-white" aria-hidden="true" />
                </button>

                <a
                  href="#portfolio"
                  className="glass-panel inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-[#F1F1F1] transition-all duration-150 hover:border-[#FF2020]/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap shrink-0"
                >
                  Ver projetos
                  <ArrowUpRight className="h-4 w-4 text-[#FF2020]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {HERO_BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.label}
                    className="glass-panel card-bottom-red-glow flex items-center gap-3 rounded-xl px-4 py-3.5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#FF2020]/40 bg-[#FF1010]/15 shadow-[0_0_14px_rgba(255,16,16,0.3)]">
                      <Icon className="h-4 w-4 text-[#FF2020]" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-semibold text-white whitespace-nowrap">
                      {benefit.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-panel-red relative flex h-full min-h-[440px] flex-col justify-between overflow-hidden rounded-2xl p-4 sm:min-h-[500px] sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[#FF1010]/25 blur-[90px]"
              />

              <div className="relative flex-1 overflow-hidden rounded-xl border border-white/15 bg-[#030303]">
                {!videoError ? (
                  <video
                    src={HERO_VIDEO_URL}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    onError={() => setVideoError(true)}
                    className="h-full min-h-[380px] w-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-gradient-to-br from-[#160808] to-[#050505] p-8 text-center">
                    <Sparkles className="h-12 w-12 text-[#FF2020]" aria-hidden="true" />
                    <p className="mt-4 font-display text-xl font-bold text-white">
                      Samuel Shepard
                    </p>
                    <p className="mt-1 text-sm text-[#C5C5C5]">Marketing Digital</p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030303]/90 via-transparent to-[#030303]/30"
                />

                <div className="glass-panel absolute top-4 right-4 flex items-center gap-2.5 rounded-xl border border-[#FF2020]/50 px-3.5 py-2.5">
                  <svg
                    width="34"
                    height="22"
                    viewBox="0 0 34 22"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path
                      d="M2 19L11 11L18 14L31 3"
                      stroke="#FF2020"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M24 3H31V10"
                      stroke="#FF2020"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div>
                    <p className="font-mono text-sm font-bold text-white tabular-nums">+100</p>
                    <p className="text-[11px] font-medium text-[#C5C5C5]">Clientes atendidos</p>
                  </div>
                </div>

                <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-4">
                  <div className="animate-float glass-panel-red flex items-center gap-3.5 rounded-2xl border border-[#FF2020]/60 p-2.5 pr-4 shadow-[0_12px_32px_rgba(255,16,16,0.35)]">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#FF2020]/70 bg-[#080808] shadow-[0_0_16px_rgba(255,16,16,0.45)] sm:h-20 sm:w-20">
                      {!portraitError ? (
                        <img
                          src={STRATEGIST_PORTRAIT_URL}
                          alt="Samuel Shepard — Estratégia & Posicionamento Digital"
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitError(true)}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#140A0A]">
                          <UserCheck className="h-6 w-6 text-[#FF2020]" aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    <div>
                      <p className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
                        Samuel Shepard
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold tracking-[0.1em] text-[#FFC247] uppercase sm:text-xs">
                        Estratégia &amp; Posicionamento Digital
                      </p>
                    </div>
                  </div>

                  <div className="glass-panel hidden items-center gap-2 rounded-lg border border-[#FFC247]/40 px-3 py-1.5 sm:flex">
                    <Sparkles className="h-3.5 w-3.5 text-[#FFC247]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-white whitespace-nowrap">
                      Foco em Conversão
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
