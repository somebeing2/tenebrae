# Vantablack

An interactive study in lightlessness. Vantablack is a coating of vertically aligned carbon
nanotubes that absorbs 99.965% of visible light. This site is a small monument to that number:
a pure-black room where the wordmark only exists while your light is on it.

## What's here

- **Hero** — a full-viewport #000000 field; the VANTABLACK wordmark is almost invisible until a
  soft radial light follows your pointer and reveals it through a mask.
- **Definition** — what the material actually is: a forest of nanotubes, not a paint.
- **Measurements** — animated figures and a logarithmic reflectance comparison against black
  paint and black velvet.
- **Light test** — three black surfaces lit by your pointer; each returns a glow proportional
  to its real reflectance.
- **Origin** — from Surrey NanoSystems' first demonstration in 2014 to the Anish Kapoor
  controversy and its use in space optics.
- **Notes overlay** — the "?" panel, fullscreen toggle, keyboard shortcuts.

## Run it

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # static output in dist/
```

No backend, no database. Fonts (Space Grotesk, IBM Plex Mono) are self-hosted; the only
network request is for the page itself.

## Accessibility

The site honours `prefers-reduced-motion`, keeps native cursors, exposes a skip link, uses
semantic landmarks and a focus-trapped dialog, and gives the light test a keyboard path with
an `aria-live` readout.

## Credits

Built by Kevin Joseph. Vantablack® is a registered trademark of Surrey NanoSystems; this is an
independent, non-commercial tribute. Figures follow Surrey NanoSystems' published measurements.
