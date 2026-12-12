import { useEffect, useState } from 'react';
import { MessageCircle, Star, Volume2, VolumeX, X } from 'lucide-react';
import { LIVE_ACTIVITY_NOTIFICATIONS } from '../data/portfolioData';
import { isSoundMuted, playPopSound, setSoundMuted } from '../utils/soundEffects';

export function ActivityToast() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [muted, setMuted] = useState(() => isSoundMuted());

  useEffect(() => {
    if (dismissed) return;

    let cancelled = false;
    const timers: number[] = [];

    const schedule = (fn: () => void, delayMs: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, delayMs);
      timers.push(id);
    };

    const runCycle = (index: number) => {
      setCurrentIndex(index);
      setVisible(true);
      playPopSound();

      // Show notification for 5.5s, then hide for a 12s calm interval
      schedule(() => {
        setVisible(false);
      }, 5500);

      schedule(() => {
        const nextIndex = (index + 1) % LIVE_ACTIVITY_NOTIFICATIONS.length;
        runCycle(nextIndex);
      }, 17500);
    };

    // Initial delay of 4s so both mobile and desktop visitors see notifications naturally
    schedule(() => runCycle(0), 4000);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [dismissed]);

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    setSoundMuted(nextMuted);
    if (!nextMuted) {
      playPopSound(true);
    }
  };

  const currentNotification = LIVE_ACTIVITY_NOTIFICATIONS[currentIndex];

  return (
    <div className="no-print fixed bottom-4 left-3 z-30 flex flex-col-reverse items-start gap-2 sm:bottom-6 sm:left-6 sm:flex-row sm:items-end sm:gap-2.5">
      <button
        type="button"
        onClick={handleToggleMute}
        aria-label={muted ? 'Ativar efeitos sonoros' : 'Silenciar efeitos sonoros'}
        title={muted ? 'Ativar sons de minigame' : 'Silenciar sons de minigame'}
        className="glass-panel inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#FF2020] hover:text-[#FFC247] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
      >
        {muted ? (
          <VolumeX className="h-4 w-4 text-[#C5C5C5]" />
        ) : (
          <Volume2 className="h-4 w-4 text-[#FFC247]" />
        )}
      </button>

      {visible && !dismissed && (
        <div
          role="status"
          aria-live="polite"
          className="glass-panel-red flex w-[220px] max-w-[calc(100vw-6.5rem)] items-start gap-2.5 rounded-2xl border border-[#FF2020]/60 p-2.5 shadow-[0_0_24px_rgba(255,16,16,0.28)] sm:w-[295px] sm:max-w-[295px] sm:gap-3 sm:p-3.5"
        >
          <div
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border sm:h-9 sm:w-9 ${
              currentNotification.type === 'google'
                ? 'border-[#FFC247]/60 bg-[#D99A28]/15'
                : 'border-[#FF2020]/60 bg-[#FF1010]/15'
            }`}
          >
            {currentNotification.type === 'google' ? (
              <Star className="h-3.5 w-3.5 fill-[#FFC247] text-[#FFC247] sm:h-4 sm:w-4" aria-hidden="true" />
            ) : (
              <MessageCircle className="h-3.5 w-3.5 text-[#FF2020] sm:h-4 sm:w-4" aria-hidden="true" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-1.5">
              <p className="text-[11px] font-bold leading-snug text-white sm:text-xs">
                {currentNotification.title}
              </p>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Fechar notificação"
                className="cursor-pointer text-[#C5C5C5] transition-colors hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-0.5 text-[10px] leading-snug text-[#C5C5C5] sm:mt-1 sm:text-[11px]">
              {currentNotification.subtitle}
            </p>
            <p className="mt-0.5 text-[10px] font-semibold text-[#FFC247] sm:mt-1">
              {currentNotification.timeAgo}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
