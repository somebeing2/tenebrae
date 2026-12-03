/**
 * Scroll reveals and number counters. Elements with [data-reveal] rise into view
 * once; [data-count] values ease from zero when their figure becomes visible.
 */

const easeOut = (t: number): number => 1 - Math.pow(1 - t, 3);

function format(value: number, decimals: number): string {
  if (decimals > 0) return value.toFixed(decimals);
  return Math.round(value).toLocaleString("en-US");
}

function animateCount(el: HTMLElement): void {
  const target = Number.parseFloat(el.dataset.count ?? "0");
  const decimals = Number.parseInt(el.dataset.decimals ?? "0", 10);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || Number.isNaN(target)) {
    el.textContent = format(target || 0, decimals);
    return;
  }

  const duration = 1600;
  const start = performance.now();

  const step = (now: number): void => {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = format(target * easeOut(progress), decimals);
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

export function initReveal(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-in"));
    document.querySelectorAll<HTMLElement>("[data-count]").forEach(animateCount);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.classList.add("is-in");
        el.querySelectorAll<HTMLElement>("[data-count]").forEach(animateCount);
        if (el.matches("[data-count]")) animateCount(el);
        observer.unobserve(el);
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
  );

  items.forEach((item) => observer.observe(item));
}
