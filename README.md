# Tenebrae

A near-black screen for tired eyes. Its job is simple: give your eyes a place to rest, time
the rest, and call you back with a soft sound. The name comes from the Latin word for
shadows; the page about the darkest material ever made, Vantablack, is kept as a side room.

## The rest screen (`/`)

- **Pure black, low light.** Everything sits on `#000000` with muted greys; the timer is the
  brightest thing on the page.
- **Timer with seconds.** Presets 1 / 5 / 10 / 15 / 20 / 30 / 45 / 60 minutes, or a custom
  length in minutes (`1.5` becomes `01:30`). Hours are shown when the rest is long. The
  `+5` control is capped at 600 minutes and the resulting duration is remembered.
- **Always visible, never in the way.** The clock stays on screen; the controls fade after a
  few seconds of stillness and return when you move the mouse, tap, or press a key.
- **Fullscreen.** Starting a rest asks the browser for fullscreen so other tabs and windows
  disappear. `F` toggles it at any time.
- **End sound.** A soft chime, a low bell, or three soft tones, synthesised in the browser so
  there are no audio files to download. You can load your own audio file (kept in the browser
  between visits) and set the volume. `Test` plays the current choice.
- **Calls you back.** When the timer ends the screen stays black, the time turns `00:00`, a
  quiet line says the session is complete, and the chosen sound plays. If **Flash** is on, the
  whole screen flashes white at the same moment, so the sound and the light arrive together.
- **Stay on the page.** While a rest runs, leaving the tab pauses the timer and tells you why;
  the internal "Learn" link asks before it takes you away; closing or reloading prompts first.
  (A web page cannot block other apps. For that, use the system's focus mode.)
- **Details that help:** pause / resume, `+5` minutes, reset, `T` hides the timer entirely for
  true darkness, the screen is kept awake while resting, and the tab title shows the remaining
  time.

Keys: `Space` start/pause · `R` reset · `F` fullscreen · `T` hide timer.

## The reading page (`/learn.html`)

The long-form page about Vantablack (the pointer-revealed wordmark, the 99.965% figure, the
reflectance light test and the story of Surrey NanoSystems) is kept as a secondary page,
linked from the rest screen.

## Run it

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # static output in dist/
```

No backend and no database. Fonts are self-hosted; the only network request is the page
itself.

## Notes

- Sound needs one tap or click before the browser allows audio; starting a rest is enough.
- Custom sounds are stored in IndexedDB, so they survive reloads in the same browser.
- iPhone Safari does not support the Fullscreen API for web pages; the rest screen still works
  without it.

## Credits

Built by Kevin Joseph with Manus. An independent, non-commercial tribute.

Tenebrae is named for the Latin word for shadows. It is not affiliated with Surrey
NanoSystems; the Vantablack material is described here for interest only.

## Where it is hosted

The public site is https://somebeing2.github.io/tenebrae/, served by GitHub Pages from the
`gh-pages` branch of this repository. GitHub Pages serves project sites under `/<repo>/`, so
the build uses `PAGES_BASE=/tenebrae/`; page links inside the HTML are relative so the same
source also works at a domain root.

To publish an update, commit the source change as usual, then run `pnpm deploy:pages`.
