import { useEffect, useRef, useState } from 'react';
import { Award, Handshake, Layers, Users } from 'lucide-react';
import { AUTHORITY_STATS } from '../data/portfolioData';

const STAT_ICONS = [Users, Layers, Award, Handshake];

export function StatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<Record<string, number>>({
    clients: 0,
    pillars: 0,
  });

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setHasAnimated(true);
      setCounts({ clients: 100, pillars: 4 });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const duration = 1100;
          const startTime = performance.now();

          const step = (now: number) => {
            const elapsed = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - elapsed, 3);

            setCounts({
              clients: Math.round(100 * eased),
              pillars: Math.max(1, Math.round(4 * eased)),
            });

            if (elapsed < 1) {
              window.requestAnimationFrame(step);
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} aria-label="Indicadores de autoridade" className="relative py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-red card-bottom-red-glow overflow-hidden rounded-2xl">
          <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-white/15">
            {AUTHORITY_STATS.map((stat, idx) => {
              const Icon = STAT_ICONS[idx] ?? Award;
              const animatedValue =
                stat.numericTarget !== null
                  ? `${stat.prefix}${counts[stat.id] ?? stat.numericTarget}${stat.suffix}`
                  : stat.displayFallback;

              return (
                <div
                  key={stat.id}
                  className="flex flex-col items-start justify-between gap-3 p-6 sm:p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF2020]/50 bg-[#FF1010]/15 shadow-[0_0_16px_rgba(255,16,16,0.32)]">
                    <Icon className="h-5 w-5 text-[#FF2020]" aria-hidden="true" />
                  </div>

                  <div className="mt-2">
                    <p className="font-mono text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                      {hasAnimated ? animatedValue : stat.displayFallback}
                    </p>
                    <p className="mt-1.5 text-sm font-bold text-[#F1F1F1]">{stat.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#C5C5C5]">{stat.sublabel}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
