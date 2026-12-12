let audioCtx: AudioContext | null = null;
let mutedState = false;
let unlockListenersAttached = false;

function createOrGetContext(): AudioContext | null {
  if (typeof window === 'undefined' || mutedState) return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  return audioCtx;
}

function unlockSilentBuffer(ctx: AudioContext): void {
  try {
    const buffer = ctx.createBuffer(1, 1, 22050);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
  } catch {
    // Ignore buffer unlock errors
  }
}

export function initSoundEffects(): () => void {
  if (typeof window === 'undefined') return () => {};

  // Always start with sound active when opening the site
  mutedState = false;

  const tryUnlock = () => {
    if (mutedState) return;
    const ctx = createOrGetContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume()
        .then(() => {
          if (ctx.state === 'running') {
            unlockSilentBuffer(ctx);
          }
        })
        .catch(() => {});
    } else if (ctx.state === 'running') {
      unlockSilentBuffer(ctx);
    }
  };

  // Attempt immediate activation on site open (works when browser policy permits)
  tryUnlock();

  if (!unlockListenersAttached) {
    unlockListenersAttached = true;
    const gestureEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'touchstart',
      'mousedown',
      'keydown',
      'click',
    ];

    const handleFirstGesture = () => {
      tryUnlock();
      if (audioCtx && audioCtx.state === 'running') {
        gestureEvents.forEach((evt) =>
          window.removeEventListener(evt, handleFirstGesture, { capture: true })
        );
        unlockListenersAttached = false;
      }
    };

    gestureEvents.forEach((evt) =>
      window.addEventListener(evt, handleFirstGesture, { capture: true, passive: true })
    );

    return () => {
      gestureEvents.forEach((evt) =>
        window.removeEventListener(evt, handleFirstGesture, { capture: true })
      );
      unlockListenersAttached = false;
    };
  }

  return () => {};
}

function withActiveContext(
  playFn: (ctx: AudioContext) => void,
  waitForResume = false
): void {
  const ctx = createOrGetContext();
  if (!ctx) return;

  if (ctx.state === 'running') {
    playFn(ctx);
    return;
  }

  if (ctx.state === 'suspended') {
    const resumePromise = ctx.resume();
    if (waitForResume) {
      resumePromise
        .then(() => {
          if (!mutedState && ctx.state === 'running') {
            playFn(ctx);
          }
        })
        .catch(() => {});
    } else {
      resumePromise.catch(() => {});
    }
  }
}

export function isSoundMuted(): boolean {
  return mutedState;
}

export function setSoundMuted(nextMuted: boolean): void {
  mutedState = nextMuted;
  if (!nextMuted) {
    const ctx = createOrGetContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }
}

export function playHoverSound(): void {
  withActiveContext((ctx) => {
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.045);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.025, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    } catch {
      // Ignore audio context errors
    }
  }, false);
}

export function playClickSound(): void {
  withActiveContext((ctx) => {
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.exponentialRampToValueAtTime(1080, now + 0.075);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    } catch {
      // Ignore audio context errors
    }
  }, true);
}

export function playPopSound(waitForResume = false): void {
  withActiveContext((ctx) => {
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.038, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.085);
    } catch {
      // Ignore audio context errors
    }
  }, waitForResume);
}

export function playSuccessSound(): void {
  withActiveContext((ctx) => {
    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const start = now + idx * 0.065;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.055, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.15);
      });
    } catch {
      // Ignore audio context errors
    }
  }, true);
}
