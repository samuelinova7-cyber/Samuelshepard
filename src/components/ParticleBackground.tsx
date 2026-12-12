import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmplitude: number;
  driftPhase: number;
  driftSpeed: number;
  alpha: number;
  alphaSpeed: number;
  isBrightGold: boolean;
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setupSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupSize();

    const isMobile = width < 768;
    const particleCount = isMobile ? 28 : 62;

    const createParticle = (startRandomY: boolean): Particle => ({
      x: Math.random() * width,
      y: startRandomY ? Math.random() * height : height + Math.random() * 40,
      radius: 0.9 + Math.random() * 2.1,
      speedY: 0.18 + Math.random() * 0.42,
      driftAmplitude: 0.25 + Math.random() * 0.65,
      driftPhase: Math.random() * Math.PI * 2,
      driftSpeed: 0.008 + Math.random() * 0.015,
      alpha: 0.15 + Math.random() * 0.65,
      alphaSpeed: (Math.random() > 0.5 ? 1 : -1) * (0.002 + Math.random() * 0.004),
      isBrightGold: Math.random() > 0.4,
    });

    const particles: Particle[] = Array.from({ length: particleCount }, () =>
      createParticle(true)
    );

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.y -= p.speedY;
          p.driftPhase += p.driftSpeed;
          p.x += Math.sin(p.driftPhase) * p.driftAmplitude * 0.35;
          p.alpha += p.alphaSpeed;

          if (p.alpha <= 0.12 || p.alpha >= 0.88) {
            p.alphaSpeed *= -1;
          }

          if (p.y < -15) {
            particles[i] = createParticle(false);
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }

        const color = p.isBrightGold ? '255, 194, 71' : '217, 154, 40';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${p.alpha.toFixed(2)})`;
        ctx.shadowColor = 'rgba(255, 174, 40, 0.55)';
        ctx.shadowBlur = p.radius * 4.5;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    drawFrame();

    if (!prefersReducedMotion) {
      const render = () => {
        drawFrame();
        animationFrameId = window.requestAnimationFrame(render);
      };
      animationFrameId = window.requestAnimationFrame(render);
    }

    const handleResize = () => {
      setupSize();
      drawFrame();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030303]"
    >
      <div
        className="ambient-red-wave absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full opacity-55 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(255, 16, 16, 0.24) 0%, transparent 70%)',
        }}
      />
      <div
        className="ambient-red-wave absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full opacity-50 blur-[140px]"
        style={{
          animationDelay: '-4s',
          background: 'radial-gradient(circle, rgba(230, 0, 0, 0.22) 0%, transparent 72%)',
        }}
      />
      <div
        className="absolute bottom-[-180px] left-1/4 h-[460px] w-[680px] rounded-full opacity-45 blur-[150px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 0, 0, 0.36) 0%, rgba(255, 16, 16, 0.1) 50%, transparent 75%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
