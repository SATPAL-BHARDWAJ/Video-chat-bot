# CHANGELOG

## [Docs — tech stack corrections] — 2026-06-03

- Removed incorrect Plyr reference from README, PROJECT_BIBLE, CLAUDE.md, PRD (widget uses plain HTML5 `<video>` API only).
- Corrected README tech stack: PostgreSQL → MySQL 8.0+; added version numbers (Laravel 13, Filament 4, Preact 10, Vite 6).
- PROJECT_BIBLE §9: expanded tech stack table with versions, Livewire 3, build tooling row.
- PROJECT_BIBLE §11: added Status column (M1–M4 Done, M5 Not started, M6 Planned).
- CLAUDE.md: added Vite 6 / Tailwind CSS 4 build row; added M6 milestone; marked OQ-2 resolved.
- PRD.md: updated data model to match implemented schema (display_mode, video_path, video_duration_seconds, answer_end_timestamp_seconds, corrected events enum); added M6; marked OQ-2 resolved.

---

## [FAQ panel always visible] — 2026-05-22

- FAQ panel no longer hides after a user taps a question or clicks "Continue Playing" — it stays visible for the rest of the session once a pause point is first reached.
- Removed `showReopen` state and the "Questions" reopen button (no longer needed).
- Added `visiblePp` state to `Player.jsx` — set on pause point trigger, cleared on video end; drives FAQ panel visibility independently of `activePp`.
- `activePp` now solely controls the "Continue Playing" overlay button.

---

All notable changes to Rewire Video Bot are documented here.
Format: `[version or milestone] — YYYY-MM-DD — description`
This file is **append-only**. Never edit past entries.

---

## [Chatbot display mode] — 2026-05-22

- Added `display_mode` enum (`inline` | `chatbot`, default `inline`) to `projects` table.
- Admin form: new "Display Mode" select in Project Details; projects list shows mode badge.
- Config API now returns `display_mode` and `title` fields.
- Widget: `chatbot` mode renders a fixed 60 × 60 px round launcher (bottom-right, `accent_color`). Click opens a 360 px popup with project title header and full `<Player>` inside. Closing unmounts the player (video stops). `<Player>` remounts fresh on every open.
- New file: `widget/src/Chatbot.jsx`. New CSS classes: `.rvb-chatbot-root`, `.rvb-launcher`, `.rvb-popup`, `.rvb-popup-header`, `.rvb-popup-title`, `.rvb-popup-close`, `.rvb-popup-body`.

---

## [FAQ answer stop points + video duration] — 2026-05-22

- Added `answer_end_timestamp_seconds` (nullable) to `faqs` table. Each FAQ now has an explicit answer end in addition to its start. Widget uses the explicit value when set; falls back to next-pause-point inference when null (backward compatible).
- Added `video_duration_seconds` (nullable) to `projects` table. Shown in the project form (Video Source section); used to display duration hints and enforce `maxValue` validation on all timestamp fields in the pause-point/FAQ editor.
- `PausePointsRelationManager`: all timestamp inputs now show the video duration as helper text and enforce `maxValue` when duration is set. FAQ Repeater uses `->reorderable()->orderColumn('sort_order')` (Filament 4 API).
- Widget (`Player.jsx`): `return_to_pause` answer-complete handler now falls back to `lastPpRef.current` if `pausePointId` lookup fails, guaranteeing the FAQ overlay always re-appears after an answer ends and the video pauses.

---

## [M4] — 2026-05-22

- Rate-limited `POST /api/events` with `throttle:120,1` middleware (120 req/min/IP; returns 429 on breach).
- Analytics page: period filter (All time / Last 30 days / Last 7 days) via Livewire `#[Url]` on `$period`; all stat queries re-run reactively on filter change.
- 5th stat card: Answer Watch Rate (% of faq_tap sessions that also fired answer_complete).
- Per-pause-point engagement table: joins faq_tap events → faqs → pause_points; shows sessions-with-tap and total tap count per pause point.
- Updated F-003 status to Complete; resolved rate-limiting open question.

