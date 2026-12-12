import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Gamepad2,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS_LIST, ProjectItem } from '../data/portfolioData';
import { playClickSound, playSuccessSound } from '../utils/soundEffects';

interface ProjectsSectionProps {
  onRequestSimilarProject: (projectTitle: string) => void;
}

const CATEGORIES: Array<'Todos' | ProjectItem['category']> = [
  'Todos',
  'Gastronomia',
  'Construção & Imóveis',
  'Automotivo & Mobilidade',
  'Serviços & Varejo',
  'Praia & Esporte',
];

export function ProjectsSection({ onRequestSimilarProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ProjectItem['category']>(
    'Todos'
  );
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [brokenVideos, setBrokenVideos] = useState<Record<string, boolean>>({});
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const exactScrollRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isFocusedRef = useRef(false);
  const manualPauseUntilRef = useRef(0);

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) => p.category === selectedCategory);

  const shouldLoop = filteredProjects.length > 1;
  const displayedProjects = shouldLoop
    ? [
        ...filteredProjects.map((project) => ({ project, copyIndex: 0 })),
        ...filteredProjects.map((project) => ({ project, copyIndex: 1 })),
      ]
    : filteredProjects.map((project) => ({ project, copyIndex: 0 }));

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  useEffect(() => {
    const container = carouselRef.current;
    if (!container || !shouldLoop) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    exactScrollRef.current = container.scrollLeft;
    let rafId = 0;
    let lastTimestamp = 0;
    const speedPxPerSec = 52;

    const tick = (timestamp: number) => {
      if (!lastTimestamp) {
        lastTimestamp = timestamp;
      }
      const deltaSeconds = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
      lastTimestamp = timestamp;

      const isManualPause = performance.now() < manualPauseUntilRef.current;
      const isPaused =
        isHoveredRef.current ||
        isTouchingRef.current ||
        isFocusedRef.current ||
        Boolean(activeProject) ||
        isManualPause;

      if (!isPaused) {
        const halfScrollWidth = container.scrollWidth / 2;
        if (halfScrollWidth > 0) {
          // Keep fractional accumulator synced if user scrolled manually
          if (Math.abs(container.scrollLeft - exactScrollRef.current) > 3) {
            exactScrollRef.current = container.scrollLeft;
          }

          exactScrollRef.current += speedPxPerSec * deltaSeconds;
          if (exactScrollRef.current >= halfScrollWidth) {
            exactScrollRef.current -= halfScrollWidth;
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
  }, [shouldLoop, selectedCategory, activeProject]);

  const scrollCarousel = (direction: 'left' | 'right') => {
    playClickSound();
    const container = carouselRef.current;
    if (!container) return;

    manualPauseUntilRef.current = performance.now() + 900;
    const distance = Math.max(container.clientWidth * 0.78, 320);

    if (shouldLoop && direction === 'left' && container.scrollLeft < distance) {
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
    <section id="portfolio" className="relative py-14 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#FF2020] uppercase red-text-glow">
              PORTFÓLIO
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              PROJETOS QUE GERAM{' '}
              <span className="text-[#FF2020] red-text-glow">RESULTADOS.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C5C5C5] sm:text-base">
              Navegue pelos segmentos atendidos, confira os projetos publicados ao vivo e explore as
              estruturas desenvolvidas para acelerar vendas.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              aria-label="Projetos anteriores"
              className="glass-panel inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-white transition-all hover:border-[#FF2020]/80 hover:text-[#FF2020] hover:shadow-[0_0_16px_rgba(255,16,16,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              aria-label="Próximos projetos"
              className="glass-panel inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-white transition-all hover:border-[#FF2020]/80 hover:text-[#FF2020] hover:shadow-[0_0_16px_rgba(255,16,16,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar projetos por segmento"
          className="mt-7 inline-flex w-full flex-wrap gap-1.5 rounded-xl border border-white/15 bg-[#100707]/85 p-1.5 backdrop-blur-md sm:w-auto"
        >
          {CATEGORIES.map((category) => {
            const isActive = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  playClickSound();
                  setSelectedCategory(category);
                  exactScrollRef.current = 0;
                  if (carouselRef.current) {
                    carouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
                  }
                }}
                className={`flex-1 cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap shrink-0 sm:flex-initial ${
                  isActive
                    ? 'bg-[#FF1010] text-white shadow-[0_0_16px_rgba(255,16,16,0.55)]'
                    : 'text-[#C5C5C5] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div
          ref={carouselRef}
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
          onFocusCapture={() => {
            isFocusedRef.current = true;
          }}
          onBlurCapture={() => {
            isFocusedRef.current = false;
          }}
          className="mt-8 flex gap-6 overflow-x-auto pb-4 [scrollbar-color:rgba(255,32,32,0.45)_transparent] [scrollbar-width:thin]"
        >
          {displayedProjects.map(({ project, copyIndex }) => {
            const isImageBroken = Boolean(brokenImages[project.id]);
            const isVideoBroken = Boolean(brokenVideos[project.id]);
            const showVideo = Boolean(project.videoUrl && !isVideoBroken);

            return (
              <article
                key={`${project.id}-${copyIndex}`}
                className="glass-panel-red card-bottom-red-glow group flex w-[88vw] shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-4 transition-all duration-200 hover:border-[#FF2020] hover:shadow-[0_0_36px_rgba(255,16,16,0.3)] sm:w-[440px] lg:w-[490px]"
              >
                <div>
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#080808] ${
                      project.glowImage
                        ? 'image-glow-frame border-2 border-[#FFC247]/80'
                        : 'border border-white/10'
                    }`}
                  >
                    {showVideo ? (
                      <video
                        src={project.videoUrl}
                        poster={project.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        onError={() =>
                          setBrokenVideos((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : !isImageBroken ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                          project.glowImage ? 'brightness-105 contrast-105' : ''
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#160808] to-[#050505] p-6 text-center">
                        <Layers className="h-9 w-9 text-[#FF2020]" aria-hidden="true" />
                        <p className="mt-3 font-display text-lg font-bold text-white">
                          {project.title}
                        </p>
                        <p className="mt-1 text-xs text-[#C5C5C5]">{project.segmentLabel}</p>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030303]/70 via-transparent to-transparent"
                    />
                  </div>

                  <div className="mt-5 px-1">
                    <p className="text-xs font-semibold text-[#FF2020]">
                      {project.segmentLabel}{' '}
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>{' '}
                      <span className="text-[#C5C5C5]">{project.category}</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C5C5C5]">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 px-1 pb-1">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => {
                        playSuccessSound();
                        setActiveProject(project);
                      }}
                      className="btn-neon-red inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap"
                    >
                      Conhecer o projeto
                      <ArrowRight className="h-4 w-4 text-white" aria-hidden="true" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playSuccessSound()}
                        className="glass-panel inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#FF2020] hover:text-[#FFC247] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap shrink-0"
                      >
                        Ver site ao vivo
                        <ExternalLink className="h-3.5 w-3.5 text-[#FF2020]" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {project.secondaryLiveUrl && (
                    <a
                      href={project.secondaryLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playSuccessSound()}
                      className="glass-panel inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[#FFC247]/50 bg-[#D99A28]/10 px-4 py-2 text-xs font-bold text-[#FFC247] transition-colors hover:border-[#FFC247] hover:bg-[#D99A28]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC247] whitespace-nowrap"
                    >
                      <Gamepad2 className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
                      {project.secondaryLiveLabel ?? 'Acessar experiência interativa'}
                      <ExternalLink className="h-3.5 w-3.5 text-[#FFC247]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="glass-panel-red relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Fechar detalhes do projeto"
              className="glass-panel absolute top-4 right-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/20 text-white transition-colors hover:border-[#FF2020] hover:text-[#FF2020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="aspect-[4/3] bg-[#080808] lg:col-span-7 lg:aspect-auto">
                {activeProject.videoUrl && !brokenVideos[activeProject.id] ? (
                  <video
                    src={activeProject.videoUrl}
                    poster={activeProject.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                ) : !brokenImages[activeProject.id] ? (
                  <img
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${
                      activeProject.glowImage ? 'image-glow-frame' : ''
                    }`}
                  />
                ) : (
                  <div className="flex h-full min-h-[260px] flex-col items-center justify-center p-8 text-center">
                    <Layers className="h-10 w-10 text-[#FF2020]" aria-hidden="true" />
                    <p className="mt-3 font-display text-xl font-bold">{activeProject.title}</p>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.12em] text-[#FF2020] uppercase">
                    {activeProject.segmentLabel} · {activeProject.category}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#C5C5C5]">{activeProject.scope}</p>

                  <p className="mt-5 text-sm leading-relaxed text-[#F1F1F1]">
                    {activeProject.fullDescription}
                  </p>

                  <div className="mt-6 border-t border-white/15 pt-5">
                    <p className="text-xs font-bold text-white">Canais integrados</p>
                    <p className="mt-1.5 text-sm font-medium text-[#FFC247]">
                      {activeProject.channels.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/15 pt-5">
                    <p className="text-xs font-bold text-white">Destaques estratégicos</p>
                    <ul className="mt-3 space-y-2">
                      {activeProject.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#C5C5C5]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF2020]"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-5">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playSuccessSound()}
                      className="glass-panel inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#FF2020] hover:text-[#FFC247] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
                    >
                      Acessar projeto publicado
                      <ExternalLink className="h-4 w-4 text-[#FF2020]" aria-hidden="true" />
                    </a>
                  )}

                  {activeProject.secondaryLiveUrl && (
                    <a
                      href={activeProject.secondaryLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playSuccessSound()}
                      className="glass-panel inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#FFC247]/55 bg-[#D99A28]/10 px-5 py-2.5 text-xs font-bold text-[#FFC247] transition-colors hover:border-[#FFC247] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC247]"
                    >
                      <Gamepad2 className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
                      {activeProject.secondaryLiveLabel ?? 'Jogar Minigame'}
                      <ExternalLink className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      const projectTitle = activeProject.title;
                      setActiveProject(null);
                      onRequestSimilarProject(projectTitle);
                    }}
                    className="btn-neon-red inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
                  >
                    Solicitar proposta semelhante
                    <ArrowRight className="h-4 w-4 text-white" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
