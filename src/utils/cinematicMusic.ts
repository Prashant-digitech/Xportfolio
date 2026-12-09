"use client";

/**
 * Pure Nature Ambience Engine (Web Audio API, 0 KB external audio):
 * 1. Gentle flowing water stream (pink-filtered noise with slow organic LFO)
 * 2. Soft forest breeze & natural bird chirps (no musical instruments or synth pads)
 */
class CinematicMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeSources: AudioNode[] = [];
  private timers: ReturnType<typeof setInterval>[] = [];
  private isPlaying = false;
  private userMuted = false;

  constructor() {
    if (typeof window !== "undefined") {
      this.userMuted = localStorage.getItem("xportfolio_music") === "off";
    }
  }

  public isUserMuted(): boolean {
    return this.userMuted;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public setUserMuted(muted: boolean): void {
    this.userMuted = muted;
    if (typeof window !== "undefined") {
      localStorage.setItem("xportfolio_music", muted ? "off" : "on");
    }
    if (muted) {
      this.stop();
    } else {
      void this.start();
    }
  }

  public toggle(): boolean {
    this.setUserMuted(!this.userMuted);
    return !this.userMuted;
  }

  public async start(): Promise<boolean> {
    if (typeof window === "undefined" || this.userMuted) return false;
    if (this.isPlaying && this.ctx?.state === "running") return true;

    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
      }

      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }

      if (this.ctx.state !== "running") {
        return false;
      }

      if (!this.isPlaying) {
        this.setupNatureSoundscape();
      }
      return true;
    } catch {
      return false;
    }
  }

  private createPinkNoiseBuffer(ctx: AudioContext, seconds = 4): AudioBuffer {
    const bufferSize = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  private playJungleBirdChirp(): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    try {
      const now = this.ctx.currentTime;
      const baseFreq = 1600 + Math.random() * 900;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.28, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.92, now + 0.22);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.28);
    } catch {}
  }

  private setupNatureSoundscape(): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.55, now + 2.0);
    master.connect(this.ctx.destination);
    this.masterGain = master;
    this.activeSources = [];
    this.timers = [];

    // 1. Flowing Water Stream (pink noise -> warm bandpass + gentle LFO)
    const noiseBuf = this.createPinkNoiseBuffer(this.ctx, 4);
    const waterSrc = this.ctx.createBufferSource();
    waterSrc.buffer = noiseBuf;
    waterSrc.loop = true;

    const waterFilter = this.ctx.createBiquadFilter();
    waterFilter.type = "bandpass";
    waterFilter.frequency.setValueAtTime(520, now);
    waterFilter.Q.setValueAtTime(0.7, now);

    const waterGain = this.ctx.createGain();
    waterGain.gain.setValueAtTime(0.28, now);

    const waterLfo = this.ctx.createOscillator();
    const waterLfoGain = this.ctx.createGain();
    waterLfo.frequency.setValueAtTime(0.16, now);
    waterLfoGain.gain.setValueAtTime(160, now);
    waterLfo.connect(waterLfoGain);
    waterLfoGain.connect(waterFilter.frequency);

    waterSrc.connect(waterFilter);
    waterFilter.connect(waterGain);
    waterGain.connect(master);
    waterSrc.start(now);
    waterLfo.start(now);
    this.activeSources.push(waterSrc, waterLfo);

    // 2. Soft Jungle Canopy Breeze (lowpass rumble)
    const breezeSrc = this.ctx.createBufferSource();
    breezeSrc.buffer = noiseBuf;
    breezeSrc.loop = true;

    const breezeFilter = this.ctx.createBiquadFilter();
    breezeFilter.type = "lowpass";
    breezeFilter.frequency.setValueAtTime(210, now);

    const breezeGain = this.ctx.createGain();
    breezeGain.gain.setValueAtTime(0.18, now);

    breezeSrc.connect(breezeFilter);
    breezeFilter.connect(breezeGain);
    breezeGain.connect(master);
    breezeSrc.start(now);
    this.activeSources.push(breezeSrc);

    this.isPlaying = true;

    // Occasional distant jungle bird chirps every ~3.8s
    const birdTimer = setInterval(() => {
      if (Math.random() > 0.2) {
        this.playJungleBirdChirp();
        if (Math.random() > 0.5) {
          setTimeout(() => this.playJungleBirdChirp(), 240);
        }
      }
    }, 3800);

    this.timers.push(birdTimer);
  }

  public stop(): void {
    this.timers.forEach((t) => clearInterval(t));
    this.timers = [];

    if (this.ctx && this.masterGain) {
      try {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      } catch {}
    }

    const sources = this.activeSources;
    this.activeSources = [];
    this.isPlaying = false;

    setTimeout(() => {
      sources.forEach((node) => {
        try {
          if ("stop" in node && typeof (node as OscillatorNode).stop === "function") {
            (node as OscillatorNode).stop();
          }
          node.disconnect();
        } catch {}
      });
    }, 380);
  }
}

export const cinematicMusic = new CinematicMusicEngine();
