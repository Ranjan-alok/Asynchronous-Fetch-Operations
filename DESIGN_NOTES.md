# Design Notes

- **Mobile-First CSS Progression:** Base rules assume a narrow, single-column touch viewport. Expanding upward with `min-width` avoids overriding desktop styles on mobile and keeps CSS specificity flat.
- **Capability Queries over User-Agent Sniffing:** Using `@media (hover: hover) and (pointer: fine)` versus `(hover: none) and (pointer: coarse)` adapts accurately to hybrid devices (e.g., tablets with keyboards or touch laptops) without brittle device detection.
- **Externalized Configuration:** Breakpoints, touch thresholds, and loan rules live in `config.json` with environment variable overrides. `src/config.js` freezes the resulting object and fails fast on invalid values (e.g., `tablet >= desktop`) before the UI initializes.
- **Touch Target & Gesture Safety:** Interactive controls enforce a `44px` minimum target size. Horizontal swipes (`borrow`/`return`) require crossing `swipeThresholdPx` and use `touch-action: pan-y` so vertical scrolling is not hijacked.
