# VENUO Motion & UX Guidelines (Adapted from UI/UX Pro Max)

These rules govern how we bring the Stitch designs to life in `apps/web` without hurting performance on 3G/4G connections or violating WCAG 2.2 AA.

## 1. Animation & Motion Discipline
- **1–2 Key Elements Per View Max**: Animate only primary hero/section entrances (`.venuo-enter` / `<RevealOnScroll>`) on public discovery pages. Never animate checkout forms, price summaries, or gate scanner results.
- **GPU-Composited Properties Only**: Only animate `transform` and `opacity`. Never animate `width`, `height`, `top`, `left`, or `box-shadow` in loops.
- **Token Durations & Easing**:
  - `--duration-fast` (`120ms`): button press, hover, focus, stepper clicks
  - `--duration-normal` (`200ms`): card hover, tab/chip transitions
  - `--duration-slow` (`300ms`): modal/sheet & hero entrance (`--ease-enter`)
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` collapses all motion tokens to `0ms` and disables `.venuo-enter`.
- **Cancellable State**: Never wait for `transitionend` or `animationend` before updating React state (e.g., ticket quantity steppers, filter chips, locale switches).

## 2. Mobile Touch & Zero Layout Shift
- **Zero Tap Delay**: `touch-action: manipulation` is enabled on `button`, `[role="button"]`, and `a`.
- **44px+ Touch Targets & 8px+ Gaps**: All interactive buttons/steppers meet `min-h-[var(--touch-target-min)]` (`44px`) with at least `8px` (`gap-2`) spacing.
- **Zero Content Jumping (CLS)**: Reserve `aspect-video` / `aspect-[4/5]` on all images, and use `tabular-nums` + fixed-width counter slots on steppers and prices.

## 3. Resilient French/English Text & Accessibility
- **Long Token Wrapping**: Use `.venuo-wrap-anywhere` on order references, URLs, and QR payloads.
- **Focus Not Obscured**: `scroll-padding-top: 5rem` ensures sticky headers never cover keyboard-focused elements.
- **No Colour-Only Status**: Every status badge and error message pairs colour with an icon and clear text.
