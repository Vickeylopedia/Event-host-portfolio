// Web Audio API Synthesizer for Yoruba Gangan (Talking Drum), Agogo Bell & Oriki Vocal Cadence

class OrikiAudioController {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private currentId: string | null = null;
  private intervalId: number | null = null;
  private stopTimeoutId: number | null = null;
  private onStateChangeCallbacks: Set<(playingId: string | null, progress: number) => void> = new Set();
  private startTime: number = 0;
  private durationMs: number = 14000;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public subscribe(cb: (playingId: string | null, progress: number) => void): () => void {
    this.onStateChangeCallbacks.add(cb);
    return () => {
      this.onStateChangeCallbacks.delete(cb);
    };
  }

  private notify(progress: number = 0) {
    this.onStateChangeCallbacks.forEach((cb) => cb(this.currentId, progress));
  }

  public stop() {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.stopTimeoutId !== null) {
      window.clearTimeout(this.stopTimeoutId);
      this.stopTimeoutId = null;
    }
    this.isPlaying = false;
    this.currentId = null;
    this.notify(0);
  }

  public togglePlay(
    id: string,
    config: {
      baseFreq: number;
      drumPattern: number[];
      bellTempo: number;
    }
  ) {
    if (this.isPlaying && this.currentId === id) {
      this.stop();
      return;
    }

    this.stop();
    const ctx = this.ensureContext();
    this.isPlaying = true;
    this.currentId = id;
    this.startTime = performance.now();
    this.notify(0.02);

    const stepMs = Math.round((60 / config.bellTempo) * 1000 * 0.5);
    let step = 0;

    // Trigger immediate first talking drum phrase
    this.triggerTalkingDrumNote(ctx, config.baseFreq * config.drumPattern[0], config.baseFreq * 1.35, 0.36);
    this.triggerVocalFormantChord(ctx, config.baseFreq);

    this.intervalId = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx) return;

      const elapsed = performance.now() - this.startTime;
      const progress = Math.min(1, elapsed / this.durationMs);
      this.notify(progress);

      const ratio = config.drumPattern[step % config.drumPattern.length];
      const nextRatio = config.drumPattern[(step + 1) % config.drumPattern.length];

      // Talking drum speech-tone glide (Yoruba tonal contour: Low - Mid - High)
      if (step % 2 === 0 || step % 3 === 0) {
        this.triggerTalkingDrumNote(
          ctx,
          config.baseFreq * 0.65 * ratio,
          config.baseFreq * 0.65 * nextRatio,
          step % 4 === 0 ? 0.42 : 0.24
        );
      }

      // Royal Agogo iron bell syncopation
      if (step % 3 === 0 || step % 4 === 1) {
        this.triggerAgogoBell(ctx, step % 2 === 0 ? 880 : 1174.66);
      }

      // Sekere gourd shaker pulse on off-beats
      if (step % 2 === 1) {
        this.triggerSekereShaker(ctx);
      }

      // Warm Oriki vocal formant swell every 8 steps
      if (step % 8 === 0) {
        this.triggerVocalFormantChord(ctx, config.baseFreq * (step % 16 === 0 ? 1 : 1.125));
      }

      step++;
    }, stepMs);

    this.stopTimeoutId = window.setTimeout(() => {
      this.stop();
    }, this.durationMs);
  }

  private triggerTalkingDrumNote(
    ctx: AudioContext,
    startFreq: number,
    endFreq: number,
    duration: number
  ) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    subOsc.type = 'sine';

    // Characteristic Gangan squeeze-tension pitch bend
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration * 0.65);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 0.85, now + duration);

    subOsc.frequency.setValueAtTime(startFreq * 0.5, now);
    subOsc.frequency.exponentialRampToValueAtTime(endFreq * 0.5, now + duration * 0.65);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    subOsc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + duration + 0.02);
    subOsc.stop(now + duration + 0.02);
  }

  private triggerAgogoBell(ctx: AudioContext, freq: number) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    overtone.type = 'triangle';

    osc.frequency.setValueAtTime(freq, now);
    overtone.frequency.setValueAtTime(freq * 2.41, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);

    osc.connect(gain);
    overtone.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 0.24);
    overtone.stop(now + 0.24);
  }

  private triggerSekereShaker(ctx: AudioContext) {
    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.055;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(5200, now);
    filter.Q.setValueAtTime(2.5, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
  }

  private triggerVocalFormantChord(ctx: AudioContext, rootFreq: number) {
    const now = ctx.currentTime;
    const intervals = [1, 1.25, 1.5]; // Warm royal panegyric triad
    intervals.forEach((ratio) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(rootFreq * ratio, now);

      // Formant filter around warm alto vocal range
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(720, now);
      filter.Q.setValueAtTime(4.0, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.035, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.8);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 1.85);
    });
  }
}

export const orikiAudio = new OrikiAudioController();
