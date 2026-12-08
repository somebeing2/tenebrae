type Study = {
  kicker: string;
  title: string;
  lede: string;
  body: string;
  facts: Array<[string, string]>;
  source: string;
  sourceLabel: string;
};

const studies: Record<string, Study> = {
  vanta: {
    kicker: "01 · material",
    title: "Vantablack",
    lede: "A surface engineered to keep visible light from finding its way back out.",
    body: "Its coating is a dense forest of vertically aligned carbon nanotubes. Light enters the gaps, bounces between the tubes, and is absorbed instead of returning as a clear reflection. The surface can still have a shape, but the missing reflection removes many of the cues the eye uses to read that shape.",
    facts: [["Mechanism", "Absorption"], ["Reflectance", "up to 0.035%"], ["Scale", "nanotube forest"]],
    source: "https://www.vantablack.co.uk/vantablack-technology",
    sourceLabel: "Vantablack technology",
  },
  horizon: {
    kicker: "02 · boundary",
    title: "Event horizon",
    lede: "A boundary where the geometry of spacetime closes every outward route.",
    body: "An event horizon is not a material surface. It is the point around a black hole beyond which the escape speed exceeds the speed of light. Light crossing it can still move locally, but every possible future path leads deeper inward, so no signal from inside reaches a distant observer. The dark centre we see is surrounded by light from hot matter outside the horizon.",
    facts: [["Mechanism", "Light cannot escape"], ["Boundary", "event horizon"], ["Visible clue", "accretion disk"]],
    source: "https://science.nasa.gov/universe/black-holes/anatomy/",
    sourceLabel: "NASA Black Hole Anatomy",
  },
  coalsack: {
    kicker: "03 · dust cloud",
    title: "Coalsack",
    lede: "A dark nebula that hides the stars behind it rather than removing them.",
    body: "The Coalsack is a dense cloud of interstellar dust about 600 light-years away. Dust grains scatter and absorb visible wavelengths along our line of sight, leaving a dark patch against the Milky Way. The stars have not gone out: the cloud has moved between them and us. Longer wavelengths can pass through parts of the veil more easily.",
    facts: [["Mechanism", "Visible light blocked"], ["Distance", "about 600 light-years"], ["Object type", "dark nebula"]],
    source: "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-caldwell-catalog/caldwell-99/",
    sourceLabel: "NASA Caldwell 99",
  },
  infrared: {
    kicker: "04 · wavelength",
    title: "Infrared veil",
    lede: "Darkness can be a limitation of the wavelength we chose to look through.",
    body: "Dust that is opaque in visible light scatters longer infrared wavelengths less efficiently. Infrared instruments can therefore detect objects and warm dust hidden behind a visible dark cloud. The cloud has not become transparent in an absolute sense; we have changed the kind of light used to map what lies beyond it.",
    facts: [["Mechanism", "Longer wavelengths"], ["Human vision", "cannot see infrared"], ["What changes", "the view, not the cloud"]],
    source: "https://science.nasa.gov/mission/webb/science-overview/science-explainers/infrared-astronomy/",
    sourceLabel: "NASA Infrared Astronomy",
  },
  singularity: {
    kicker: "05 · limit",
    title: "Singularity black",
    lede: "A name for the edge of what a picture, a theory, or a word can contain.",
    body: "Here the atlas leaves observable colour behind. In general relativity, a singularity is the point predicted at the centre of a black hole where the theory reaches infinite density and stops giving a complete physical description. Whether that prediction describes a real structure or marks the limit of the theory is unknown. This study is a deliberate coda, not a scientific colour.",
    facts: [["Status", "poetic coda"], ["Theory", "general relativity"], ["Question", "where the model ends"]],
    source: "https://science.nasa.gov/universe/black-holes/anatomy/",
    sourceLabel: "NASA Black Hole Anatomy",
  },
};

const initDarknessAtlas = (): void => {
  const atlas = document.querySelector<HTMLElement>("[data-darkness]");
  const readout = document.querySelector<HTMLElement>("[data-darkness-readout]");
  const study = document.querySelector<HTMLElement>("[data-darkness-study]");
  if (!atlas || !readout || !study) return;

  const kicker = study.querySelector<HTMLElement>("[data-study-kicker]");
  const title = study.querySelector<HTMLElement>("[data-study-title]");
  const lede = study.querySelector<HTMLElement>("[data-study-lede]");
  const body = study.querySelector<HTMLElement>("[data-study-body]");
  const facts = study.querySelector<HTMLElement>("[data-study-facts]");
  const source = study.querySelector<HTMLAnchorElement>("[data-study-source]");

  const cards = Array.from(atlas.querySelectorAll<HTMLButtonElement>("[data-darkness-card]"));

  const renderStudy = (key: string): void => {
    const selected = studies[key];
    if (!selected || !kicker || !title || !lede || !body || !facts || !source) return;

    kicker.textContent = selected.kicker;
    title.textContent = selected.title;
    lede.textContent = selected.lede;
    body.textContent = selected.body;
    facts.innerHTML = selected.facts
      .map(([label, value]) => `<div><dt class="mono dim">${label}</dt><dd>${value}</dd></div>`)
      .join("");
    source.href = selected.source;
    source.textContent = selected.sourceLabel;
  };

  const select = (card: HTMLButtonElement): void => {
    cards.forEach((item) => {
      const active = item === card;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    const name = card.querySelector<HTMLElement>(".darkness-card__name")?.textContent ?? "";
    const verb = card.querySelector<HTMLElement>(".darkness-card__verb")?.textContent ?? "";
    readout.textContent = `${name} · ${verb}`;
    renderStudy(card.dataset.darknessCard ?? "vanta");
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => select(card));
    card.addEventListener("focus", () => select(card));
  });

  document.querySelectorAll<HTMLAnchorElement>("[data-study-jump]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const key = link.dataset.studyJump;
      const card = cards.find((item) => item.dataset.darknessCard === key);
      if (!card) return;

      select(card);
      document.querySelector<HTMLButtonElement>("[data-info-close]")?.click();
      window.setTimeout(() => card.scrollIntoView({ behavior: "smooth", block: "center" }), 460);
    });
  });

  select(cards[0]);
};

initDarknessAtlas();
