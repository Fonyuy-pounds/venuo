# VENUO API (`apps/api`)

This directory is reserved for the **NestJS REST API** maintained by the backend team.

## Integration Contract
- The backend is the single source of truth for OpenAPI (`docs/openapi/venuo-v1.yaml`), pricing, payment status, ticket issuance, and RBAC enforcement.
- The front end never stores secret keys or trusts client-side payment status.
