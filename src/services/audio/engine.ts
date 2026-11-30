"use client";

/**
 * Procedural sound design. Everything is synthesised in real time with the Web Audio
 * API: there are no audio files and no material from the films' soundtracks.
 *
 * The engine is created lazily on the first explicit user gesture (the sound toggle)
 * and every ambience change is a slow equal-power crossfade.
 */

export type Ambience =
  | "desert"
  | "space"
  | "caladan"
  | "giedi-prime"
  | "kaitain"
  | "salusa-secundus"
  | "tech"
  | "worm"
  | "spice"
  | "night"
  | "silence";

interface Layer {
  output: GainNode;
  /** Optional parameters a layer exposes to the outside (e.g. intensity). */
  params: Record<string, AudioParam>;
  stop: () => void;
  idleSince: number;
}

const LAYER_LEVEL: Record<Exclude<Ambience, "silence">, number> = {
  desert: 0.9,
  space: 0.75,
  caladan: 0.8,
  "giedi-prime": 0.7,
  kaitain: 0.6,
  "salusa-secundus": 0.75,
  tech: 0.6,
  worm: 1,
  spice: 0.65,
  night: 0.7,
};

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private bus: GainNode | null = null;
  private send: GainNode | null = null;
  private white: AudioBuffer | null = null;
  private brown: AudioBuffer | null = null;
  private layers = new Map<Exclude<Ambience, "silence">, Layer>();
  private current: Ambience = "silence";
  private volume = 0.7;
  private enabled = false;
  private gc: number | null = null;

  get isEnabled() {
    return this.enabled;
  }

  /** Must be called from a user gesture (click / key press). */
  async enable(volume = this.volume) {
    this.volume = volume;
    if (!this.ctx) this.init();
    const ctx = this.ctx!;
    if (ctx.state !== "running") await ctx.resume();
    this.enabled = true;
    this.ramp(this.master!.gain, this.volume * 0.9, 1.8);
    const pending = this.current;
    this.current = "silence";
    this.setAmbience(pending === "silence" ? "desert" : pending);
  }

  disable() {
    if (!this.ctx || !this.master) {
      this.enabled = false;
      return;
    }
    this.enabled = false;
    this.ramp(this.master.gain, 0, 0.9);
    const ctx = this.ctx;
    window.setTimeout(() => {
      if (!this.enabled && ctx.state === "running") void ctx.suspend();
    }, 1100);
  }

  setVolume(volume: number) {
    this.volume = volume;
    if (this.enabled && this.master) this.ramp(this.master.gain, volume * 0.9, 0.25);
  }

  /** Called when the tab visibility changes. */
  setPaused(paused: boolean) {
    if (!this.ctx || !this.enabled) return;
    if (paused) void this.ctx.suspend();
    else void this.ctx.resume();
  }

  setAmbience(next: Ambience) {
    if (!this.ctx || !this.enabled) {
      this.current = next;
      return;
    }
    if (next === this.current) return;
    this.current = next;
    const now = this.ctx.currentTime;
    for (const [key, layer] of this.layers) {
      if (key !== next) {
        this.ramp(layer.output.gain, 0, 2.6);
        layer.idleSince = now;
      }
    }
    if (next === "silence") return;
    const layer = this.layers.get(next) ?? this.build(next);
    layer.idleSince = Number.POSITIVE_INFINITY;
    this.ramp(layer.output.gain, LAYER_LEVEL[next], 2.8);
  }

  /** Worm proximity (0..1). Drives sub-bass rumble and sand hiss. */
  setIntensity(value: number) {
    const layer = this.layers.get("worm");
    if (!layer || !this.ctx) return;
    const v = Math.max(0, Math.min(1, value));
    layer.params.rumble?.setTargetAtTime(v * 0.9, this.ctx.currentTime, 0.15);
    layer.params.hiss?.setTargetAtTime(0.04 + v * 0.22, this.ctx.currentTime, 0.2);
  }

  /** A single thumper strike. */
  thump() {
    if (!this.ctx || !this.enabled || !this.bus) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(78, t);
    osc.frequency.exponentialRampToValueAtTime(32, t + 0.45);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.9, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    osc.connect(gain).connect(this.bus);
    osc.start(t);
    osc.stop(t + 0.75);
    const click = this.noise("brown");
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 420;
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.5, t);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    click.connect(lp).connect(cg).connect(this.bus);
    click.start(t);
    click.stop(t + 0.2);
  }

  /** Short filtered breath used by transitions (menu, fold-space, montage). */
  whoosh(duration = 1.4, high = 2800) {
    if (!this.ctx || !this.enabled || !this.bus) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const src = this.noise("white");
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(260, t);
    bp.frequency.exponentialRampToValueAtTime(high, t + duration * 0.55);
    bp.frequency.exponentialRampToValueAtTime(300, t + duration);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, t + duration * 0.45);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.connect(bp).connect(g).connect(this.bus);
    if (this.send) g.connect(this.send);
    src.start(t);
    src.stop(t + duration + 0.05);
  }

  /** Discreet interface tick. */
  tick(pitch = 1) {
    if (!this.ctx || !this.enabled || !this.bus) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1250 * pitch, t);
    osc.frequency.exponentialRampToValueAtTime(820 * pitch, t + 0.05);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    osc.connect(g).connect(this.bus);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  /** Low resonant chime for discoveries. */
  chime() {
    if (!this.ctx || !this.enabled || !this.bus) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    [196, 293.66, 392].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t + i * 0.09);
      g.gain.exponentialRampToValueAtTime(0.09, t + i * 0.09 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 2.6);
      osc.connect(g).connect(this.bus!);
      if (this.send) g.connect(this.send);
      osc.start(t + i * 0.09);
      osc.stop(t + i * 0.09 + 2.7);
    });
  }

  dispose() {
    if (this.gc) window.clearInterval(this.gc);
    document.removeEventListener("visibilitychange", this.onVisibility);
    for (const layer of this.layers.values()) layer.stop();
    this.layers.clear();
    void this.ctx?.close();
    this.ctx = null;
    this.enabled = false;
  }

  /* ─────────────────────────────── internals ─────────────────────────────── */

  private init() {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctor({ latencyHint: "playback" });
    this.ctx = ctx;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    comp.attack.value = 0.02;
    comp.release.value = 0.4;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.bus = ctx.createGain();
    this.bus.connect(this.master);
    this.master.connect(comp).connect(ctx.destination);

    // Cheap stereo "space": two cross-fed feedback delays, low-passed.
    this.send = ctx.createGain();
    this.send.gain.value = 0.5;
    const merger = ctx.createChannelMerger(2);
    const dl = ctx.createDelay(1);
    const dr = ctx.createDelay(1);
    dl.delayTime.value = 0.293;
    dr.delayTime.value = 0.411;
    const fb = ctx.createGain();
    fb.gain.value = 0.42;
    const damp = ctx.createBiquadFilter();
    damp.type = "lowpass";
    damp.frequency.value = 2200;
    this.send.connect(dl);
    this.send.connect(dr);
    dl.connect(merger, 0, 0);
    dr.connect(merger, 0, 1);
    dl.connect(damp);
    dr.connect(damp);
    damp.connect(fb);
    fb.connect(dl);
    fb.connect(dr);
    const wet = ctx.createGain();
    wet.gain.value = 0.35;
    merger.connect(wet).connect(this.master);

    this.white = this.makeNoise("white");
    this.brown = this.makeNoise("brown");

    // Garbage-collect layers that have been silent for a while to save CPU.
    this.gc = window.setInterval(() => {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      for (const [key, layer] of this.layers) {
        if (now - layer.idleSince > 12) {
          layer.stop();
          this.layers.delete(key);
        }
      }
    }, 4000);

    document.addEventListener("visibilitychange", this.onVisibility);
  }

  private onVisibility = () => this.setPaused(document.hidden);

  private makeNoise(kind: "white" | "brown"): AudioBuffer {
    const ctx = this.ctx!;
    const length = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = buffer.getChannelData(c);
      let last = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        if (kind === "white") data[i] = white * 0.6;
        else {
          last = (last + 0.02 * white) / 1.02;
          data[i] = last * 3.2;
        }
      }
    }
    return buffer;
  }

  private noise(kind: "white" | "brown"): AudioBufferSourceNode {
    const src = this.ctx!.createBufferSource();
    src.buffer = kind === "white" ? this.white : this.brown;
    src.loop = true;
    src.loopStart = Math.random() * 2;
    return src;
  }

  private lfo(freq: number, depth: number, target: AudioParam, type: OscillatorType = "sine") {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.value = depth;
    osc.connect(g).connect(target);
    osc.start();
    return osc;
  }

  private ramp(param: AudioParam, value: number, seconds: number) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(value, now + seconds);
  }

  private build(kind: Exclude<Ambience, "silence">): Layer {
    const ctx = this.ctx!;
    const output = ctx.createGain();
    output.gain.value = 0;
    output.connect(this.bus!);
    const sources: (AudioScheduledSourceNode | AudioNode)[] = [];
    const timers = new Set<number>();
    const params: Record<string, AudioParam> = {};

    const start = (node: AudioScheduledSourceNode) => {
      node.start();
      sources.push(node);
      return node;
    };
    const filter = (type: BiquadFilterType, frequency: number, q = 0.7) => {
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.value = frequency;
      f.Q.value = q;
      return f;
    };
    const gain = (value: number) => {
      const g = ctx.createGain();
      g.gain.value = value;
      return g;
    };
    const tone = (freq: number, type: OscillatorType, level: number, dest: AudioNode, detune = 0) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      osc.detune.value = detune;
      const g = gain(level);
      osc.connect(g).connect(dest);
      start(osc);
      return { osc, g };
    };
    const wind = (center: number, q: number, level: number, rate: number, depth: number, dest: AudioNode) => {
      const src = this.noise("brown");
      const bp = filter("bandpass", center, q);
      const g = gain(level);
      src.connect(bp).connect(g).connect(dest);
      sources.push(this.lfo(rate, depth, bp.frequency));
      sources.push(this.lfo(rate * 0.61, level * 0.6, g.gain));
      start(src);
    };
    const hiss = (cut: number, level: number, dest: AudioNode) => {
      const src = this.noise("white");
      const hp = filter("highpass", cut);
      const g = gain(level);
      src.connect(hp).connect(g).connect(dest);
      start(src);
      return g;
    };
    const every = (minMs: number, maxMs: number, fn: () => void) => {
      const schedule = (delay: number) => {
        const id = window.setTimeout(() => {
          timers.delete(id);
          fn();
          schedule(minMs + Math.random() * (maxMs - minMs));
        }, delay);
        timers.add(id);
      };
      schedule(minMs * 0.5);
    };

    switch (kind) {
      case "desert":
      case "night": {
        const night = kind === "night";
        wind(night ? 280 : 420, 0.6, night ? 0.32 : 0.5, 0.045, 180, output);
        wind(1150, 4, night ? 0.04 : 0.09, 0.11, 400, output);
        const h = hiss(5200, night ? 0.015 : 0.035, output);
        sources.push(this.lfo(0.17, 0.02, h.gain));
        const pad = gain(1);
        const lp = filter("lowpass", 320);
        pad.connect(lp).connect(output);
        tone(55, "sine", 0.05, pad);
        tone(82.41, "sine", 0.03, pad, 4);
        if (night) tone(110, "triangle", 0.018, pad, -6);
        break;
      }
      case "space": {
        const lp = filter("lowpass", 520, 0.9);
        lp.connect(output);
        if (this.send) lp.connect(this.send);
        sources.push(this.lfo(0.03, 260, lp.frequency));
        tone(55, "triangle", 0.12, lp, -5);
        tone(82.41, "triangle", 0.08, lp, 6);
        tone(110, "sawtooth", 0.025, lp, 3);
        const shimmer = tone(880, "sine", 0.008, output);
        sources.push(this.lfo(0.21, 0.006, shimmer.g.gain));
        break;
      }
      case "caladan": {
        const src = this.noise("brown");
        const lp = filter("lowpass", 700);
        const swell = gain(0.35);
        src.connect(lp).connect(swell).connect(output);
        sources.push(this.lfo(0.085, 0.3, swell.gain));
        sources.push(this.lfo(0.05, 300, lp.frequency));
        start(src);
        hiss(3000, 0.012, output);
        const pad = filter("lowpass", 900);
        pad.connect(output);
        if (this.send) pad.connect(this.send);
        tone(146.83, "sine", 0.035, pad);
        tone(174.61, "sine", 0.028, pad, 3);
        tone(220, "sine", 0.024, pad, -3);
        break;
      }
      case "giedi-prime": {
        const lp = filter("lowpass", 190, 2);
        lp.connect(output);
        tone(41.2, "sawtooth", 0.16, lp);
        tone(41.7, "sawtooth", 0.14, lp);
        const hum = this.noise("white");
        const bp = filter("bandpass", 120, 6);
        const hg = gain(0.12);
        hum.connect(bp).connect(hg).connect(output);
        start(hum);
        every(2600, 5200, () => {
          const t = ctx.currentTime;
          const clank = this.noise("white");
          const f = filter("bandpass", 1600 + Math.random() * 900, 9);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.16, t + 0.005);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
          clank.connect(f).connect(g).connect(output);
          if (this.send) g.connect(this.send);
          clank.start(t);
          clank.stop(t + 1);
        });
        break;
      }
      case "kaitain": {
        const lp = filter("lowpass", 1100, 0.6);
        lp.connect(output);
        if (this.send) lp.connect(this.send);
        sources.push(this.lfo(0.04, 400, lp.frequency));
        [130.81, 196, 261.63, 329.63].forEach((f, i) => {
          tone(f, "sawtooth", 0.018, lp, -7);
          tone(f, "sawtooth", 0.018, lp, 7 + i);
        });
        wind(600, 0.5, 0.06, 0.03, 120, output);
        break;
      }
      case "salusa-secundus": {
        wind(900, 1.4, 0.38, 0.38, 520, output);
        wind(300, 0.8, 0.3, 0.12, 120, output);
        every(6000, 12000, () => {
          const t = ctx.currentTime;
          const rumble = this.noise("brown");
          const f = filter("lowpass", 160);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.55, t + 0.25);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 3.6);
          rumble.connect(f).connect(g).connect(output);
          rumble.start(t);
          rumble.stop(t + 3.8);
        });
        break;
      }
      case "tech": {
        const lp = filter("lowpass", 340, 1.4);
        const am = gain(0.06);
        lp.connect(am).connect(output);
        tone(60, "square", 0.25, lp);
        tone(90, "sawtooth", 0.08, lp, 5);
        sources.push(this.lfo(14, 0.05, am.gain, "triangle"));
        wind(500, 0.5, 0.12, 0.05, 120, output);
        every(3400, 7000, () => this.tick(0.55));
        break;
      }
      case "worm": {
        const rumbleBus = gain(0);
        const lp = filter("lowpass", 95, 1.2);
        const src = this.noise("brown");
        src.connect(lp).connect(rumbleBus).connect(output);
        start(src);
        tone(31, "sine", 0.6, rumbleBus);
        tone(46.5, "sine", 0.25, rumbleBus, 8);
        params.rumble = rumbleBus.gain;
        const hissSrc = this.noise("white");
        const bp = filter("bandpass", 2400, 0.6);
        const hissGain = gain(0.04);
        hissSrc.connect(bp).connect(hissGain).connect(output);
        start(hissSrc);
        params.hiss = hissGain.gain;
        wind(400, 0.6, 0.35, 0.05, 160, output);
        break;
      }
      case "spice": {
        const pad = gain(1);
        pad.connect(output);
        if (this.send) pad.connect(this.send);
        [220, 329.63, 493.88, 739.99, 987.77].forEach((f, i) => {
          const t = tone(f, "sine", 0.03 / (i * 0.6 + 1), pad, i % 2 ? 4 : -4);
          sources.push(this.lfo(0.07 + i * 0.033, 0.02 / (i + 1), t.g.gain));
        });
        const lp = filter("lowpass", 240);
        lp.connect(output);
        tone(55, "sine", 0.07, lp);
        hiss(7000, 0.01, output);
        break;
      }
    }

    const layer: Layer = {
      output,
      params,
      idleSince: Number.POSITIVE_INFINITY,
      stop: () => {
        timers.forEach((id) => window.clearTimeout(id));
        for (const node of sources) {
          if ("stop" in node && typeof node.stop === "function") {
            try {
              node.stop();
            } catch {
              // Already stopped.
            }
          }
          node.disconnect();
        }
        output.disconnect();
      },
    };
    this.layers.set(kind, layer);
    return layer;
  }
}

let engine: AudioEngine | null = null;

export function getAudio(): AudioEngine {
  if (!engine) engine = new AudioEngine();
  return engine;
}

export type { AudioEngine };
