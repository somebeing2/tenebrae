import "./styles/main.css";
import "./styles/rest.css";
import { RestAudio, type SoundId } from "./audio";

const KEYS = {
  duration: "vb.duration",
  sound: "vb.sound",
  volume: "vb.volume",
  hidden: "vb.hidden",
  custom: "vb.customName",
  flash: "vb.flash",
};

const MAX_MINUTES = 600;
const MIN_MINUTES = 0.1;

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage may be unavailable; settings simply reset */
  }
}

function formatTime(totalSeconds: number): string {
  const seconds = Math.max(0, Math.ceil(totalSeconds));
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number): string => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function init(): void {
  const timeEl = document.querySelector<HTMLElement>("[data-time]");
  const statusEl = document.querySelector<HTMLElement>("[data-status]");
  const hintEl = document.querySelector<HTMLElement>("[data-hint]");
  const progressEl = document.querySelector<HTMLElement>("[data-progress]");
  const dock = document.querySelector<HTMLElement>("[data-dock]");
  const toggleBtn = document.querySelector<HTMLButtonElement>("[data-toggle]");
  const toggleLabel = document.querySelector<HTMLElement>("[data-toggle-label]");
  const plusBtn = document.querySelector<HTMLButtonElement>("[data-plus]");
  const resetBtn = document.querySelector<HTMLButtonElement>("[data-reset]");
  const presets = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-preset]"));
  const customInput = document.querySelector<HTMLInputElement>("#custom-min");
  const soundSelect = document.querySelector<HTMLSelectElement>("#sound");
  const fileWrap = document.querySelector<HTMLElement>("[data-custom-file]");
  const fileInput = document.querySelector<HTMLInputElement>("#custom-audio");
  const fileLabel = document.querySelector<HTMLElement>("[data-file-label]");
  const volumeInput = document.querySelector<HTMLInputElement>("#volume");
  const volumeOut = document.querySelector<HTMLElement>("[data-volume-out]");
  const testBtn = document.querySelector<HTMLButtonElement>("[data-test]");
  const hideBtn = document.querySelector<HTMLButtonElement>("[data-hide-timer]");
  const peek = document.querySelector<HTMLButtonElement>("[data-peek]");
  const note = document.querySelector<HTMLElement>("[data-note]");
  const flashEl = document.querySelector<HTMLElement>("[data-flash]");
  const flashBtn = document.querySelector<HTMLButtonElement>("[data-flash-toggle]");
  const flashState = document.querySelector<HTMLElement>("[data-flash-state]");
  const guardEl = document.querySelector<HTMLElement>("[data-guard]");
  const guardStay = document.querySelector<HTMLButtonElement>("[data-guard-stay]");
  const guardLeave = document.querySelector<HTMLButtonElement>("[data-guard-leave]");

  if (!timeEl || !statusEl || !hintEl || !progressEl || !dock || !toggleBtn || !toggleLabel) {
    return;
  }

  const audio = new RestAudio();

  const storedMinutes = Number.parseFloat(read(KEYS.duration) ?? "20");
  let durationMin = Number.isFinite(storedMinutes)
    ? Math.min(Math.max(storedMinutes, MIN_MINUTES), MAX_MINUTES)
    : 20;

  let durationMs = durationMin * 60_000;
  let remainingMs = durationMs;
  let running = false;
  let done = false;
  let endAt = 0;
  let tickId = 0;
  let endId = 0;
  let veilId = 0;
  let noteId = 0;
  let wakeLock: WakeLockSentinel | null = null;
  let flashOn = read(KEYS.flash) !== "0";
  let guardHref: string | null = null;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const volume = (): number => Number.parseInt(volumeInput?.value ?? "60", 10) / 100;
  const sound = (): SoundId => (soundSelect?.value as SoundId) ?? "chime";

  /* ---------------------------------------------------------------- render */

  const setNote = (text: string, isError = false): void => {
    if (!note) return;
    note.textContent = text;
    note.classList.toggle("is-error", isError);
    window.clearTimeout(noteId);
    if (isError) {
      noteId = window.setTimeout(() => {
        note.textContent = "Screen stays awake while the timer runs.";
        note.classList.remove("is-error");
      }, 6000);
    }
  };

  const syncPresets = (): void => {
    presets.forEach((btn) => {
      const value = Number.parseFloat(btn.dataset.preset ?? "0");
      btn.classList.toggle("is-active", Math.abs(value - durationMin) < 0.001);
    });
  };

  const render = (): void => {
    timeEl.textContent = formatTime(remainingMs / 1000);
    const ratio = durationMs > 0 ? remainingMs / durationMs : 0;
    progressEl.style.width = `${Math.min(Math.max(ratio, 0), 1) * 100}%`;

    document.body.classList.toggle("is-running", running);
    document.body.classList.toggle("is-done", done);

    statusEl.textContent = done
      ? "Session complete"
      : running
        ? "Resting"
        : remainingMs < durationMs - 500
          ? "Paused"
          : "Ready";

    hintEl.textContent = done
      ? "Open your eyes. Press Space to rest again."
      : running
        ? "Close your eyes. Move the mouse to show controls"
        : "Choose a length below, then start";

    toggleLabel.textContent = running ? "Pause" : done ? "Rest again" : remainingMs < durationMs - 500 ? "Resume" : "Start rest";

    document.title = running ? `${formatTime(remainingMs / 1000)} · Tenebrae` : "Tenebrae: rest your eyes";
  };

  /* ----------------------------------------------------------------- veil */

  const triggerFlash = (): void => {
    if (!flashOn || reduceMotion || !flashEl) return;
    flashEl.classList.remove("is-flashing");
    void flashEl.offsetWidth;
    flashEl.classList.add("is-flashing");
  };

  const setFlash = (on: boolean): void => {
    flashOn = on;
    write(KEYS.flash, on ? "1" : "0");
    flashBtn?.setAttribute("aria-pressed", String(on));
    if (flashState) flashState.textContent = on ? "On" : "Off";
  };

  const hideGuard = (): void => {
    guardHref = null;
    if (guardEl) guardEl.hidden = true;
  };

  const showGuard = (href: string): void => {
    guardHref = href;
    if (!guardEl) {
      window.location.href = href;
      return;
    }
    guardEl.hidden = false;
    guardStay?.focus();
  };

  const veil = (on: boolean): void => {
    dock.classList.toggle("is-veiled", on);
    document.body.classList.toggle("is-veiled-ui", on);
  };

  const scheduleVeil = (): void => {
    window.clearTimeout(veilId);
    veilId = window.setTimeout(() => {
      if (running) veil(true);
    }, 3800);
  };

  const wakeUi = (): void => {
    veil(false);
    if (running) scheduleVeil();
  };

  /* ---------------------------------------------------------------- timer */

  const tick = (): void => {
    if (!running) return;
    remainingMs = Math.max(0, endAt - Date.now());
    if (remainingMs <= 0) {
      void finish();
      return;
    }
    render();
  };

  const startTicking = (): void => {
    window.clearInterval(tickId);
    tickId = window.setInterval(tick, 200);
  };

  const stopTicking = (): void => {
    window.clearInterval(tickId);
    tickId = 0;
    window.clearTimeout(endId);
    endId = 0;
  };

  const requestWakeLock = async (): Promise<void> => {
    try {
      if ("wakeLock" in navigator) {
        wakeLock = await navigator.wakeLock.request("screen");
      }
    } catch {
      /* not supported or denied */
    }
  };

  const releaseWakeLock = (): void => {
    wakeLock?.release().catch(() => undefined);
    wakeLock = null;
  };

  const enterFullscreen = async (): Promise<void> => {
    if (!document.fullscreenEnabled || document.fullscreenElement) return;
    try {
      await document.documentElement.requestFullscreen();
    } catch {
      /* embedded previews may refuse; the rest screen still works */
    }
  };

  const toggleFullscreen = async (): Promise<void> => {
    if (!document.fullscreenEnabled) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      /* ignored */
    }
  };

  const finish = async (): Promise<void> => {
    running = false;
    done = true;
    remainingMs = 0;
    stopTicking();
    releaseWakeLock();
    window.clearTimeout(veilId);
    veil(false);
    render();
    setNote("Rest finished. Open your eyes when you are ready.");
    triggerFlash();
    const played = await audio.play(sound(), volume());
    if (!played && sound() === "custom") {
      setNote("No custom sound loaded, so the soft chime is playing.", true);
      await audio.play("chime", volume());
    }
  };

  const setDuration = (minutes: number, updateInput = true): void => {
    durationMin = Math.min(Math.max(minutes, MIN_MINUTES), MAX_MINUTES);
    durationMs = durationMin * 60_000;
    remainingMs = durationMs;
    running = false;
    done = false;
    stopTicking();
    releaseWakeLock();
    window.clearTimeout(veilId);
    veil(false);
    if (updateInput && customInput) customInput.value = String(Number(durationMin.toFixed(2)));
    write(KEYS.duration, String(durationMin));
    syncPresets();
    render();
  };

  const pause = (message?: string): void => {
    if (!running) return;
    remainingMs = Math.max(0, endAt - Date.now());
    running = false;
    stopTicking();
    releaseWakeLock();
    window.clearTimeout(veilId);
    veil(false);
    render();
    if (message) setNote(message);
  };

  const toggle = (): void => {
    if (running) {
      pause();
      return;
    }

    if (done) {
      remainingMs = durationMs;
      done = false;
    }

    if (remainingMs <= 0) remainingMs = durationMs;

    endAt = Date.now() + remainingMs;
    running = true;
    done = false;
    void audio.unlock();
    void enterFullscreen();
    void requestWakeLock();
    startTicking();
    window.clearTimeout(endId);
    endId = window.setTimeout(() => {
      if (running) {
        remainingMs = 0;
        void finish();
      }
    }, remainingMs + 50);
    render();
    scheduleVeil();
  };

  const reset = (): void => {
    running = false;
    done = false;
    stopTicking();
    releaseWakeLock();
    remainingMs = durationMs;
    window.clearTimeout(veilId);
    veil(false);
    render();
  };

  const addFive = (): void => {
    const extra = 5 * 60_000;
    const maxDurationMs = MAX_MINUTES * 60_000;
    const nextDurationMs = Math.min(durationMs + extra, maxDurationMs);
    const addedMs = nextDurationMs - durationMs;

    if (addedMs <= 0) return;

    done = false;
    if (running) {
      endAt += addedMs;
      remainingMs = Math.max(0, endAt - Date.now());
      window.clearTimeout(endId);
      endId = window.setTimeout(() => {
        if (running) {
          remainingMs = 0;
          void finish();
        }
      }, remainingMs + 50);
    } else {
      remainingMs = Math.min(remainingMs + addedMs, nextDurationMs);
    }
    durationMs = nextDurationMs;
    durationMin = durationMs / 60_000;
    write(KEYS.duration, String(durationMin));
    syncPresets();
    render();
  };

  const toggleTimerVisibility = (): void => {
    const hidden = !document.body.classList.contains("timer-hidden");
    document.body.classList.toggle("timer-hidden", hidden);
    write(KEYS.hidden, hidden ? "1" : "0");
    if (hideBtn) {
      hideBtn.innerHTML = hidden ? "Show timer <kbd>T</kbd>" : "Hide timer <kbd>T</kbd>";
    }
    wakeUi();
  };

  /* --------------------------------------------------------------- wiring */

  presets.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = Number.parseFloat(btn.dataset.preset ?? "20");
      setDuration(value);
      wakeUi();
    });
  });

  customInput?.addEventListener("change", () => {
    const value = Number.parseFloat(customInput.value);
    if (Number.isFinite(value)) {
      setDuration(value, false);
      customInput.value = String(Number(durationMin.toFixed(2)));
    } else {
      customInput.value = String(Number(durationMin.toFixed(2)));
    }
  });

  toggleBtn.addEventListener("click", () => {
    toggle();
    wakeUi();
  });

  resetBtn?.addEventListener("click", () => {
    reset();
    wakeUi();
  });

  plusBtn?.addEventListener("click", () => {
    addFive();
    wakeUi();
  });

  document.querySelectorAll<HTMLButtonElement>("[data-fullscreen]").forEach((btn) => {
    btn.addEventListener("click", () => void toggleFullscreen());
  });

  hideBtn?.addEventListener("click", toggleTimerVisibility);
  peek?.addEventListener("click", wakeUi);
  flashBtn?.addEventListener("click", () => {
    setFlash(!flashOn);
    wakeUi();
  });
  guardStay?.addEventListener("click", hideGuard);
  guardLeave?.addEventListener("click", () => {
    const target = guardHref;
    hideGuard();
    pause();
    if (target) window.location.href = target;
  });

  soundSelect?.addEventListener("change", () => {
    write(KEYS.sound, sound());
    if (sound() === "custom") void audio.loadCustom();
  });

  volumeInput?.addEventListener("input", () => {
    if (volumeOut) volumeOut.textContent = `${volumeInput.value}%`;
    write(KEYS.volume, volumeInput.value);
  });

  testBtn?.addEventListener("click", async () => {
    void audio.unlock();
    const ok = await audio.play(sound(), volume());
    if (!ok) setNote("Load an audio file first, or pick one of the built-in tones.", true);
  });

  fileInput?.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const ok = await audio.setCustomFile(file);
    if (ok) {
      if (fileLabel) fileLabel.textContent = file.name;
      write(KEYS.custom, file.name);
      if (soundSelect) soundSelect.value = "custom";
      write(KEYS.sound, "custom");
      setNote(`Loaded “${file.name}”. It will play when the timer ends.`);
    } else {
      setNote("Could not read that audio file. Try a WAV, MP3 or OGG.", true);
    }
  });

  const showCustomSlot = (): void => {
    if (fileWrap) fileWrap.hidden = sound() !== "custom";
  };
  soundSelect?.addEventListener("change", showCustomSlot);

  document.addEventListener("pointermove", wakeUi, { passive: true });
  document.addEventListener("pointerdown", wakeUi, { passive: true });
  document.addEventListener("keydown", (event) => {
    if (guardHref) {
      if (event.key === "Escape") {
        event.preventDefault();
        hideGuard();
      }
      return;
    }
    wakeUi();
    const target = event.target as HTMLElement | null;
    const typing = target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);

    if (event.key === " " && !typing) {
      // Let a focused button handle its own Space activation.
      if (target?.tagName === "BUTTON") return;
      event.preventDefault();
      toggle();
    } else if ((event.key === "r" || event.key === "R") && !typing) {
      reset();
    } else if ((event.key === "t" || event.key === "T") && !typing) {
      toggleTimerVisibility();
    } else if ((event.key === "f" || event.key === "F") && !typing) {
      void toggleFullscreen();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (running) {
        pause("You left the page, so the rest paused. Press Space to continue.");
      }
      return;
    }
    if (running) {
      tick();
      void requestWakeLock();
    }
  });

  document.addEventListener("click", (event) => {
    if (!running) return;
    const link = (event.target as HTMLElement | null)?.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || link.getAttribute("target") === "_blank") return;
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    event.preventDefault();
    showGuard(url.pathname + url.search + url.hash);
  });

  window.addEventListener("beforeunload", (event) => {
    if (!running) return;
    event.preventDefault();
    event.returnValue = "";
  });

  /* ----------------------------------------------------------- initialise */

  const storedVolume = Number.parseInt(read(KEYS.volume) ?? "60", 10);
  if (volumeInput && Number.isFinite(storedVolume)) {
    volumeInput.value = String(Math.min(Math.max(storedVolume, 0), 100));
  }
  if (volumeOut && volumeInput) volumeOut.textContent = `${volumeInput.value}%`;

  const storedSound = read(KEYS.sound) as SoundId | null;
  if (soundSelect && storedSound) soundSelect.value = storedSound;

  const storedName = read(KEYS.custom);
  if (storedName && fileLabel) fileLabel.textContent = storedName;

  if (customInput) customInput.value = String(Number(durationMin.toFixed(2)));

  if (read(KEYS.hidden) === "1") {
    document.body.classList.add("timer-hidden");
    if (hideBtn) hideBtn.innerHTML = "Show timer <kbd>T</kbd>";
  }

  setFlash(flashOn);

  showCustomSlot();
  syncPresets();
  render();
}

init();
