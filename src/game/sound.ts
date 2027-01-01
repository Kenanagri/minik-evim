import type { PetSpecies } from './types';

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  endFreq?: number,
  delay = 0
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const sound = {
  pop(muted: boolean) {
    if (muted) return;
    playTone(520, 0.08, 'sine', 0.07, 760);
  },
  place(muted: boolean) {
    if (muted) return;
    playTone(340, 0.09, 'triangle', 0.09, 260);
    playTone(520, 0.07, 'sine', 0.05, 640, 0.04);
  },
  trash(muted: boolean) {
    if (muted) return;
    playTone(380, 0.14, 'triangle', 0.07, 160);
  },
  sparkle(muted: boolean) {
    if (muted) return;
    playTone(660, 0.09, 'sine', 0.06, 780, 0);
    playTone(880, 0.11, 'sine', 0.06, 1040, 0.06);
    playTone(1174, 0.14, 'sine', 0.05, 1320, 0.12);
  },
  step(muted: boolean) {
    if (muted) return;
    playTone(180 + Math.random() * 50, 0.04, 'triangle', 0.03, 120);
  },
  tvClick(muted: boolean) {
    if (muted) return;
    playTone(440, 0.06, 'square', 0.035, 620);
  },
  lampToggle(muted: boolean, isOn: boolean) {
    if (muted) return;
    if (isOn) {
      playTone(540, 0.09, 'sine', 0.05, 820);
    } else {
      playTone(540, 0.09, 'sine', 0.05, 340);
    }
  },
  eat(muted: boolean, isDrink = false) {
    if (muted) return;
    if (isDrink) {
      playTone(320, 0.08, 'sine', 0.07, 560, 0);
      playTone(380, 0.08, 'sine', 0.06, 620, 0.12);
    } else {
      playTone(260, 0.06, 'sawtooth', 0.04, 150, 0);
      playTone(310, 0.06, 'triangle', 0.06, 180, 0.1);
      playTone(520, 0.08, 'sine', 0.05, 680, 0.2);
    }
  },
  sleep(muted: boolean) {
    if (muted) return;
    playTone(523, 0.22, 'sine', 0.05, 494, 0);
    playTone(392, 0.26, 'sine', 0.05, 349, 0.18);
  },
  pet(muted: boolean, species: PetSpecies) {
    if (muted) return;
    switch (species) {
      case 'dog':
        playTone(310, 0.09, 'sawtooth', 0.055, 220, 0);
        playTone(380, 0.11, 'sawtooth', 0.05, 270, 0.12);
        break;
      case 'cat':
        playTone(520, 0.18, 'sine', 0.06, 780, 0);
        playTone(780, 0.22, 'sine', 0.05, 460, 0.16);
        break;
      case 'bird':
        playTone(1240, 0.07, 'sine', 0.05, 1680, 0);
        playTone(1480, 0.08, 'sine', 0.05, 1920, 0.09);
        playTone(1640, 0.09, 'sine', 0.045, 2100, 0.18);
        break;
      case 'hamster':
        playTone(1040, 0.06, 'triangle', 0.05, 1340, 0);
        playTone(1180, 0.06, 'triangle', 0.045, 1460, 0.08);
        break;
      case 'fish':
        playTone(380, 0.1, 'sine', 0.06, 780, 0);
        playTone(540, 0.09, 'sine', 0.05, 960, 0.1);
        break;
      case 'rabbit':
        playTone(460, 0.07, 'triangle', 0.05, 620, 0);
        playTone(620, 0.08, 'sine', 0.045, 760, 0.08);
        break;
      case 'goat':
        playTone(330, 0.14, 'sawtooth', 0.04, 370, 0);
        playTone(370, 0.12, 'sawtooth', 0.04, 310, 0.09);
        playTone(330, 0.12, 'sawtooth', 0.035, 290, 0.18);
        break;
    }
  },
};
