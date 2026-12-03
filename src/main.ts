import "./styles/main.css";
import { initSpotlight } from "./spotlight";
import { initReveal } from "./reveal";
import { initLightTest } from "./lighttest";

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */

function boot(): void {
  const stage = document.querySelector<HTMLElement>("[data-stage]");
  const title = document.querySelector<HTMLElement>(".hero__title");
  const dialog = document.querySelector<HTMLElement>("[data-info-dialog]");
  const lightTest = document.querySelector<HTMLElement>("[data-lighttest]");
  const readout = document.querySelector<HTMLElement>("[data-lighttest-readout]");

  if (stage) initSpotlight(stage, title);
  initReveal();
  if (lightTest) initLightTest(lightTest, readout);

  initClock();
  initProgress();
  initTopbar();
  if (dialog) initDialog(dialog);
  initFullscreen();

  requestAnimationFrame(() => document.body.classList.add("is-loaded"));
}

/* --------------------------------------------------------------------------
   Clock readout
   -------------------------------------------------------------------------- */

function initClock(): void {
  const el = document.querySelector<HTMLElement>("[data-clock]");
  if (!el) return;

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const tick = (): void => {
    el.textContent = formatter.format(new Date());
  };

  tick();
  window.setInterval(tick, 1000);
}

/* --------------------------------------------------------------------------
   Scroll progress + topbar visibility
   -------------------------------------------------------------------------- */

function initProgress(): void {
  const bar = document.querySelector<HTMLElement>("[data-progress]");
  if (!bar) return;

  let queued = false;

  const update = (): void => {
    queued = false;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    bar.style.height = `${Math.min(Math.max(progress, 0), 1) * 100}%`;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );

  update();
}

function initTopbar(): void {
  const bar = document.querySelector<HTMLElement>(".topbar");
  if (!bar) return;

  let last = window.scrollY;

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      const goingDown = y > last;
      bar.classList.toggle("is-hidden", goingDown && y > window.innerHeight * 0.6);
      last = y;
    },
    { passive: true },
  );

  bar.addEventListener("focusin", () => bar.classList.remove("is-hidden"));
}

/* --------------------------------------------------------------------------
   Info dialog
   -------------------------------------------------------------------------- */

function initDialog(dialog: HTMLElement): void {
  const openers = Array.from(document.querySelectorAll<HTMLElement>("[data-info-open]"));
  const closeBtn = dialog.querySelector<HTMLElement>("[data-info-close]");
  let lastFocused: HTMLElement | null = null;

  const focusables = (): HTMLElement[] =>
    Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => !el.hasAttribute("disabled"));

  const open = (): void => {
    lastFocused = document.activeElement as HTMLElement | null;
    dialog.hidden = false;
    // Let the browser paint the hidden state before animating in.
    requestAnimationFrame(() => {
      dialog.classList.add("is-open");
      closeBtn?.focus();
    });
    document.documentElement.style.overflow = "hidden";
  };

  const close = (): void => {
    dialog.classList.remove("is-open");
    document.documentElement.style.overflow = "";
    window.setTimeout(() => {
      dialog.hidden = true;
    }, 450);
    lastFocused?.focus();
  };

  openers.forEach((btn) => btn.addEventListener("click", open));
  closeBtn?.addEventListener("click", close);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  document.addEventListener("keydown", (event) => {
    const isOpen = dialog.classList.contains("is-open");

    if (event.key === "?" || (event.key === "/" && event.shiftKey)) {
      if (!isOpen) {
        event.preventDefault();
        open();
      }
      return;
    }

    if (!isOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === "Tab") {
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* --------------------------------------------------------------------------
   Fullscreen
   -------------------------------------------------------------------------- */

function initFullscreen(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-fullscreen]"));
  if (buttons.length === 0) return;

  const supported = Boolean(document.fullscreenEnabled);

  const toggle = async (): Promise<void> => {
    if (!supported) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Some embedded contexts disallow fullscreen; fail quietly.
    }
  };

  buttons.forEach((btn) => btn.addEventListener("click", () => void toggle()));

  document.addEventListener("keydown", (event) => {
    const target = event.target as HTMLElement | null;
    if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
    if (event.key === "f" || event.key === "F") {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      void toggle();
    }
  });
}

boot();
