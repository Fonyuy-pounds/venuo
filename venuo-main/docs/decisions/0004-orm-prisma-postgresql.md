# 0004 — Backend Stack: NestJS + Prisma + PostgreSQL

Status: **Adopted** (per PRD & Appendix B1).

## Decision

- **Framework**: NestJS REST API (`apps/api`, `/api/v1`).
- **Database**: PostgreSQL (compatible with local Docker Postgres or managed Supabase PostgreSQL).
- **ORM**: **Prisma** (`apps/api/prisma/schema.prisma`) with version-controlled migrations (`prisma/migrations/`). Never apply manual schema changes via a web SQL editor.
- **Critical Inventory & Payment Operations**: Executed inside explicit `prisma.$transaction(...)` blocks using atomic conditional SQL updates (`UPDATE ticket_categories SET reserved = reserved + $qty WHERE id = $id AND (capacity - sold - reserved) >= $qty`) backed by database `CHECK (sold + reserved <= capacity)` constraints.
