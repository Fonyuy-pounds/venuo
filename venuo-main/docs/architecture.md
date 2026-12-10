# VENUO Front-End Architecture & Ownership

## Package Ownership
| Package / App | Owner | Responsibility |
| :--- | :--- | :--- |
| `apps/web` | Front-end Team | Next.js App Router app (`public`, `checkout`, `account`, `organizer`, `scanner`, `admin`) |
| `apps/api` | Backend Team | NestJS REST API & OpenAPI specification |
| `packages/ui` | Design System / FE | Shared tokens (`tokens.css`) and themed base design-system primitives |
| `packages/config` | Platform / FE | Shared TypeScript, ESLint, and formatting rules |

## Dependency Rules
1. **Plain ASCII Only**: All folder, file, and import names must use plain ASCII characters.
2. **UI Isolation**: Components in `packages/ui` and `apps/web/src/components/` must never import `services/` or perform API requests directly.
3. **Single Source of Truth for Types**: API types are generated from `docs/openapi/venuo-v1.yaml`. Never hand-write duplicate API schemas.
4. **Tokens Only**: No hard-coded hex colours, pixel radii, or arbitrary shadows in components. Use semantic CSS variables mapped in `globals.css`.