---

## [M3] — 2026-05-22

- Filament 4 admin dashboard: ProjectResource with scoped query, form (title, accent colour, post-answer behaviour, video upload/URL), table with badge column and per-row Analytics action.
- PausePointsRelationManager: timestamp (M:SS formatted), FAQ count; modal form with inline FAQ Repeater via `->relationship('faqs')`.
- EditProject: Embed Snippet modal with Alpine.js one-click clipboard copy.
- AnalyticsProject custom page at `/{record}/analytics`: stat cards (Total Views, Reached Pause, FAQ Tap Rate, Completion Rate) + per-FAQ taps table.
- Fixed Filament 4 API differences: `Schema` replaces `Form`; `Section` moved to `Filament\Schemas\Components`; actions use `Filament\Actions\*`; `$view` is non-static on `Page` subclasses.

---

## [M2] — 2026-05-22

- **M2 complete** — Preact embed widget with Shadow DOM isolation.
- Widget source: `widget/src/` (index, App, Player, FaqOverlay, analytics, styles).
- Built with Vite 6 + `@preact/preset-vite`; output `widget/dist/bot.js` → `public/bot.js`.
- Bundle size: **7.37 KB gzip** (target was ≤50 KB).
- API URL via `data-api-url` script attribute; session ID stored in `sessionStorage`.
- Resolved open questions: plain `<video>` controls chosen over Plyr; `answer_complete` fires at next pause-point boundary.
- Test page: `public/test-widget.html` with happy-path and fallback scenarios.
- Demo project seeded: project ID 1, pause at 5 s, two FAQs.

---

## [M1] — 2026-05-22

- **M1 complete** — Laravel 13 backend skeleton with Filament 4 + Sanctum.
- Migrations: `projects`, `pause_points`, `faqs`, `events` tables created in MySQL (InnoDB ROW_FORMAT=DYNAMIC).
- Models: `Project`, `PausePoint`, `Faq`, `Event` with full relationships.
- API Resources: `ProjectConfigResource` — widget config JSON shape.
- Form Requests: store/update for all four resources + `StoreEventRequest`.
- Controllers: `ProjectConfigController` (public), `EventController` (public), `ProjectController`, `PausePointController`, `FaqController` (all auth:sanctum).
- Routes: `routes/api.php` registered in `bootstrap/app.php`.
- Filament admin shell at `/admin` (Filament 4, no Resource panels yet — M3).
- Video uploads use Laravel `public` disk locally; `r2` disk config ready for production.
- Widget stub: `widget/` directory with Vite + Preact build pipeline (M2 to implement).
- Fixed: WAMP MySQL defaults to MyISAM — added `engine: 'InnoDB ROW_FORMAT=DYNAMIC'` to DB config.
- Resolved OQ-2: post-answer default = `return_to_pause`.

---

## [Config rev 1] — 2026-05-22

- Changed database from PostgreSQL to **MySQL 8.0+** across all docs (PRD, PROJECT_BIBLE, CLAUDE.md, ADR-001, setup-local runbook).
- Local dev and testing now uses **Laravel local disk** (`FILESYSTEM_DISK=local`) as primary storage instead of Cloudflare R2. R2 credentials are production-only.
- Updated ADR-001: MySQL chosen over PostgreSQL (team familiarity; pgvector not in MVP scope).

---

## [Init] — 2026-05-22

- Project initialized from PRD v1 (draft).
- Documentation structure created: PROJECT_BIBLE.md, CLAUDE.md, CHANGELOG.md, README.md, docs/.
- Feature docs scaffolded: F-001 (Embed Widget), F-002 (Dashboard), F-003 (Analytics).
- ADRs scaffolded: ADR-001 (Tech Stack), ADR-002 (Shadow DOM Isolation).
