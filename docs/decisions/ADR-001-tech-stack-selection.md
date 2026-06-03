# ADR-001 — Tech Stack Selection

**Status:** Accepted
**Date:** 2026-05-22
**Deciders:** Rewire Next Innovations

---

## Context

We need a stack for a multi-part system: a lightweight embeddable widget, an admin dashboard, a REST API, and a database. The agency team is familiar with PHP/Laravel. The widget must be small and run on third-party sites.

---

## Decision

| Layer | Choice | Reason |
|---|---|---|
| Widget | Preact + Shadow DOM | Tiny runtime (~3 KB), JSX familiarity, Shadow DOM for CSS isolation |
| Backend | Laravel (PHP) | Team expertise, batteries-included (auth, ORM, queues) |
| Admin UI | Filament | First-class Laravel admin panel; saves weeks vs. hand-rolling CRUD |
| Database | MySQL 8.0+ | Widely familiar to the team, reliable, sufficient for MVP schema |
| Storage | Cloudflare R2 | S3-compatible, zero egress fees, co-located with Cloudflare CDN |
| CDN | Cloudflare | Caches widget bundle and `/api/projects/{id}/config` globally |

---

## Consequences

- **Positive:** Known stack reduces ramp-up; R2 + Cloudflare CDN gives global distribution without extra cost.
- **Negative:** Preact means a build step for the widget; Filament is opinionated and may constrain custom dashboard UI later.
- **Future:** If the AI tier is greenlit, a vector database (e.g. pgvector on a separate Postgres instance) would be added alongside MySQL rather than replacing it.

---

## Alternatives Considered

- Vue/Nuxt for dashboard — rejected; Filament is faster for admin CRUD at MVP scale.
- PostgreSQL — considered; MySQL chosen instead as it is more familiar to the team and pgvector is not needed in MVP scope.
- Vanilla JS widget — kept as fallback option if Preact bundle grows too large.
