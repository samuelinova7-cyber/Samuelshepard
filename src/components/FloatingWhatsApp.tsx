import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, HERO_DEFAULT_WHATSAPP_MESSAGE } from '../data/portfolioData';
import { playPopSound, playSuccessSound } from '../utils/soundEffects';

type BubbleStage = 'hidden' | 'greeting' | 'cta';

export function FloatingWhatsApp() {
  const [stage, setStage] = useState<BubbleStage>('hidden');
  const [isHovered, setIsHovered] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(HERO_DEFAULT_WHATSAPP_MESSAGE);

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];

    const schedule = (fn: () => void, delayMs: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, delayMs);
      timers.push(id);
    };

    const runCycle = () => {
      // 1. Show "Olá, tudo bem ?" briefly
      setStage('greeting');
      playPopSound();

      // 2. Hide briefly before second bubble
      schedule(() => {
        setStage('hidden');
      }, 3600);

      // 3. Show "Se quiser fazer orçamento aperta aqui"
      schedule(() => {
        setStage('cta');
        playPopSound();
      }, 4300);

      // 4. Hide both bubbles for a calm rest period
      schedule(() => {
        setStage('hidden');
      }, 8800);

      // 5. Repeat after quiet interval (14 seconds hidden)
      schedule(() => {
        runCycle();
      }, 22800);
    };

    // Initial delay of 1.8s after load so the visitor sees the sequence naturally
    schedule(runCycle, 1800);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const showGreeting = stage === 'greeting' && !isHovered;
  const showCta = stage === 'cta' || isHovered;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="no-print fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6"
    >
      <div className="flex min-h-[40px] flex-col items-end justify-end gap-1.5">
        {showGreeting && (
          <div className="glass-panel rounded-2xl rounded-br-sm border border-white/20 px-3.5 py-2 shadow-[0_6px_22px_rgba(0,0,0,0.65)] transition-all duration-300">
            <p className="text-xs font-semibold text-white">Olá, tudo bem ?</p>
          </div>
        )}

        {showCta && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSuccessSound()}
            className="glass-panel-red rounded-2xl rounded-br-sm border border-[#FF2020]/75 px-3.5 py-2 shadow-[0_0_20px_rgba(255,16,16,0.4)] transition-transform duration-150 hover:scale-[1.03]"
          >
            <p className="text-xs font-bold text-[#FFC247]">
              Se quiser fazer orçamento aperta aqui
            </p>
          </a>
        )}
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playSuccessSound()}
        aria-label="Falar pelo WhatsApp e solicitar orçamento"
        className="btn-neon-red flex h-13 w-13 items-center justify-center rounded-full text-white shadow-[0_0_28px_rgba(255,16,16,0.65)] sm:h-14 sm:w-14"
      >
        <MessageCircle className="h-6 w-6 text-white" aria-hidden="true" />
      </a>
    </div>
  );
}
