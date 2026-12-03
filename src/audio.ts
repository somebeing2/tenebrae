/**
 * End-of-rest sounds. Three gentle tones are synthesised with the Web Audio API
 * so the site stays asset-free and offline-friendly; a fourth slot plays an
 * audio file the user loads, kept in IndexedDB between visits.
 */

export type SoundId = "chime" | "bell" | "pulse" | "custom";

const DB_NAME = "vantablack-rest";
const STORE = "sounds";
const KEY = "end-sound";

function openDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (!("indexedDB" in window)) return resolve(null);
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => resolve(null);
  });
}

async function readStored(): Promise<ArrayBuffer | null> {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE, "readonly");
    const req = tx.objectStore(STORE).get(KEY);
    req.onsuccess = () => resolve((req.result as ArrayBuffer | undefined) ?? null);
    req.onerror = () => resolve(null);
  });
}

async function writeStored(data: ArrayBuffer): Promise<void> {
  const db = await openDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(data, KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export class RestAudio {
  private ctx: AudioContext | null = null;
  private custom: AudioBuffer | null = null;
  private customName = "";

  get hasCustom(): boolean {
    return this.custom !== null;
  }

  get name(): string {
    return this.customName;
  }

  private context(): AudioContext {
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctor();
    }
    return this.ctx;
  }

  /** Must be called from a user gesture so browsers allow playback later. */
  async unlock(): Promise<void> {
    const ctx = this.context();
    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        /* ignored */
      }
    }
  }

  async loadCustom(): Promise<boolean> {
    if (this.custom) return true;
    const data = await readStored();
    if (!data) return false;
    try {
      const ctx = this.context();
      this.custom = await ctx.decodeAudioData(data.slice(0));
      return true;
    } catch {
      return false;
    }
  }

  async setCustomFile(file: File): Promise<boolean> {
    const data = await file.arrayBuffer();
    try {
      const ctx = this.context();
      const buffer = await ctx.decodeAudioData(data.slice(0));
      this.custom = buffer;
      this.customName = file.name;
      await writeStored(data);
      return true;
    } catch {
      return false;
    }
  }

  async play(id: SoundId, volume: number): Promise<boolean> {
    const ctx = this.context();
    await this.unlock();
    const level = Math.min(Math.max(volume, 0), 1);

    if (id === "custom") {
      if (!this.custom && !(await this.loadCustom())) return false;
      if (!this.custom) return false;
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = this.custom;
      gain.gain.value = level;
      source.connect(gain).connect(ctx.destination);
      source.start();
      return true;
    }

    const master = ctx.createGain();
    master.gain.value = level;
    master.connect(ctx.destination);

    const now = ctx.currentTime;

    const tone = (
      freq: number,
      at: number,
      duration: number,
      peak: number,
      type: OscillatorType = "sine",
      harmonic = 0,
    ): void => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;

      gain.gain.setValueAtTime(0.0001, now + at);
      gain.gain.exponentialRampToValueAtTime(peak, now + at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + at + duration);

      osc.connect(gain).connect(master);
      osc.start(now + at);
      osc.stop(now + at + duration + 0.05);

      if (harmonic > 0) {
        const over = ctx.createOscillator();
        const overGain = ctx.createGain();
        over.type = "sine";
        over.frequency.value = freq * 2.004;
        overGain.gain.setValueAtTime(0.0001, now + at);
        overGain.gain.exponentialRampToValueAtTime(peak * harmonic, now + at + 0.03);
        overGain.gain.exponentialRampToValueAtTime(0.0001, now + at + duration * 0.7);
        over.connect(overGain).connect(master);
        over.start(now + at);
        over.stop(now + at + duration);
      }
    };

    if (id === "chime") {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        tone(freq, i * 0.24, 3.4 - i * 0.3, 0.16 - i * 0.025, "sine", 0.22);
      });
    } else if (id === "bell") {
      const f = 261.63;
      const partials: Array<[number, number]> = [
        [1, 0.2],
        [2.01, 0.09],
        [2.76, 0.055],
        [5.4, 0.03],
      ];
      partials.forEach(([ratio, gain]) => tone(f * ratio, 0, 5.2, gain));
    } else {
      [587.33, 587.33, 587.33].forEach((freq, i) => {
        tone(freq, i * 0.85, 1.4, 0.15);
      });
    }

    return true;
  }
}
