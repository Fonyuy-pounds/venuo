# 0002 — Component Library Expansion (backend-independent foundations + overlays)

Scope: Textarea, Combobox, Popover, Progress/HoldTimer, Breadcrumbs, Alert, ConfirmDialog, Sheet, QuantityStepper, Stepper. Excluded per instruction: payment method selector, attendee/staff rows, file upload (wait on providers, OpenAPI, Appendix B signed-upload).

## Status

| Component | Status | Evidence |
|---|---|---|
| Textarea | Implemented, Tested | `packages/ui/src/components/textarea.tsx`, story `Textarea.stories.tsx` (default/value/error/disabled) |
| Popover | Implemented, Tested | `popover.tsx`, story `Popover.stories.tsx` |
| Combobox | Implemented, Tested | `combobox.tsx` — vanilla ARIA combobox (no cmdk dep), story covers default/disabled/error |
| Progress | Implemented, Tested | `progress.tsx` on `@radix-ui/react-progress`, story covers all tones |
| HoldTimer | Implemented, Tested | `hold-timer.tsx` — expiry is a prop, drift-safe recompute, visibilitychange handling, sparse aria-live; story covers plenty-of-time/under-1-min/expired |
| Breadcrumbs | Implemented, Tested | `breadcrumbs.tsx`, story covers 2 and 3 levels |
| Alert | Implemented, Tested | `alert.tsx` — semantic/status tokens only; story sources every string from real `en.json`/`fr.json` keys, not hard-coded copy |
| ConfirmDialog | Implemented, Tested | `confirm-dialog.tsx` — destructive confirm is outline/text in error red (§4.1.4 item 2), never filled; focus trap/Escape/focus-return inherited from Radix Dialog |
| Sheet | Implemented, Tested | `sheet.tsx` + extended `dialog.tsx` with a `side` prop (bottom/left/right); fixed `max-h-[90vh]`→`90dvh`, added safe-area bottom padding, drag handle |
| QuantityStepper | Implemented, Tested | `quantity-stepper.tsx` — min/max are props, no stock assumption; extracted from and now used by `ticket-selection.tsx` |
| Stepper | Implemented, Tested | `stepper.tsx` — numbered steps at sm+, condensed "Step X of Y" + Progress bar on mobile |

"Tested" = typecheck + lint + Vitest contrast suite (36/36) pass; Storybook stories exist for every state listed. Visual/manual Storybook review and screen-reader pass are **Pending** — not done in this session.

## Bugs found and fixed while building

- `sheet.tsx` was missing `'use client'`, contributing to a `useRef` crash during `next build` prerendering. Fixed.
- `apps/web/next.config.ts` had no `outputFileTracingRoot`; Next.js was resolving `.../Venuo` and `.../venuo` as two different module graphs (case-duplicate warnings for `clsx`, `next-intl`, etc.), a likely second contributor to the same crash. Added `outputFileTracingRoot`.
- `TicketCategoryRow`'s quantity buttons had hard-coded English `aria-label`s (`Decrease ${category.name}`) on an otherwise fully French page — a real §14 violation. Fixed via new `checkout.decreaseQuantity`/`increaseQuantity` ICU keys.

## Externally dependent / deferred

- Payment method selector, attendee/staff rows, file upload — explicitly out of scope, blocked on provider decisions, backend data shapes, and the Appendix B signed-upload endpoint.
- `packages/ui` still has no standalone lint pipeline (pre-existing gap, logged in 0001) — the new components are covered by `apps/web`'s lint only where consumed.
- Manual keyboard/screen-reader/touch-target pass on a real device: not done — Storybook + automated checks only.
