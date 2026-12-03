# Vantablack — Implementation Plan

## Product (revised after user clarification)

The original Streamlit piece was a black screen with an info panel. Its real purpose, per the
owner (high myopia, easily tired eyes), is an **eye-rest screen**: near-total darkness, a timer,
fullscreen, and a soft cue when the rest is over. The educational content is secondary.

**Root `/` — rest screen.**
- Pure #000000, muted greys, no grain; the clock is the brightest element.
- Timer with seconds (`mm:ss`, hours when long), presets 1/5/10/15/20/30/45/60 min and a custom
  decimal-minutes field (`1.5` → `01:30`).
- Clock always visible; controls fade after stillness and return on pointer/keyboard/tap.
- Starting a rest requests fullscreen; F toggles; screen wake lock while running.
- Pause/resume, +5 min, reset, hide-timer (true darkness).
- End: screen stays black, status "Session complete", chosen soft sound plays. Sounds are
  synthesised (chime / bell / pulse) plus a custom uploaded file stored in IndexedDB; volume
  control and Test button.
- `Space`, `R`, `F`, `T` shortcuts; tab title shows remaining time.

**`/learn.html` — the reading page.**
The previously built long-form page is retained: pointer-revealed wordmark, 99.965% figures,
reflectance light test, origin timeline, notes overlay. Linked from the rest screen and back.

## Implementation

- Vite multi-page build (`index.html` + `learn.html`), vanilla TypeScript, static `dist` output.
- `src/rest.ts` — timer state machine, fullscreen, wake lock, control veil, persistence.
- `src/audio.ts` — Web Audio synthesis and custom-sound storage/decode.
- `src/learn.ts` → existing modules (`main.ts`, `spotlight.ts`, `reveal.ts`, `lighttest.ts`).
- `src/styles/rest.css` — low-luminance rest UI; `main.css` — reading page + shared tokens.
- `public/manus-routes.json` lists `/` and `/learn.html` (static hosting has no directory index).

## Design

The rest screen is deliberately quieter than the reading page: one type family (Space Grotesk,
300 weight for the clock), tabular numerals, one hairline progress rule, a single cold accent
(`#cfd8e6`) used only at completion. Body text never exceeds ~6:1 contrast; the clock sits at
~9:1 but is large and thin. The reading page keeps its editorial, hairline, light-and-space
treatment from the approved Blueprint.

## Structure

```
vantablack/
  index.html          rest screen
  learn.html          reading page
  src/ rest.ts, audio.ts, learn.ts, main.ts, spotlight.ts, reveal.ts, lighttest.ts,
       styles/main.css, styles/rest.css
  public/ fonts/, favicon.svg, og.png, manus-routes.json
  vite.config.ts      multi-page inputs
```
