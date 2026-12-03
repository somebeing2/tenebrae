/**
 * The light test: three black surfaces respond to the pointer as if it were a
 * light source. Each swatch's glow is scaled by its real reflectance, so the
 * difference between paint, velvet and Vantablack is felt rather than read.
 */

const MAX_REFLECTANCE = 2.5; // black acrylic, the brightest of the three

export function initLightTest(container: HTMLElement, readout: HTMLElement | null): void {
  const swatches = Array.from(container.querySelectorAll<HTMLButtonElement>(".swatch"));

  const setLight = (swatch: HTMLButtonElement, clientX: number, clientY: number): void => {
    const rect = swatch.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const reflectance = Number.parseFloat(swatch.dataset.reflectance ?? "0");
    const falloff = Math.max(0, 1 - Math.hypot(x - rect.width / 2, y - rect.height / 2) / (rect.width * 0.95));
    const intensity = Math.min(1, 0.25 + falloff * 0.75) * Math.min(1, reflectance / MAX_REFLECTANCE);

    swatch.style.setProperty("--gx", `${((x / rect.width) * 100).toFixed(2)}%`);
    swatch.style.setProperty("--gy", `${((y / rect.height) * 100).toFixed(2)}%`);
    swatch.style.setProperty("--a", intensity.toFixed(3));
    swatch.style.setProperty("--on", "1");
  };

  const reset = (swatch: HTMLButtonElement): void => {
    swatch.style.setProperty("--on", "0");
  };

  const announce = (swatch: HTMLButtonElement | null): void => {
    if (!readout) return;
    if (!swatch) {
      readout.textContent = "Reflectance — move the light across a surface.";
      return;
    }
    const name = swatch.querySelector(".swatch__name")?.textContent ?? "";
    const value = swatch.querySelector(".swatch__num")?.textContent ?? "";
    readout.textContent = `${name} — ${value} of light reflected.`;
  };

  swatches.forEach((swatch) => {
    swatch.addEventListener("pointermove", (event) => setLight(swatch, event.clientX, event.clientY));
    swatch.addEventListener("pointerdown", (event) => setLight(swatch, event.clientX, event.clientY));
    swatch.addEventListener("pointerleave", () => reset(swatch));
    swatch.addEventListener("focus", () => {
      const rect = swatch.getBoundingClientRect();
      setLight(swatch, rect.left + rect.width / 2, rect.top + rect.height / 2);
      announce(swatch);
    });
    swatch.addEventListener("blur", () => reset(swatch));
    swatch.addEventListener("pointerenter", () => announce(swatch));
    swatch.addEventListener("pointerleave", () => announce(null));
  });
}
