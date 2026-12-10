# Media & Asset Provenance

All imagery currently in `apps/web/public/placeholders/` is **placeholder-only** and must not be treated as final approved production photography.

| Asset Path | Usage | Status | Provenance & Notes |
|---|---|---|---|
| `apps/web/public/placeholders/bamenda-concert-hero.png` | Home hero banner (`(public)/page.tsx`) | **Placeholder** | Generated placeholder visual; no real person or specific venue likeness is intended. Explicitly labeled as a placeholder in the UI (`home.heroPlaceholderNotice`) pending final licensed photography from the Product Owner. |
| `apps/web/public/placeholders/show-hero-placeholder.svg` | Mock show & tour cards (`fixtures.ts`) | **Placeholder** | Local SVG graphic created in-repo as a neutral placeholder. Fictional mock data only. |

## Mock Data Statement

All event titles, artist names (`Fonyuy`), organizer names (`Grassfields Live Collective`), order references (`VNU-MOCK-*`, `VNU-2026-849201`), and holder names (`Ngum Clarisse`) in `apps/web/src/services/mocks/fixtures.ts` are **100% fictional** and exist solely for local/mocked development (`NEXT_PUBLIC_ENABLE_MSW !== 'false'`). Production builds (`NODE_ENV=production`) abort in `apps/web/next.config.ts` if `NEXT_PUBLIC_ENABLE_MSW=true`.
