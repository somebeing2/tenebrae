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
  chapters: Array<[string, string]>;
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
    chapters: [["What the eye loses", "When a surface returns almost no light, edges and depth cues weaken. The object has not disappeared; the visual evidence that describes its shape has been removed."], ["The material structure", "The nanotubes stand upright like a dense microscopic forest. Their spacing lets light enter, while repeated reflections increase the distance the light travels before the carbon absorbs it."], ["How it is measured", "Reflectance records the fraction of incoming light that returns. Vantablack's published figure is small enough that the remaining signal is overwhelmed by the shape cues a normal surface would provide."], ["How it is used", "Ultra-black coatings suppress stray reflections in telescopes, sensors, and optical instruments. Darkness here is an engineered performance, measured by what does not come back."], ["A surface, still present", "The coating does not make an object physically hollow. It changes the light available to the observer, so a real surface can look like a cut-out in the room."]],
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
    chapters: [["What the boundary means", "The horizon is defined by possible futures, not by a visible shell. An observer falling through it would not strike a wall at the boundary."], ["The geometry", "Near a black hole, spacetime is curved by the concentration of mass. The horizon marks the region where every future-directed path leads deeper inward rather than back to a distant observer."], ["What we can see", "The black centre is inferred from its effect on nearby light and matter. Accretion disks, lensing, and photon rings belong to the region outside the horizon."], ["Why it stays dark", "Once a ray crosses the horizon, its path cannot return to a distant observer. The darkness is a limit on communication, not a coloured surface."], ["The boundary is observer-dependent", "A distant observer can watch light from matter slow and fade near the horizon. The falling matter experiences its own local passage, which is why the horizon is a causal boundary rather than a physical shell."]],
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
    chapters: [["A cloud in front of a galaxy", "The Coalsack sits in front of the Milky Way's star field. Its darkness is a silhouette made by material between the stars and the observer."], ["What the dust does", "Dust grains scatter and absorb visible wavelengths. Dense regions extinguish the background until the cloud reads as a shape against a brighter field."], ["A place with structure", "The dark patch contains denser knots, filaments, and regions where new stars can form. A silhouette is not empty space; it is a map of material blocking the background."], ["A different view", "Infrared and other longer wavelengths can reveal parts of the cloud and the objects behind it. The same place changes when the observer changes the light."], ["Why the stars seem gone", "The background stars remain in their positions beyond the cloud. The Coalsack changes their visibility from our line of sight, turning depth and distance into a single near-black shape."]],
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
    chapters: [["Visible darkness", "A dust lane can look empty because visible light is scattered or absorbed before it reaches us. Human vision sees the missing signal, not the hidden object."], ["Changing the instrument", "Infrared has longer wavelengths than visible light and can pass through dusty regions more easily. Telescopes convert that invisible signal into a map we can inspect."], ["What infrared carries", "Infrared records heat and longer-wave emission from dust, stars, and planets. It can show both the cloud itself and sources behind regions that look blank in visible light."], ["A new image, not a new cloud", "Infrared does not switch the dust off. It gives the observer another route through the veil, revealing warm dust and objects that the visible image leaves out."], ["Every image is a filter", "A telescope never gives an unfiltered view of everything at once. Each wavelength selects different interactions between light and matter, so darkness can describe the instrument as much as the scene."]],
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
    chapters: [["Where the picture ends", "A singularity is not an image of a black object. It is a prediction inside general relativity, where the theory describes infinite density at a central point."], ["A limit in the model", "The prediction may describe a physical structure, or it may show that relativity is incomplete in that regime. Quantum effects are expected to matter there."], ["What the equations are saying", "The singularity appears when the mathematical description drives curvature and density beyond finite values. That result identifies a breakdown in the model rather than a photograph of a tiny black object."], ["Why it belongs here", "Singularity black is the atlas's one poetic study. It keeps the question visible without presenting an abstract idea as a measurable colour."], ["The unanswered centre", "A complete theory of gravity would need to describe this regime without losing physical meaning. Until then, the darkness names the boundary between a prediction and an observation."]],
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
  const probe = study.querySelector<HTMLElement>("[data-study-probe]");
  const probeField = study.querySelector<HTMLElement>(".darkness__probe-field");
  const probeLabel = study.querySelector<HTMLElement>("[data-probe-label]");
  const probeReadout = study.querySelector<HTMLElement>("[data-probe-readout]");
  const chapters = study.querySelector<HTMLElement>("[data-study-chapters]");
  const deepDive = document.querySelector<HTMLElement>("[data-study-deep-dive]");
  const cards = Array.from(atlas.querySelectorAll<HTMLButtonElement>("[data-darkness-card]"));

  const renderStudy = (key: string): void => {
    const selected = studies[key];
    if (!selected || !kicker || !title || !lede || !body || !facts || !source || !probeLabel || !probeReadout || !chapters) return;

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
    chapters.innerHTML = selected.chapters
      .map(([heading, copy]) => `<section><h4 class="mono dim">${heading}</h4><p>${copy}</p></section>`)
      .join("");
    if (deepDive) {
      deepDive.innerHTML = selected.chapters
        .map(([heading, copy]) => `<section><h4 class="mono dim">${heading}</h4><p>${copy}</p></section>`)
        .join("");
    }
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

  cards.forEach((card) => {
    card.classList.remove("is-active");
    card.setAttribute("aria-pressed", "false");
  });
  deepDive?.replaceChildren();
};

initDarknessAtlas();
