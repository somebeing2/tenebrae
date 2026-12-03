/**
 * A soft light that follows the pointer across the hero and reveals the wordmark
 * through a radial mask. The light is lerped so it feels like it has weight, and
 * drifts on its own when the pointer is idle or absent (touch, keyboard).
 */

type Point = { x: number; y: number };

const LERP = 0.11;
const IDLE_AFTER = 2600;

export function initSpotlight(stage: HTMLElement, title?: HTMLElement | null): void {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const target: Point = { x: 0, y: 0 };
  const current: Point = { x: 0, y: 0 };

  let width = stage.clientWidth;
  let height = stage.clientHeight;
  let titleOffsetX = 0;
  let titleOffsetY = 0;
  let lastInput = 0;
  let hasMoved = false;
  let visible = true;
  let frame = 0;

  const measure = (): void => {
    const rect = stage.getBoundingClientRect();
    width = rect.width;
    height = rect.height;

    if (!hasMoved) {
      target.x = width * 0.5;
      target.y = height * 0.46;
      current.x = target.x;
      current.y = target.y;
    }

    stage.style.setProperty("--lr", `${Math.min(Math.max(width * 0.34, 220), 520)}px`);

    if (title) {
      const titleRect = title.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      titleOffsetX = titleRect.left - stageRect.left;
      titleOffsetY = titleRect.top - stageRect.top;
    }

    render();
  };

  const render = (): void => {
    stage.style.setProperty("--lx", `${current.x.toFixed(1)}px`);
    stage.style.setProperty("--ly", `${current.y.toFixed(1)}px`);

    if (title) {
      title.style.setProperty("--lx", `${(current.x - titleOffsetX).toFixed(1)}px`);
      title.style.setProperty("--ly", `${(current.y - titleOffsetY).toFixed(1)}px`);
    }
  };

  const setTarget = (x: number, y: number): void => {
    const pad = 40;
    target.x = Math.min(Math.max(x, -pad), width + pad);
    target.y = Math.min(Math.max(y, -pad), height + pad);
    hasMoved = true;
    lastInput = performance.now();
  };

  const onPointerMove = (event: PointerEvent): void => {
    const rect = stage.getBoundingClientRect();
    setTarget(event.clientX - rect.left, event.clientY - rect.top);
  };

  const onLeave = (): void => {
    if (!hasFinePointer) return;
    lastInput = performance.now();
  };

  const tick = (now: number): void => {
    frame = 0;

    if (!visible) return;

    const idle = now - lastInput > IDLE_AFTER;

    if (idle && !hasMoved) {
      // Slow figure-eight drift before the first interaction.
      const t = now / 1000;
      target.x = width * 0.5 + Math.sin(t * 0.32) * width * 0.22;
      target.y = height * 0.46 + Math.cos(t * 0.24) * height * 0.1;
    } else if (idle && hasFinePointer) {
      const t = now / 1000;
      target.x += Math.sin(t * 0.22) * 0.45;
      target.y += Math.cos(t * 0.19) * 0.35;
    }

    if (reduceMotion) {
      current.x = target.x;
      current.y = target.y;
    } else {
      current.x += (target.x - current.x) * LERP;
      current.y += (target.y - current.y) * LERP;
    }

    render();
    frame = requestAnimationFrame(tick);
  };

  const start = (): void => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  stage.addEventListener("pointermove", onPointerMove, { passive: true });
  stage.addEventListener("pointerdown", onPointerMove, { passive: true });
  stage.addEventListener("pointerleave", onLeave, { passive: true });

  // Touch: dragging anywhere over the hero moves the light.
  stage.addEventListener(
    "touchmove",
    (event) => {
      const touch = event.touches[0];
      if (!touch) return;
      const rect = stage.getBoundingClientRect();
      setTarget(touch.clientX - rect.left, touch.clientY - rect.top);
    },
    { passive: true },
  );

  window.addEventListener("resize", measure, { passive: true });

  new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? false;
      if (visible) start();
    },
    { threshold: 0.01 },
  ).observe(stage);

  measure();
  start();
}
