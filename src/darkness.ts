const initDarknessAtlas = (): void => {
  const atlas = document.querySelector<HTMLElement>("[data-darkness]");
  const readout = document.querySelector<HTMLElement>("[data-darkness-readout]");
  if (!atlas || !readout) return;

  const cards = Array.from(atlas.querySelectorAll<HTMLButtonElement>("[data-darkness-card]"));

  const select = (card: HTMLButtonElement): void => {
    cards.forEach((item) => {
      const active = item === card;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    const name = card.querySelector<HTMLElement>(".darkness-card__name")?.textContent ?? "";
    const verb = card.querySelector<HTMLElement>(".darkness-card__verb")?.textContent ?? "";
    readout.textContent = `${name} · ${verb}`;
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => select(card));
    card.addEventListener("focus", () => select(card));
  });
};

initDarknessAtlas();
