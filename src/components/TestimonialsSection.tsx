import { ArrowRight, MapPin, Star } from 'lucide-react';
import { GOOGLE_MARQUEE_CARDS } from '../data/portfolioData';

interface TestimonialsSectionProps {
  onRequestQuote: () => void;
}

export function TestimonialsSection({ onRequestQuote }: TestimonialsSectionProps) {
  const marqueeLoopCards = [...GOOGLE_MARQUEE_CARDS, ...GOOGLE_MARQUEE_CARDS];

  return (
    <section id="depoimentos" className="relative overflow-hidden py-14 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#FF2020] uppercase red-text-glow">
              DEPOIMENTOS &amp; GOOGLE REVIEWS
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              REPUTAÇÃO NO GOOGLE QUE{' '}
              <span className="text-[#FF2020] red-text-glow">GERA CONFIANÇA.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C5C5C5] sm:text-base">
              Confira lado a lado os projetos e empresas posicionadas com o padrão de avaliação 5
              estrelas no Google Meu Negócio e estrutura digital integrada.
            </p>
          </div>

          <button
            type="button"
            onClick={onRequestQuote}
            className="btn-neon-red inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap shrink-0"
          >
            Conhecer meu trabalho
            <ArrowRight className="h-4 w-4 text-white" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative mt-10 w-full overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-12 bg-gradient-to-r from-[#030303] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-12 bg-gradient-to-l from-[#030303] to-transparent sm:w-28"
        />

        <div className="animate-marquee-x gap-6 px-4">
          {marqueeLoopCards.map((card, index) => (
            <article
              key={`${card.id}-${index}`}
              className="glass-panel-red card-bottom-red-glow flex w-[320px] shrink-0 flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-[#FF2020] sm:w-[370px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFC247]/50 bg-[#140A0A] font-display text-xs font-extrabold text-[#FFC247]"
                    >
                      G
                    </span>
                    <div>
                      <p className="text-xs font-bold text-white">{card.businessName}</p>
                      <p className="text-[11px] text-[#C5C5C5]">{card.locationOrSegment}</p>
                    </div>
                  </div>

                  <MapPin className="h-4 w-4 shrink-0 text-[#FF2020]" aria-hidden="true" />
                </div>

                <div
                  className="mt-4 flex items-center gap-1"
                  aria-label="Avaliação 5 estrelas no Google"
                >
                  {[0, 1, 2, 3, 4].map((starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-4 w-4 fill-[#FFC247] text-[#FFC247]"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 font-mono text-xs font-semibold text-[#FFC247] tabular-nums">
                    5.0
                  </span>
                </div>

                <h3 className="mt-3 font-display text-base font-bold leading-snug text-white">
                  {card.highlightTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#C5C5C5] sm:text-sm">
                  {card.commentText}
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-3">
                <p className="text-[11px] font-semibold text-[#F1F1F1]">{card.channelsTag}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
