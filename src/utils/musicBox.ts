// Gentle sparkling music-box synthesizer using Web Audio API (no external audio URLs)

interface NoteStep {
  freq: number;
  beats: number;
}

// Frequencies in Hz for a sweet bright music-box register (C5 to C6)
const NOTE = {
  REST: 0,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  Bb5: 932.33,
  B5: 987.77,
  C6: 1046.5,
  D6: 1174.66,
};

export const HAPPY_BIRTHDAY_MELODY: NoteStep[] = [
  { freq: NOTE.G5, beats: 0.75 },
  { freq: NOTE.G5, beats: 0.25 },
  { freq: NOTE.A5, beats: 1 },
  { freq: NOTE.G5, beats: 1 },
  { freq: NOTE.C6, beats: 1 },
  { freq: NOTE.B5, beats: 2 },

  { freq: NOTE.G5, beats: 0.75 },
  { freq: NOTE.G5, beats: 0.25 },
  { freq: NOTE.A5, beats: 1 },
  { freq: NOTE.G5, beats: 1 },
  { freq: NOTE.D6, beats: 1 },
  { freq: NOTE.C6, beats: 2 },

  { freq: NOTE.G5, beats: 0.75 },
  { freq: NOTE.G5, beats: 0.25 },
  { freq: NOTE.G5 * 2, beats: 1 },
  { freq: NOTE.E5 * 2, beats: 1 },
  { freq: NOTE.C6, beats: 1 },
  { freq: NOTE.B5, beats: 1 },
  { freq: NOTE.A5, beats: 1.5 },

  { freq: NOTE.F5 * 2, beats: 0.75 },
  { freq: NOTE.F5 * 2, beats: 0.25 },
  { freq: NOTE.E5 * 2, beats: 1 },
  { freq: NOTE.C6, beats: 1 },
  { freq: NOTE.D6, beats: 1 },
  { freq: NOTE.C6, beats: 2.5 },
];

export const COZY_CHIME_MELODY: NoteStep[] = [
  { freq: NOTE.C5, beats: 1 },
  { freq: NOTE.E5, beats: 1 },
  { freq: NOTE.G5, beats: 1 },
  { freq: NOTE.B5, beats: 1 },
  { freq: NOTE.A5, beats: 1 },
  { freq: NOTE.G5, beats: 1 },
  { freq: NOTE.E5, beats: 2 },

  { freq: NOTE.F5, beats: 1 },
  { freq: NOTE.A5, beats: 1 },
  { freq: NOTE.C6, beats: 1 },
  { freq: NOTE.G5, beats: 1 },
  { freq: NOTE.E5, beats: 1 },
  { freq: NOTE.D5, beats: 1 },
  { freq: NOTE.C5, beats: 2 },
];

export class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private isPlaying = false;
  private onStopCallback?: () => void;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, startOffset: number, duration: number): void {
    if (!freq || !this.ctx) return;
    const now = this.ctx.currentTime + startOffset;

    // Soft music-box bell oscillator + delicate harmonic overtone
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const hGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(duration * 1.4, 0.55));

    hGain.gain.setValueAtTime(0.0001, now);
    hGain.gain.exponentialRampToValueAtTime(0.025, now + 0.01);
    hGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    osc.connect(gain);
    harmonic.connect(hGain);
    gain.connect(this.ctx.destination);
    hGain.connect(this.ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + Math.max(duration * 1.5, 0.65));
    harmonic.stop(now + 0.35);
  }

  play(melody: NoteStep[], tempoBpm: number, onStop?: () => void): void {
    this.stop();
    this.onStopCallback = onStop;
    this.isPlaying = true;
    const ctx = this.ensureContext();
    const beatSec = 60 / tempoBpm;

    let offset = 0.05;
    melody.forEach((step) => {
      const dur = step.beats * beatSec;
      this.playTone(step.freq, offset, dur);
      offset += dur;
    });

    // Trigger stop callback cleanly when melody finishes
    this.timer = window.setTimeout(() => {
      if (this.isPlaying && ctx) {
        this.isPlaying = false;
        this.onStopCallback?.();
      }
    }, offset * 1000 + 350);
  }

  playSparkleChime(): void {
    const ctx = this.ensureContext();
    const notes = [NOTE.C6, NOTE.E5 * 2, NOTE.G5 * 2];
    notes.forEach((f, idx) => {
      this.playTone(f, idx * 0.07, 0.35);
    });
    void ctx;
  }

  stop(): void {
    this.isPlaying = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
