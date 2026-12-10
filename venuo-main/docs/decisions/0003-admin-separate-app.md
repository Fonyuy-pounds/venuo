# 0003 — Admin Portal as a Separate Application (`apps/admin`)

Status: **Adopted (Directive Appendix C, C9)** — Pending physical extraction when `apps/admin` is scaffolded.

## Decision

VENUO's internal Admin portal must be deployed as a separate site (e.g. `apps/admin`) with its own domain, authentication boundary, and bundle, rather than sharing client bundles or navigation with the public `apps/web` site.

## Immediate Guardrails in `apps/web`

- The `(admin)` route group is **never linked** from any public, attendee, or organizer navigation component.
- `(admin)/layout.tsx` sets `robots: { index: false, follow: false }` and shares no public chrome.
- `(admin)/page.tsx` remains an unlinked **Stub — RBAC Pending** until `apps/admin` and backend RBAC are implemented.
