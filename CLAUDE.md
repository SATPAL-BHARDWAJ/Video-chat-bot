# CLAUDE.md — AI Developer Context

> **Always read [PROJECT_BIBLE.md](PROJECT_BIBLE.md) before any code change. Plan first, then implement.**

## Project in One Line

Rewire Video Bot is an embeddable `<script>` widget that pauses a marketing video at defined timestamps, overlays clickable FAQs, and seeks to the answer timestamp on tap — configured by the video owner in a dashboard.

---

## Documentation Map

| File | Purpose |
|---|---|
| [PROJECT_BIBLE.md](PROJECT_BIBLE.md) | Goals, non-goals, tech stack, data model, milestones — source of truth |
| [CHANGELOG.md](CHANGELOG.md) | Append-only version history — one entry per release/milestone |
| [docs/features/](docs/features/) | One file per feature, never deleted |
| [docs/decisions/](docs/decisions/) | Architecture Decision Records (ADR) — append-only |
| [docs/runbook/](docs/runbook/) | Setup guides, hardware interface, deployment checklist |

---

## Mandatory Workflow

1. **Read first.** Before touching code, read `PROJECT_BIBLE.md` and the relevant feature doc(s) under `docs/features/`.
2. **Plan.** State the approach and list of files to change before writing any code. Use `EnterPlanMode` for non-trivial tasks.
3. **Keep docs current.** After every meaningful code change:
   - Update the relevant `docs/features/F-XXX-*.md` (status, implementation notes, open questions).
   - Append a line to `CHANGELOG.md`.
   - Add a new ADR under `docs/decisions/` if a significant architecture decision was made or changed.
4. **Never delete feature docs.** If a feature is removed or superseded, mark it `Status: Deprecated` at the top instead.

---

## Tech Stack Quick Reference

| Layer | Technology |
|---|---|
| Widget | Preact 10 + Shadow DOM, HTML5 `<video>` API, single IIFE bundle ≤50 KB gzipped |
| Backend | Laravel 13 (PHP 8.3+) — API + auth |
| Admin Dashboard | Filament 4 + Livewire 3 (Laravel) |
| Database | MySQL 8.0+ |
| Storage | Cloudflare R2 (video files); local disk in dev |
| CDN | Cloudflare (widget bundle + config endpoint) |
| Build | Vite 6 + Tailwind CSS 4 (dashboard); Vite 6 + @preact/preset-vite (widget) |

---

## MVP Boundaries — What NOT to Build

- AI transcription or free-text "ask anything" questions
- Multi-tenant billing / subscription management
- White-label theming beyond a single accent colour
- Mobile-native SDKs
- Branching / nested FAQ trees
- YouTube / Vimeo iframe API support (self-hosted video only for MVP)

Refer to [PROJECT_BIBLE.md](PROJECT_BIBLE.md) §3 for the authoritative non-goals list.

---

## Key API Endpoints

| Method | Path | Auth | Purpose |
|---|---|---|---|
| GET | `/api/projects/{id}/config` | Public | Widget config (video URL, pause points, FAQs, theme) |
| POST | `/api/events` | Public | Ingest analytics events from widget |
| CRUD | `/api/projects`, `/api/pause-points`, `/api/faqs` | Authenticated | Dashboard management |

---

## Analytics Event Types

`view` · `pause_reached` · `faq_tap` (includes `faq_id`) · `answer_complete` · `video_complete`

---

## Milestone Status

| # | Name | Status |
|---|---|---|
| M1 | Backend skeleton — auth, project/pause/FAQ CRUD, config endpoint | **Done** |
| M2 | Embed widget — Shadow DOM, pause/overlay/seek, fallback | **Done** |
| M3 | Dashboard — editors, embed snippet generator | **Done** |
| M4 | Analytics — event ingestion + per-project view | **Done** |
| M5 | Pilot — 3–4 client sites, collect data | Not started |
| M6 | Multi-video projects — multiple videos per project, cross-video FAQ answers | Planned |

Update this table when milestone status changes.

---

## Open Questions (from PRD)

1. Self-hosted video only for MVP, or also YouTube/Vimeo from day one?
2. ~~Post-answer default: continue playing, or return to pause menu?~~ **Resolved: configurable per project; default `return_to_pause`.**
3. GDPR/consent considerations for analytics session tracking?
