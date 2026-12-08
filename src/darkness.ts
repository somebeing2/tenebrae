type Study = {
  kicker: string;
  title: string;
  lede: string;
  body: string[];
  facts: Array<[string, string]>;
  source: string;
  sourceLabel: string;
  probeLabel: string;
  probeReadout: string;
};

const studies: Record<string, Study> = {
  vanta: {
    kicker: "01 · material",
    title: "Vantablack",
    lede: "A surface engineered to keep visible light from finding its way back out.",
    body: [
      "Its coating is a dense forest of vertically aligned carbon nanotubes. Light enters the gaps, bounces between the tubes, and is absorbed instead of returning as a clear reflection.",
      "The surface can still have a shape, but the missing reflection removes many of the cues the eye uses to read that shape. The original Vantablack study continues below with measurements, comparisons, and the history of the coating.",
    ],
    facts: [["Mechanism", "Absorption"], ["Reflectance", "up to 0.035%"], ["Scale", "nanotube forest"]],
    source: "https://www.vantablack.co.uk/vantablack-technology",
    sourceLabel: "Vantablack technology",
    probeLabel: "Move the light across the material",
    probeReadout: "Light returns: almost none",
  },
  horizon: {
    kicker: "02 · boundary",
    title: "Event horizon",
    lede: "A boundary where the geometry of spacetime closes every outward route.",
    body: [
      "An event horizon is not a material surface. It is a boundary in spacetime around a black hole. Beyond it, every possible outward route would require moving faster than light.",
      "Light crossing the horizon still moves locally, but its future points inward. The dark centre is surrounded by light from hot matter outside the horizon, including an accretion disk and distorted rings of escaping light.",
    ],
    facts: [["Mechanism", "Light cannot escape"], ["Boundary", "event horizon"], ["Visible clue", "accretion disk"]],
    source: "https://science.nasa.gov/universe/black-holes/anatomy/",
    sourceLabel: "NASA Black Hole Anatomy",
    probeLabel: "Move the light toward the boundary",
    probeReadout: "Light returns: from outside only",
  },
  coalsack: {
    kicker: "03 · dust cloud",
    title: "Coalsack",
    lede: "A dark nebula that hides the stars behind it rather than removing them.",
    body: [
      "The Coalsack is a dense cloud of interstellar dust about 600 light-years away. Dust grains scatter and absorb visible wavelengths along our line of sight, leaving a dark patch against the Milky Way.",
      "The stars have not gone out. The cloud has moved between them and us, turning a crowded star field into a silhouette. At other wavelengths, the same region can reveal structure that visible light hides.",
    ],
    facts: [["Mechanism", "Visible light blocked"], ["Distance", "about 600 light-years"], ["Object type", "dark nebula"]],
    source: "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-caldwell-catalog/caldwell-99/",
    sourceLabel: "NASA Caldwell 99",
    probeLabel: "Move the light across the dust",
    probeReadout: "Visible light returns: blocked",
  },
  infrared: {
    kicker: "04 · wavelength",
    title: "Infrared veil",
    lede: "Darkness can be a limitation of the wavelength we chose to look through.",
    body: [
      "Dust that is opaque in visible light scatters longer infrared wavelengths less efficiently. Infrared instruments can therefore detect objects and warm dust hidden behind a visible dark cloud.",
      "The cloud has not become transparent in an absolute sense. We have changed the kind of light used to map what lies beyond it, translating wavelengths that human eyes cannot see into an image we can read.",
    ],
    facts: [["Mechanism", "Longer wavelengths"], ["Human vision", "cannot see infrared"], ["What changes", "the view, not the cloud"]],
    source: "https://science.nasa.gov/mission/webb/science-overview/science-explainers/infrared-astronomy/",
    sourceLabel: "NASA Infrared Astronomy",
    probeLabel: "Change the wavelength of the light",
    probeReadout: "Infrared returns: hidden structure",
  },
  singularity: {
    kicker: "05 · limit",
    title: "Singularity black",
    lede: "A name for the edge of what a picture, a theory, or a word can contain.",
    body: [
      "Here the atlas leaves observable colour behind. In general relativity, a singularity is the point predicted at the centre of a black hole where the theory reaches infinite density and stops giving a complete physical description.",
      "Whether that prediction describes a real structure or marks the limit of the theory is unknown. This study is a deliberate coda, not a scientific colour: darkness as the place where an image and a model both stop.",
    ],
    facts: [["Status", "poetic coda"], ["Theory", "general relativity"], ["Question", "where the model ends"]],
    source: "https://science.nasa.gov/universe/black-holes/anatomy/",
    sourceLabel: "NASA Black Hole Anatomy",
    probeLabel: "Move the light toward the limit",
    probeReadout: "Light returns: the question remains",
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
  const continuation = study.querySelector<HTMLAnchorElement>("[data-study-continue]");
  const probe = study.querySelector<HTMLElement>("[data-study-probe]");
  const probeField = study.querySelector<HTMLElement>(".darkness__probe-field");
  const probeLabel = study.querySelector<HTMLElement>("[data-probe-label]");
  const probeReadout = study.querySelector<HTMLElement>("[data-probe-readout]");
  const cards = Array.from(atlas.querySelectorAll<HTMLButtonElement>("[data-darkness-card]"));

  const renderStudy = (key: string): void => {
    const selected = studies[key];
    if (!selected || !kicker || !title || !lede || !body || !facts || !source || !probeLabel || !probeReadout) return;

    kicker.textContent = selected.kicker;
    title.textContent = selected.title;
    lede.textContent = selected.lede;
    body.innerHTML = selected.body.map((paragraph) => `<p>${paragraph}</p>`).join("");
    facts.innerHTML = selected.facts
      .map(([label, value]) => `<div><dt class="mono dim">${label}</dt><dd>${value}</dd></div>`)
      .join("");
    source.href = selected.source;
    source.textContent = selected.sourceLabel;
    study.dataset.studyKey = key;
    probeLabel.textContent = selected.probeLabel;
    probeReadout.textContent = selected.probeReadout;
    if (continuation) continuation.hidden = key !== "vanta";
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

  const moveProbe = (event: PointerEvent): void => {
    if (!probe || !probeField) return;
    const rect = probe.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
    probe.style.setProperty("--probe-x", `${((x / rect.width) * 100).toFixed(2)}%`);
    probe.style.setProperty("--probe-y", `${((y / rect.height) * 100).toFixed(2)}%`);
    probeField.classList.add("is-lit");
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => select(card));
    card.addEventListener("focus", () => select(card));
  });

  probe?.addEventListener("pointermove", moveProbe);
  probe?.addEventListener("pointerdown", moveProbe);
  probe?.addEventListener("pointerleave", () => probeField?.classList.remove("is-lit"));
  probe?.addEventListener("focus", () => {
    probe.style.setProperty("--probe-x", "50%");
    probe.style.setProperty("--probe-y", "50%");
    probeField?.classList.add("is-lit");
  });
  probe?.addEventListener("blur", () => probeField?.classList.remove("is-lit"));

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
