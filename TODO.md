# Vantablack — ToDo

## [ ] Hero: pure-black full-viewport opening with pointer-revealed wordmark
- Full-viewport #000000 hero; VANTABLACK wordmark barely visible at rest (~5% opacity).
- A soft radial light follows the cursor and reveals the wordmark through a mask; the light has weight (lerped), not a jittery follower.
- Subtle grain and vignette for depth; mono instrument readouts in the corners.
- Idle/touch: light drifts on its own; on touch devices dragging moves the light; tap-friendly.
- Reduced motion: static readable composition, no drift.

## [ ] Scroll narrative sections: definition, statistics, origin and story
- Manifesto section defining Vantablack and the 99.965% figure.
- Animated counters for 99.965% absorption, 0.036% reflectance, 2014 origin at Surrey NanoSystems.
- Reflectance comparison bars (black acrylic, black velvet, Vantablack) that animate into view.
- Timeline: 2014 Surrey NanoSystems, Vantablack VBx2, Anish Kapoor controversy / Black 3.0, space and engineering applications.
- Each section reveals with an 8 px rise + fade; content remains fully readable without JS animations.

## [ ] Interactive absorption / light test
- Three surfaces (black acrylic ~2.5%, black velvet ~0.5%, Vantablack 0.035%) respond to the pointer as a light source.
- Each swatch's returned glow is proportional to its real reflectance, making the difference visible.
- Works with pointer, touch drag, and keyboard (arrow keys move the light); aria-live readout of the active surface.

## [ ] Information overlay, fullscreen and footer
- "?" affordance opens a full-screen info panel with the OLED explanation and keyboard/touch hints.
- Close on click, Esc, or the close control; focus is trapped and returned to the trigger.
- F for fullscreen toggle, Esc closes overlays; shortcuts listed in the panel.
- Minimal footer with credits and the 1 px scroll-progress hairline.

## [ ] Responsive, accessible and fast
- Mobile and tablet layouts: fluid type, no horizontal scroll, touch spotlight.
- Semantic landmarks, skip link, visible focus states, dialog semantics, alt/aria labels.
- Self-hosted fonts (no Tailwind/browser CDN), inline grain, single static route, buildable with `pnpm build`.
- `prefers-reduced-motion` honored across drift, reveals and counters.

## [ ] Delivery
- Project metadata/favicon/OG, `manus-routes.json`, static build config.
- Checkpoint pushed to `origin/main`; source mirrored to the user's GitHub under Vantablack.
