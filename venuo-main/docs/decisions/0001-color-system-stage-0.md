# 0001 — Color System Stage 0 (token fixes, CI guards, coded preview)

Status: Implemented, pending product-owner review of the Storybook preview (`Foundations/Color System Preview`) per Directive §4.1.8/§17.

## What this closes

`packages/ui/src/tokens/tokens.css` approximated the official palette (Directive §4.1.1/§4.1.2) but deviated from it in several places, and the repo had no automated contrast check, no lint guard against raw colors/banned gradients, and no coded preview artifact — all required by §4.1.7/§4.1.8 before any page work continues.

## Applied now, as directive-endorsed "safe defaults" (§4.1.4 explicitly says to build these so work isn't blocked)

- **Warning split from Gold** (§4.1.4 item 3): `--warning` now points at its own `#B7791F` amber instead of aliasing Gold Thread. `--warning-foreground` is Charcoal (4.92:1 — White fails at 3.64).
- **Charcoal introduced as light-theme body text** (§4.1.1): `--foreground` now resolves to Deep Charcoal `#171717` on light surfaces instead of Indigo, matching the palette's stated role split (Indigo = nav/dark surfaces, Charcoal = light-surface text).
- **Info corrected**: `--info` changed from an arbitrary blue (`#1d4ed8`) to the directive's actual `#315B9A`.
- **Border-strong added** (§4.1.4 item 4): `--border-strong: #8A8276` now backs every interactive form-control boundary (`Input`, `SelectTrigger`, `Checkbox`, `RadioGroup`). The existing `--border` stays decorative-only (Card, Table, Dialog, Tooltip, Badge outline, etc. — all explicitly allowed to stay decorative per §4.1.3's own table).
- **Hover/active formalized** (§4.1.4 item 5): light-theme `--primary-hover`/`--primary-active` now use the directive's proposed mix values (`#B33F2A` / `#A13B28`) instead of an undocumented ad hoc value; wired into the `Button` primary variant's `active:` state, which previously had no color change on press.
- **Status token de-duplication** (§4.1.7 item 6): `--status-invalid` now aliases `--destructive` and `--status-cancelled` now aliases `--venuo-stone-600`, instead of both repeating the same literal hex under a second name — caught by the new duplicate-value test (see below).
- **Two approved gradients only** (§4.1.6): added `--gradient-hero-cinematic` (Indigo→Charcoal) and `--scrim-image` (Charcoal→transparent) as the only background-image tokens in the system, exposed as `bg-hero-cinematic` / `bg-scrim-image` Tailwind utilities. No other gradient exists anywhere in the codebase.
- **QR tokens** (§4.1.5): added theme-invariant `--qr-foreground`/`--qr-background` (Charcoal/White, never overridden in the dark block) and moved `TicketCard`'s QR block off hardcoded `bg-white`/`text-black` onto them — "QR codes are ALWAYS black on white in every theme" now holds regardless of which theme is active, by construction.
- **Font pairing decided**: switched from Inter/Space Grotesk to the directive's proposed Plus Jakarta Sans (interface) / Bricolage Grotesque (display), per explicit product-owner confirmation — not shown as a side-by-side option.
- **Display-face leaks fixed** (§4.1.10 — "never in forms, prices, the checkout, or the scanner"): found and fixed the display face reaching content it's banned from across the shared `Button` component, `StatusBadge`, the shared `Price` component (so every price everywhere inherits the fix), the scanner result headline, the payment-status title, the ticket quantity stepper and "Total" label in `ticket-selection.tsx`, and the `+237` prefix in `PhoneInput`. All now use the interface font.
- **Scanner result screen**: the `VALID` result was rendering a filled Laterite primary button ("Scan Next Ticket"), which §4.1.4 item 2 / §9.2 explicitly forbid on any scanner result (a result must never be mistakable for a call to action). Changed to the neutral `secondary` variant unconditionally.

## Explicitly NOT adopted — still pending written sign-off

**All of §4.1.9** (supporting shades, the Success/Error token refinements, the full dark/light theme mapping, the Gold-on-indigo focus ring) remains unapplied. The Stage 0 token set here builds strictly to the ratified §4.1.1–§4.1.7 baseline. If §4.1.9 is later approved, several of the choices above (e.g. the hover/active values this log just formalized, which §4.1.9 explicitly supersedes) will need to be revisited together, not patched piecemeal.

**§4.1.10's font pairing** was treated as decided per the product owner's explicit confirmation in this task, not left as the "2-3 options" the directive otherwise asks the preview to show.

## Pre-existing banned-gradient usage found and fixed

Turning on the lint guard immediately surfaced five Stitch-generated (`// same as Stitch design`), un-rebuilt gradient overlays — exactly what §17.1's "do not paste generated markup into production" warns about — all swapped to the one approved `bg-scrim-image` token with no visual change intended (same Charcoal-to-transparent fade):
`components/venuo/home-hero.tsx` (two stacked scrims — the second, horizontal one had no approved token and was dropped rather than invented; revisit with design review if a side-fade is still needed), `features/home/tour-section.tsx`, `features/home/home-discovery.tsx`, `app/[locale]/(public)/shows/[city]/[showSlug]/page.tsx`. Two `backdrop-blur-md` chips in the same two `features/home` files were removed alongside their gradients (blur is banned outright per §4.1.6 pending approval; these were decorative, not functional, so removing them is lossless).

`packages/ui/src/components/dialog.tsx`'s `DialogOverlay` also uses `backdrop-blur-[2px]` — a conventional modal-dimming scrim, not decorative glassmorphism. Left as-is: it's a different, more defensible use than the ones above (removing it would be a real UX regression, not a lossless trim), and — see the lint-pipeline gap below — `packages/ui` isn't linted yet anyway, so it isn't silently bypassing an active check. Flagging it here so it gets explicit sign-off once `packages/ui` is linted, rather than being removed unilaterally.

Also found and fixed: both `EventCard`'s "from" price and `TicketCategoryRow`'s per-category price (`cards.tsx` and `ticket-selection.tsx`) were rendering in Gold Thread text on White/Ivory cards — §4.1.3 puts that at 1.84–2.07:1, failing even the 3:1 floor, on two of the most-repeated price displays in the entire purchase journey. Both changed to inherit the card's normal (Charcoal) text color.

## Contrast regressions the automated test caught (and fixed) that static review missed

Running the new suite before trusting it by eye turned up real failures — exactly why §4.1.7 asks for an automated check rather than a hand-verified table:

- **Dark-theme status badges were badly broken.** `StatusBadge`'s dark-theme `*-bg` values were separately tuned to *dark* tints (e.g. `status-valid-bg: #123828`), but the status text colors (Forest/Destructive/Stone/dark-red) don't change between themes — pairing a dark tint with an already-dark text color tanked contrast to as low as **1.53:1** (sold-out) and **1.93–2.44:1** (valid/invalid/expired/cancelled), all far below the 4.5:1 floor. Fix: removed the dark-theme `*-bg` overrides entirely so every status pill uses the same pale tint in both themes — a light pill reads fine floating on a dark page, and this needed no new colors.
- **Already-scanned / pending text failed in *both* themes.** My first pass aliased both to `--warning` (#B7791F) directly, but Warning is tuned as a *fill* color (§4.1.3 pairs it with Charcoal text, e.g. "Charcoal on Warning: 4.92 Pass") — used as small *text* on its own pale tint it only reached 3.27–3.75:1. Fix: added one new primitive, `--venuo-amber-text-700` (#8A5A10), darker than `--venuo-amber-600` specifically for this role, aliased by both `--status-already-scanned` and `--status-pending` (one token, two aliases — not a duplicate-hex regression).
- **The "Laterite text" pairing itself was mis-specified initially** — checked against `--background` (Ivory, 4.30:1, fails) instead of `--surface` (White, 4.83:1, passes), matching §4.1.3's actual distinction between the two. Corrected the pairing, and added a comment on the `Button` `link` variant: it's White-surface-only — it fails on both Ivory and Indigo.

## Pre-existing lint-config gap fixed in passing

`apps/web/eslint.config.mjs` had no `ignores` entry, so `eslint .` was linting the compiled `.next/` build output (thousands of webpack-generated `no-unused-vars`/`no-explicit-any`/etc. warnings and errors with nothing to do with VENUO's source). Added `ignores: ['.next/**', 'next-env.d.ts']` so `pnpm lint` actually reports on real source again. Confirmed afterward that none of the new color-guard or service-isolation rules had ever fired a false positive on this noise — it was purely from files outside `src/`.

## Pre-existing bug fixed in passing

`globals.css`'s `@theme inline` block had `--status-invalid-bg: var(--status-invalid-bg);` — missing the `--color-` prefix, so it was a self-referencing no-op rather than registering a Tailwind theme key. `bg-status-invalid-bg`/`text-status-invalid-bg` (used by `StatusBadge`'s `INVALID`/`FAILED` states) were silently not generating a background utility at all. Fixed to `--color-status-invalid-bg`, matching every other status token's pattern.

## Known gaps carried forward, not fixed here

- **`packages/ui` has no working lint pipeline at all** (`"lint": "echo ..."` placeholder, pre-existing). The new color/gradient guard (`no-restricted-syntax` in `packages/config/eslint/base.mjs`) is wired into `apps/web`'s existing ESLint config (now covering `src/**`, not just `src/components/**`), which is real and enforced today. Wiring an equivalent pipeline into `packages/ui` itself needs `eslint` + `@typescript-eslint/parser` as new devDependencies — a small, separate decision deserving its own one-line justification per the directive's own dependency policy (§6.2), not bundled into this task.
- **The `Button` `link` variant only passes contrast on White surfaces** (fails on both Ivory background and Indigo dark surfaces — see above). It isn't currently used anywhere in the app; flagging here so it doesn't get dropped onto the wrong surface without a fix.
- **Raw `text-white`/`bg-black/NN` keyword usage over hero/card photography was left alone.** The same files touched above (`home-hero.tsx`, `tour-section.tsx`, `home-discovery.tsx`, the show detail page) use bare Tailwind `white`/`black` for text and chip fills sitting on scrimmed photography — e.g. `text-white`, `text-white/70`, `bg-black/60`. These aren't caught by the new lint rule (it only bans hex/rgb/hsl literals and the *named shaded* default palette, not the bare `white`/`black` keywords) and aren't obviously wrong in isolation (white text on a Charcoal scrim passes contrast), but they bypass the token system exactly as the raw hex cases do. Fixing this properly means deciding whether to add a dedicated theme-invariant "text/chip over photography" token pair (the same pattern used for `--qr-foreground`/`--qr-background`) — a design decision, not something to bury inside this task. Flagging as a fast-follow.
- None of the §6.2 proposed dependencies (TanStack Query, React Hook Form + Zod, Sonner, Motion, Playwright, MSW, Sentry, a chart library) were added — out of scope for a tokens/preview task.

## What to review

Open the `Foundations/Color System Preview` story in Storybook, check both the light/dark toolbar themes and the fr/en locales, and confirm the live contrast-results table is all-pass before signing off per §17 Stage 0's gate.
