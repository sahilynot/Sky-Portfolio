# sahilore.vercel.app

An animated one-page resume for Sahil Kumar. Plain HTML, CSS and a small script, no build step, no dependencies.

## How the scroll works

Scroll-driven animations are native CSS: `animation-timeline: view()` for section reveals and
`animation-timeline: scroll(root)` for the hero name, the floating code window, the cloud drift and
the reading progress bar. The animation runs on the compositor, so there is no scroll listener and no
JavaScript per frame.

Browsers without `animation-timeline` get the same content with an IntersectionObserver reveal
fallback (`app.js` adds a `no-sda` class). `prefers-reduced-motion` turns all motion off.

## Files
- `index.html`: the page and all copy
- `styles.css`: layout, sky theme and the scroll-driven keyframes
- `app.js`: nav active state, fallback reveal, footer year
