# Vantablack — Implementation Plan

## Product

Rebuild the original Streamlit "black screen" piece (repo `somebeing2/personal-projects`, folder
`Vantablack/`) as a standalone, responsive, single-page website. The Streamlit wrapper (fixed
1000 px iframe, Tailwind CDN, broken fullscreen inside frames) is dropped entirely; the page is
now the site itself.

Core experience, in order:

1. **Hero — "Adjust your eyes."** Full-viewport #000000. A giant VANTABLACK wordmark sits at ~5%
   visibility; a soft radial light follows the pointer (or drifts on its own on touch/reduced
   motion) and reveals the letterforms through a CSS mask. Grain + vignette give the black depth.
2. **Manifesto.** Editorial definition of the material, thin hairline rules.
3. **Numbers.** Animated counters (99.965% absorption, 0.036% reflectance, 2014, ~430 K m²…)
   plus a reflectance comparison with animated bars.
4. **Light test.** Interactive comparison of three surfaces (black acrylic, black velvet,
   Vantablack). The pointer is the light source; each swatch returns a glow proportional to its
   real reflectance, making the difference visible without a chart.
5. **Story.** Timeline: 2014 Surrey NanoSystems, VBx2, Anish Kapoor / Black 3.0, space applications.
6. **Info overlay** — the original "?" affordance, restated as an elegant full-screen panel
   (OLED explanation, shortcuts), close on click/Esc; **fullscreen** toggle (F), credits footer.

## Implementation approach

- **Stack:** Vite + vanilla TypeScript, zero runtime framework. Canvas not required; the light
  test uses layered radial gradients driven by CSS variables, which keeps it cheap and crisp.
- **Structure:**
  - `index.html` — semantic landmarks, metadata, inline no-flash background.
  - `src/main.ts` — bootstrap, cursor/pointer model, overlay, fullscreen, scroll progress.
  - `src/spotlight.ts` — pointer smoothing, mask coordinates, idle drift, touch drag.
  - `src/reveal.ts` — IntersectionObserver reveal system + counters.
  - `src/lighttest.ts` — three-surface reflectance interaction.
  - `src/styles/main.css` — design tokens, layout, components.
  - `public/fonts/*` — self-hosted woff2 (no CDN dependency, as the old page had).
  - `public/manus-routes.json` — single route `/`.
- **Build/deploy:** static output `dist` via `pnpm build`; no server, no database.
- **Performance:** no images beyond a generated grain texture (inline SVG), fonts preloaded,
  `prefers-reduced-motion` disables drift/reveal transitions and shows content immediately.
- **Accessibility:** skip link, real headings, focus-visible rings, overlay as `role="dialog"`
  with focus trap and Esc, contrast ≥ 4.5:1 for body copy, full keyboard control of the light test.

## Design

**Movement:** Brutalist minimalism meets light-and-space installation art (Turrell, Eliasson)
— the page is a room, not a brochure.

- **Core principles:** darkness as material, not backdrop; information emerges only when sought;
  hairline precision (1 px rules, 10 px microcopy); one accent of cold light, everything else gray.
- **Color philosophy:** true #000000 fields (OLED pixels off), text in warm-neutral grays
  (#f2f2f0 → #8a8a88 → #4a4a48), hairline #1a1a1a. The single accent is "starlight"
  `#cfd8e6`, used only where light is being discussed. No gradients for decoration — gradients
  only represent light falling off.
- **Layout:** full-bleed sections, content hung on a left rule at 12vw, asymmetric margins,
  oversized numerals, captions rotated or set in mono. No cards, no centered marketing grid.
- **Signature elements:** (1) the masked wordmark revealed by the pointer; (2) a 1 px hairline
  that runs the height of the page and marks scroll progress; (3) mono "instrument readouts"
  in corners (coordinates, % absorbed, FPS-free).
- **Interaction philosophy:** the site withholds. Nothing glows until you move toward it.
  Hover is light; scrolling is descent.
- **Animation:** 0.6–1.2 s ease-out fades, 8 px rise on reveal, counters easing over 1.6 s,
  pointer light lerped at 0.12 for a heavy, physical feel. No bounce, no spring.
- **Typography:** self-hosted **Space Grotesk** (300/400/500) for display + body; **IBM Plex
  Mono** (400) for microcopy and readouts. Wordmark: 500 weight, 0.22em tracking, clamp(2.6rem,
  13vw, 12rem). Body 16–18 px, line-height 1.7.
- **Brand essence:** the darkest place on the internet, for people curious about light.
  Personality: severe, quiet, precise.
- **Brand voice:** terse, scientific, slightly poetic. Lines: "99.965% of the light that hits it
  never leaves." / "You are looking at nothing. That is the point."
- **Wordmark & logo:** VANTABLACK set in tracked Space Grotesk with a 1 px underline that only
  spans the final K; the favicon is a black square with a 1 px starlight edge.
- **Signature color:** Starlight `#cfd8e6`.

## Structure

```
vantablack/
  index.html
  package.json
  tsconfig.json
  public/ fonts/, favicon.svg, manus-routes.json, og.png
  src/ main.ts, spotlight.ts, reveal.ts, lighttest.ts, styles/main.css
```
