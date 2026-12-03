# Vantablack — ToDo

## [x] Hero: pure-black full-viewport opening with pointer-revealed wordmark
- Full-viewport #000000 hero; VANTABLACK wordmark barely visible at rest (#191919).
- A soft radial light follows the cursor and reveals the wordmark through a mask; the light is lerped at 0.11 so it has weight.
- Grain and vignette (lamp falloff) for depth; mono readouts in the corners (IST clock, #000000).
- Idle: light drifts on its own; touch: dragging moves the light; reduced motion snaps the light with no drift.

## [x] Scroll narrative sections: definition, statistics, origin and story
- Manifesto defining Vantablack and the 99.965% figure, with a hairline aside on depth perception.
- Animated counters for 99.965% absorption, 0.036% reflectance at 700 nm, ~20 nm tubes, 2014.
- Reflectance comparison bars (black acrylic 2.5%, black velvet 0.5%, Vantablack 0.036%) that animate in on a logarithmic scale.
- Timeline: 2014 Surrey NanoSystems, Vantablack S-VIS/VBx2, the Anish Kapoor / Black 2.0 controversy, space optics.
- Sections reveal with an 8 px rise + fade; `noscript` shows all content without animation.

## [x] Interactive absorption / light test
- Three surfaces respond to the pointer as a light source; glow scales with real reflectance (2.5%, 0.5%, 0.036%).
- Works with pointer, touch drag, and keyboard focus (centre-lit swatch), with an aria-live reflectance readout.
- Caveat states that a display cannot render true Vantablack and #000000 is the floor.

## [x] Information overlay, fullscreen and footer
- "?" affordance opens a full-screen notes panel with the OLED explanation, controls, and trademark note.
- Close on click, Esc, or Close; focus trapped and returned to the trigger.
- F toggles fullscreen, Esc closes overlays, "?" opens notes; shortcuts listed in the panel.
- Footer with credits/source link and a 1 px scroll-progress hairline.

## [x] Responsive, accessible and fast
- Fluid type, mobile/tablet layouts, no horizontal scroll; touch spotlight and stacked swatches.
- Skip link, landmarks, focus-visible rings, dialog semantics, aria-live; body copy 6.07:1, dim labels 4.5:1.
- Self-hosted fonts (no CDN), inline grain, single route, static build in ~370 ms; `prefers-reduced-motion` honoured.

## [x] Delivery
- `app.config.ts` logo, favicon, OG image, `manus-routes.json`, static build config (`dist`).
- Checkpoint 25f2028 pushed to `origin/main`; source mirrored to github.com/somebeing2/vantablack.
