import { useEffect, useState } from 'react';
import { ArrowRight, Clock, Flame, Hourglass } from 'lucide-react';
import { playSuccessSound } from '../utils/soundEffects';

interface PromoCountdownBarProps {
  onClaimOffer: () => void;
}

const STORAGE_KEY = 'shepard_special_offer_end_ts';
const OFFER_DURATION_MS = 20 * 60 * 1000;

function getOrInitializeEndTimestamp(): number {
  const fallbackEnd = Date.now() + OFFER_DURATION_MS - 1;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0) {
        return parsed;
      }
    }
    window.localStorage.setItem(STORAGE_KEY, String(fallbackEnd));
    return fallbackEnd;
  } catch {
    return fallbackEnd;
  }
}

function formatTimer(totalSeconds: number): string {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function PromoCountdownBar({ onClaimOffer }: PromoCountdownBarProps) {
  const [endTimestamp] = useState<number>(() => getOrInitializeEndTimestamp());
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() =>
    Math.max(0, Math.floor((endTimestamp - Date.now()) / 1000))
  );

  useEffect(() => {
    const updateRemaining = () => {
      const next = Math.max(0, Math.floor((endTimestamp - Date.now()) / 1000));
      setRemainingSeconds(next);
    };

    updateRemaining();
    const intervalId = window.setInterval(updateRemaining, 250);
    return () => window.clearInterval(intervalId);
  }, [endTimestamp]);

  const isExpired = remainingSeconds <= 0;
  const formattedTime = formatTimer(remainingSeconds);

  return (
    <div
      role="region"
      aria-label="Oferta especial por tempo limitado"
      className="border-b border-[#FF2020]/55 bg-[#080303]/90 shadow-[0_8px_28px_rgba(255,16,16,0.2)] backdrop-blur-[18px]"
    >
      <div className="mx-auto max-w-6xl px-3 py-2 sm:px-6 sm:py-2.5 lg:px-8">
        {!isExpired ? (
          <div className="flex flex-wrap items-center justify-between gap-2.5 lg:flex-nowrap lg:gap-5">
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#FF2020]/60 bg-[#FF1010]/20 px-2 py-0.5 text-[10px] font-extrabold tracking-[0.12em] text-[#FF2020] uppercase red-text-glow sm:text-[11px]">
                <Flame className="h-3.5 w-3.5 text-[#FF2020]" aria-hidden="true" />
                ÚLTIMA OPORTUNIDADE!
              </span>

              <p className="hidden truncate text-xs font-medium text-[#F1F1F1] md:block">
                Aproveite esta condição especial para renovar a sua empresa, fortalecer sua
                presença digital e atrair cada vez mais clientes.
              </p>
            </div>

            <div className="flex w-full items-center justify-between gap-2.5 sm:w-auto sm:justify-end sm:gap-3.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.06em] text-[#C5C5C5] uppercase sm:text-[11px]">
                  <Hourglass className="h-3.5 w-3.5 text-[#FFC247]" aria-hidden="true" />
                  <span className="hidden sm:inline">SUA CONDIÇÃO ESPECIAL TERMINA EM:</span>
                  <span className="sm:hidden">TERMINA EM:</span>
                </span>

                <div
                  aria-live="off"
                  className="timer-pulse inline-flex items-center gap-1.5 rounded-lg border border-[#FF2020]/80 bg-[#140606] px-2.5 py-1 text-white"
                >
                  <Clock className="h-3.5 w-3.5 text-[#FF2020]" aria-hidden="true" />
                  <span className="font-mono text-sm font-extrabold tracking-wider text-white tabular-nums sm:text-base">
                    {formattedTime}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSuccessSound();
                  onClaimOffer();
                }}
                className="btn-neon-red inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-extrabold tracking-wide text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] whitespace-nowrap shrink-0 sm:min-h-[38px] sm:px-4 sm:text-xs"
              >
                <Flame className="h-3.5 w-3.5 text-[#FFC247]" aria-hidden="true" />
                <span>QUERO APROVEITAR A OFERTA</span>
                <ArrowRight className="hidden h-3.5 w-3.5 text-white sm:inline" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 py-0.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/20 bg-white/5 px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] text-[#C5C5C5] uppercase">
                <Clock className="h-3.5 w-3.5 text-[#C5C5C5]" aria-hidden="true" />
                CONDIÇÃO ESPECIAL EXPIRADA
              </span>
              <p className="text-xs text-[#C5C5C5]">
                O prazo promocional de 20 minutos foi encerrado. Solicite um orçamento padrão para
                sua empresa.
              </p>
            </div>

            <button
              type="button"
              onClick={onClaimOffer}
              className="btn-neon-red inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold text-white whitespace-nowrap shrink-0"
            >
              Solicitar orçamento
              <ArrowRight className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
