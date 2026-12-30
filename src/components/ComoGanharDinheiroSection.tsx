import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Palette,
  Play,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  AI_SITES_BENEFITS,
  AI_SITES_MODAL_IMAGE_URL,
  AI_SITES_SCHEDULE,
  AI_SITES_SOCIAL_PROOF_IMAGES,
  AI_SITES_VIDEO_URL,
} from '../data/portfolioData';
import { playClickSound, playSuccessSound } from '../utils/soundEffects';

interface ComoGanharDinheiroSectionProps {
  onOpenLeadModal: () => void;
}

const BENEFIT_ICONS = {
  'zero-codigo': Code2,
  'design-que-vende': Palette,
  'fechar-clientes': TrendingUp,
} as const;

export function ComoGanharDinheiroSection({
  onOpenLeadModal,
}: ComoGanharDinheiroSectionProps) {
  const [videoError, setVideoError] = useState(false);
  const [brokenProofs, setBrokenProofs] = useState<Record<string, boolean>>({});
  const [zoomedProof, setZoomedProof] = useState<{ src: string; alt: string } | null>(null);

  const proofTrackRef = useRef<HTMLDivElement | null>(null);
  const exactScrollRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isTouchingRef = useRef(false);
  const manualPauseUntilRef = useRef(0);

  const loopedProofs = [
    ...AI_SITES_SOCIAL_PROOF_IMAGES.map((item) => ({ item, copyIndex: 0 })),
    ...AI_SITES_SOCIAL_PROOF_IMAGES.map((item) => ({ item, copyIndex: 1 })),
  ];

  useEffect(() => {
    if (!zoomedProof) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setZoomedProof(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedProof]);

  useEffect(() => {
    const container = proofTrackRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    exactScrollRef.current = container.scrollLeft;
    let rafId = 0;
    let lastTimestamp = 0;
    const speedPxPerSec = 48;

    const tick = (timestamp: number) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const deltaSeconds = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
      lastTimestamp = timestamp;

      const isPaused =
        isHoveredRef.current ||
        isTouchingRef.current ||
        Boolean(zoomedProof) ||
        performance.now() < manualPauseUntilRef.current;

      if (!isPaused) {
        const halfWidth = container.scrollWidth / 2;
        if (halfWidth > 0) {
          if (Math.abs(container.scrollLeft - exactScrollRef.current) > 3) {
            exactScrollRef.current = container.scrollLeft;
          }
          exactScrollRef.current += speedPxPerSec * deltaSeconds;
          if (exactScrollRef.current >= halfWidth) {
            exactScrollRef.current -= halfWidth;
          }
          container.scrollLeft = exactScrollRef.current;
        }
      } else {
        exactScrollRef.current = container.scrollLeft;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [zoomedProof]);

  const scrollProofTrack = (direction: 'left' | 'right') => {
    playClickSound();
    const container = proofTrackRef.current;
    if (!container) return;

    manualPauseUntilRef.current = performance.now() + 900;
    const distance = Math.max(container.clientWidth * 0.65, 280);

    if (direction === 'left' && container.scrollLeft < distance) {
      const halfWidth = container.scrollWidth / 2;
      if (halfWidth > 0) {
        container.scrollLeft += halfWidth;
        exactScrollRef.current = container.scrollLeft;
      }
    }

    container.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="como-ganhar-dinheiro"
      className="relative overflow-x-clip border-y border-[#F5C451]/30 bg-gradient-to-b from-[#070604] via-[#0B0905] to-[#050403] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[760px] max-w-[95vw] -translate-x-1/2 rounded-full bg-[#D99A28]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-64 w-64 rounded-full bg-[#F5C451]/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero Split */}
        <div className="glass-panel-gold rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col items-start lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#F5C451]/50 bg-[#D99A28]/15 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#FFE29A] uppercase">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
                <span>OPORTUNIDADE EXCLUSIVA • 7 DIAS DE GARANTIA</span>
              </p>

              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                Transforme IA em Lucro:{' '}
                <span className="text-[#F5C451] gold-text-glow">
                  Crie e Venda Sites Profissionais em Tempo Recorde
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#DAD4C6] sm:text-base">
                Método simples, fácil e rápido <strong>passo a passo</strong> para você aprender a
                ganhar até <strong>R$ 5.000 por mês</strong> criando e vendendo sites com
                inteligência artificial no celular ou notebook — com{' '}
                <strong>7 dias de garantia</strong> e zero código.
              </p>

              <button
                type="button"
                onClick={() => {
                  playSuccessSound();
                  onOpenLeadModal();
                }}
                className="btn-gold-metallic mt-7 inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-extrabold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE29A] sm:w-auto sm:text-base"
              >
                <span>Quero Garantir Minha Vaga</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>

              <p className="mt-3 text-xs font-medium text-[#BDB6A5]">
                Acesso imediato • Vagas limitadas para manter o suporte.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="gold-frame-glow relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#F5C451]/60 bg-[#080705]">
                {!videoError ? (
                  <video
                    src={AI_SITES_VIDEO_URL}
                    poster={AI_SITES_MODAL_IMAGE_URL}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    onError={() => setVideoError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#231908] to-[#080705] p-6 text-center">
                    <Play className="h-10 w-10 text-[#F5C451]" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-bold text-white">
                      7 Dias de Garantia · AI Sites
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080705]/45 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3 Cards Lado a Lado */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {AI_SITES_BENEFITS.map((benefit) => {
            const Icon = BENEFIT_ICONS[benefit.id as keyof typeof BENEFIT_ICONS] ?? Sparkles;
            return (
              <article
                key={benefit.id}
                className="flex flex-col justify-between rounded-2xl border border-[#F5C451]/30 bg-[#120F0A]/80 p-6 backdrop-blur-md transition-colors duration-200 hover:border-[#F5C451]/75"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5C451]/45 bg-[#D99A28]/15 text-[#FFE29A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#F5C451]/80 tabular-nums">
                      {benefit.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#CFC9BA]">
                    {benefit.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Cronograma 7 Dias */}
        <div className="mt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-[#F5C451] uppercase">
              Cronograma 7 Dias · Passo a Passo
            </p>
            <h3 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Do zero à sua primeira venda em uma semana
            </h3>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AI_SITES_SCHEDULE.map((phase) => (
              <article
                key={phase.id}
                className="rounded-2xl border border-white/15 bg-[#0F0C08]/85 p-5 backdrop-blur-md transition-all duration-200 hover:border-[#F5C451]/65"
              >
                <p className="font-mono text-xs font-semibold tracking-wider text-[#F5C451] uppercase tabular-nums">
                  {phase.days}
                </p>
                <h4 className="mt-2 font-display text-lg font-bold text-white">{phase.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#CFC9BA] sm:text-sm">
                  {phase.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Prova Social / Depoimentos lado a lado andando automaticamente */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#F5C451] uppercase">
                Prova Social Real · AI Sites
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Resultados de quem já está criando e vendendo sites com IA
              </h3>
              <p className="mt-2 max-w-xl text-sm text-[#CFC9BA]">
                Deslize ou toque em qualquer print para ampliar os relatos em tela cheia.
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => scrollProofTrack('left')}
                aria-label="Depoimentos anteriores"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#F5C451]/35 bg-[#120F0A]/90 text-[#FFE29A] transition-colors hover:border-[#F5C451] hover:bg-[#241C0C]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollProofTrack('right')}
                aria-label="Próximos depoimentos"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#F5C451]/35 bg-[#120F0A]/90 text-[#FFE29A] transition-colors hover:border-[#F5C451] hover:bg-[#241C0C]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="relative mt-7 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-8 bg-gradient-to-r from-[#090704] to-transparent sm:w-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-8 bg-gradient-to-l from-[#090704] to-transparent sm:w-20"
            />

            <div
              ref={proofTrackRef}
              onMouseEnter={() => {
                isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveredRef.current = false;
              }}
              onTouchStart={() => {
                isTouchingRef.current = true;
              }}
              onTouchEnd={() => {
                isTouchingRef.current = false;
                manualPauseUntilRef.current = performance.now() + 1400;
              }}
              className="flex gap-5 overflow-x-auto pb-4 [scrollbar-color:rgba(245,196,81,0.45)_transparent] [scrollbar-width:thin]"
            >
              {loopedProofs.map(({ item, copyIndex }) => {
                const isBroken = Boolean(brokenProofs[item.id]);
                return (
                  <button
                    key={`${item.id}-${copyIndex}`}
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setZoomedProof({ src: item.src, alt: item.alt });
                    }}
                    className="group relative h-[380px] w-[240px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[#F5C451]/40 bg-[#0A0805] p-2 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#FFE29A] hover:shadow-[0_0_26px_rgba(245,196,81,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] sm:h-[430px] sm:w-[270px]"
                  >
                    {!isBroken ? (
                      <img
                        src={item.src}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setBrokenProofs((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full rounded-xl bg-[#050403] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#231908] to-[#080705] p-4 text-center">
                        <Sparkles className="h-7 w-7 text-[#F5C451]" aria-hidden="true" />
                        <p className="mt-2 text-xs font-semibold text-[#FFE29A]">
                          Resultado real · AI Sites
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Fechamento */}
        <div className="glass-panel-gold mt-14 flex flex-col items-center rounded-3xl px-6 py-10 text-center sm:px-10 sm:py-12">
          <p className="text-xs font-bold tracking-[0.18em] text-[#F5C451] uppercase">
            Próximo Passo · Samuel Shepard
          </p>
          <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            A próxima venda de site pode ser{' '}
            <span className="text-[#F5C451] gold-text-glow">sua.</span>
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D8D2C4] sm:text-base">
            Comece hoje o passo a passo com <strong>7 dias de garantia</strong> e descubra como
            ganhar até <strong>R$ 5.000 por mês</strong> transformando seu celular ou notebook em
            uma fonte de renda com AI Sites.
          </p>
          <button
            type="button"
            onClick={() => {
              playSuccessSound();
              onOpenLeadModal();
            }}
            className="btn-gold-metallic mt-7 inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl px-8 py-3.5 text-sm font-extrabold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE29A] sm:w-auto sm:text-base"
          >
            <span>Fazer Inscrição e Garantir Vaga</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      {zoomedProof && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualizar print de depoimento"
          onClick={() => setZoomedProof(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-lg overflow-hidden rounded-2xl border border-[#F5C451]/60 bg-[#0A0805] p-2 shadow-[0_0_40px_rgba(245,196,81,0.3)]"
          >
            <button
              type="button"
              onClick={() => setZoomedProof(null)}
              aria-label="Fechar imagem ampliada"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F5C451]/60 bg-[#0B0906]/90 text-[#FFE29A] transition-colors hover:bg-[#231B0B]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomedProof.src}
              alt={zoomedProof.alt}
              referrerPolicy="no-referrer"
              className="max-h-[84vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
