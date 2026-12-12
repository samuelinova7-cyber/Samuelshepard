import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { MANIFESTO_IMAGES } from '../data/portfolioData';

export function ManifestoSection() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % MANIFESTO_IMAGES.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev - 1 + MANIFESTO_IMAGES.length) % MANIFESTO_IMAGES.length);
  };

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev + 1) % MANIFESTO_IMAGES.length);
  };

  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-red card-bottom-red-glow rounded-2xl p-7 sm:p-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-[#FF2020] uppercase">
                  VISÃO DE MERCADO
                </p>
                <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-3xl">
                  O mercado mudou. Sua empresa precisa acompanhar{' '}
                  <span className="text-[#FF2020]">essa evolução.</span>
                </h2>

                <figure className="glass-panel mt-6 rounded-xl p-5 sm:p-6">
                  <blockquote className="text-sm leading-relaxed font-medium text-[#F1F1F1] sm:text-base">
                    “Não basta ser bom no que você faz. As pessoas precisam encontrar você,
                    conhecer seu trabalho e entender por que devem escolher sua empresa.”
                  </blockquote>
                  <figcaption className="mt-4 text-xs font-semibold text-[#FFC247]">
                    Samuel Shepard · Marketing Digital
                  </figcaption>
                </figure>
              </div>

              <div className="glass-panel relative mt-6 overflow-hidden rounded-xl border border-[#FF2020]/45">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080808]">
                  {MANIFESTO_IMAGES.map((img, idx) => {
                    const isActive = idx === activeImageIndex;
                    const isBroken = Boolean(brokenImages[idx]);

                    return (
                      <div
                        key={img.src}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                          isActive ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'
                        }`}
                      >
                        {!isBroken ? (
                          <img
                            src={img.src}
                            alt={img.alt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenImages((prev) => ({ ...prev, [idx]: true }))
                            }
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-[#140A0A] p-4 text-center">
                            <Layers className="h-8 w-8 text-[#FF2020]" aria-hidden="true" />
                            <p className="mt-2 text-xs text-[#C5C5C5]">{img.alt}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#030303]/85 via-transparent to-transparent"
                  />

                  <div className="absolute right-3 bottom-3 left-3 z-30 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      {MANIFESTO_IMAGES.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          aria-label={`Exibir imagem ${idx + 1}`}
                          className={`h-2 cursor-pointer rounded-full transition-all ${
                            idx === activeImageIndex
                              ? 'w-6 bg-[#FF2020] shadow-[0_0_10px_rgba(255,32,32,0.8)]'
                              : 'w-2 bg-white/40 hover:bg-white/75'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Imagem anterior"
                        className="glass-panel inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-[#FF2020] hover:text-[#FF2020]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Próxima imagem"
                        className="glass-panel inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-[#FF2020] hover:text-[#FF2020]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 lg:col-span-7">
              <div className="space-y-4 text-sm leading-relaxed text-[#C5C5C5] sm:text-base">
                <p>
                  Hoje, não basta ter um estabelecimento bonito, organizado, oferecer um excelente
                  atendimento e possuir produtos ou serviços de qualidade. É preciso transmitir tudo
                  isso também no ambiente digital.
                </p>
                <p>
                  Muitas vezes, empresas que não oferecem a melhor experiência acabam conquistando
                  mais visibilidade simplesmente porque sabem se posicionar melhor na internet —
                  enquanto excelentes negócios continuam desconhecidos por seus potenciais clientes.
                </p>
                <p className="font-medium text-white">
                  Meu trabalho é construir uma estrutura estratégica para que a qualidade que sua
                  empresa já entrega no mundo físico seja reconhecida e escolhida na internet.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4">
                {[
                  { index: '01', term: 'Posicionamento', detail: 'Clareza de valor' },
                  { index: '02', term: 'Visibilidade', detail: 'Descoberta local' },
                  { index: '03', term: 'Autoridade', detail: 'Confiança imediata' },
                  { index: '04', term: 'Conversão', detail: 'Mais pedidos' },
                ].map((item) => (
                  <div key={item.term} className="glass-panel rounded-xl p-3.5">
                    <span className="font-mono text-xs font-semibold text-[#FF2020] tabular-nums">
                      {item.index}
                    </span>
                    <p className="mt-1 font-display text-sm font-bold text-white">{item.term}</p>
                    <p className="mt-0.5 text-xs text-[#C5C5C5]">{item.detail}</p>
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
