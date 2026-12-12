import { useState } from 'react';
import { ArrowRight, Check, Globe, Instagram, MapPin, Star } from 'lucide-react';
import { ECOSYSTEM_JOURNEYS, SERVICES_ECOSYSTEM } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, typeof MapPin> = {
  'google-meu-negocio': MapPin,
  instagram: Instagram,
  'site-pagina-de-vendas': Globe,
  'sistema-de-avaliacoes': Star,
};

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [activeJourneyId, setActiveJourneyId] = useState<'google' | 'instagram'>('google');
  const [brokenVideos, setBrokenVideos] = useState<Record<string, boolean>>({});

  const activeJourney =
    ECOSYSTEM_JOURNEYS.find((j) => j.id === activeJourneyId) ?? ECOSYSTEM_JOURNEYS[0];

  return (
    <section id="servicos" className="relative py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-red rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#FF2020] uppercase red-text-glow">
                NOSSOS SERVIÇOS
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                UM ECOSSISTEMA DIGITAL{' '}
                <span className="text-[#FF2020] red-text-glow">COMPLETO.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#C5C5C5]">
              Cada canal cumpre uma função estratégica para atrair, construir confiança e direcionar
              clientes prontos para fechar negócio com sua empresa.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_ECOSYSTEM.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? Globe;
              const isGoldStar = service.id === 'sistema-de-avaliacoes';
              const isVideoBroken = Boolean(brokenVideos[service.id]);

              return (
                <article
                  key={service.id}
                  className="glass-panel card-bottom-red-glow group flex flex-col justify-between rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#FF2020]/75 hover:shadow-[0_0_28px_rgba(255,16,16,0.28)]"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 bg-[#080808] shadow-[0_0_18px_rgba(255,16,16,0.18)]">
                      {!isVideoBroken ? (
                        <video
                          src={service.videoUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          onError={() =>
                            setBrokenVideos((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#160808] to-[#050505]">
                          <Icon
                            className={`h-9 w-9 ${isGoldStar ? 'text-[#FFC247]' : 'text-[#FF2020]'}`}
                            aria-hidden="true"
                          />
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030303]/75 via-transparent to-transparent"
                      />
                    </div>

                    <div className="mt-5 flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          isGoldStar
                            ? 'border-[#FFC247]/50 bg-[#D99A28]/15 shadow-[0_0_16px_rgba(255,174,40,0.3)]'
                            : 'border-[#FF2020]/50 bg-[#FF1010]/15 shadow-[0_0_16px_rgba(255,16,16,0.3)]'
                        }`}
                      >
                        <Icon
                          className={`h-5 w-5 ${isGoldStar ? 'text-[#FFC247]' : 'text-[#FF2020]'}`}
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-display text-base font-bold leading-snug tracking-tight text-white">
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#C5C5C5]">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {service.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#F1F1F1]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF2020]"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service.title)}
                    className="btn-neon-red mt-6 inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap"
                  >
                    Conhecer serviço
                    <ArrowRight className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-white/15 bg-[#080808]/70 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-[#FF2020] uppercase">
                  METODOLOGIA SAMUEL SHEPARD · ATRAIR · CONECTAR · CONVERTER
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                  Como as estruturas trabalham juntas na prática
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Simular jornada do cliente no ecossistema"
                className="inline-flex w-full flex-wrap gap-1.5 rounded-xl border border-white/15 bg-[#100707] p-1 sm:w-auto"
              >
                {ECOSYSTEM_JOURNEYS.map((journey) => {
                  const isActive = journey.id === activeJourneyId;
                  return (
                    <button
                      key={journey.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveJourneyId(journey.id)}
                      className={`flex-1 cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap shrink-0 sm:flex-initial ${
                        isActive
                          ? 'bg-[#FF1010] text-white shadow-[0_0_16px_rgba(255,16,16,0.55)]'
                          : 'text-[#C5C5C5] hover:text-white'
                      }`}
                    >
                      {journey.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-5 text-sm font-medium text-[#F1F1F1]">{activeJourney.summary}</p>

            <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="glass-panel-red relative h-full min-h-[220px] overflow-hidden rounded-xl border border-[#FF2020]/50 bg-[#050505]">
                  {!brokenVideos[`journey-${activeJourney.id}`] ? (
                    <video
                      key={activeJourney.id}
                      src={activeJourney.videoUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      onError={() =>
                        setBrokenVideos((prev) => ({
                          ...prev,
                          [`journey-${activeJourney.id}`]: true,
                        }))
                      }
                      className="h-full w-full object-cover lg:h-full"
                    />
                  ) : (
                    <div className="flex h-full min-h-[220px] flex-col items-center justify-center p-6 text-center">
                      <Globe className="h-8 w-8 text-[#FF2020]" aria-hidden="true" />
                      <p className="mt-2 font-display text-sm font-bold text-white">
                        {activeJourney.label}
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030303]/70 via-transparent to-transparent"
                  />
                  <div className="absolute right-3 bottom-3 left-3">
                    <span className="text-xs font-semibold text-[#FFC247]">
                      {activeJourney.label}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {activeJourney.steps.map((item) => (
                  <div
                    key={item.step}
                    className="glass-panel rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#FF2020] tabular-nums">
                        {item.step}
                      </span>
                      <span className="text-[11px] font-medium text-[#FFC247]">
                        {item.channel}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-sm font-bold text-white">{item.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#C5C5C5]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
