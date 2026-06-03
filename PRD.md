# PRD — Interactive Video FAQ Bot (MVP)

**Product:** Rewire Video Bot
**Owner:** Rewire Next Innovations
**Status:** Draft v1 — MVP scope
**Last updated:** 2026-06-03

---

## 1. Summary

An embeddable widget that turns a passive marketing/explainer video into an interactive experience. The video plays, pauses at a defined point, and overlays a set of FAQs. When the viewer taps a question, the video seeks to the timestamp where that question is answered and resumes playback.

This MVP deliberately excludes AI. FAQ-to-timestamp mappings are created manually by the video owner in an admin dashboard. The goal is to validate that visitors actually engage with interactive FAQs before investing in the transcription/embedding pipeline.

## 2. Problem

Visitors rarely watch marketing videos to the end. They have one or two specific questions (price, process, "is this for me") and bounce when they can't find the answer fast. Existing interactive-video tools are SaaS lock-in, priced per view, and not built for an agency to drop onto many client sites.

## 3. Goals & non-goals

### Goals
- Let a non-technical owner upload a video, define FAQ pause points, and map each question to a timestamp.
- Produce a single `<script>` tag that embeds the interactive player on any website (WordPress, React, plain HTML) without CSS conflicts.
- Measure engagement: which questions get tapped, completion rate, drop-off.

### Non-goals (explicitly out of MVP)
- AI transcription or "ask anything" free-text questions.
- Multi-tenant billing / subscription management (single-account is fine for MVP).
- White-label theming beyond a primary accent colour.
- Mobile-native SDKs.
- Branching/nested FAQ trees (flat list only).

## 4. Target users

- **Primary:** The video owner — a Rewire agency client or Rewire itself — setting up an interactive video.
- **Secondary:** The end visitor on the client's website watching and interacting with the video.

## 5. Core user flows

### 5.1 Owner setup flow
1. Owner logs into the dashboard.
2. Creates a project and uploads a video (or pastes a hosted URL).
3. Defines one or more **pause points** (timestamps where the video stops and FAQs appear).
4. For each pause point, adds FAQ items. Each FAQ has: question text, and an **answer timestamp** to seek to.
5. Saves and copies the generated embed snippet.

### 5.2 Visitor playback flow
1. Widget loads on the host page and renders the video.
2. Video plays until it reaches a pause point, then pauses and overlays the FAQ list.
3. Visitor taps a question → video seeks to the answer timestamp and resumes.
4. After the answer segment, the video either continues normally or returns to a pause point (configurable per project; default: continue).
5. Visitor can re-open the FAQ overlay at any time via a button.

## 6. Functional requirements

### Embed widget
- Single script-tag embed: `<script src=".../bot.js" data-project-id="..."></script>`.
- Rendered inside **Shadow DOM** so host-site CSS cannot break it and vice versa.
- Built lightweight (Preact or vanilla JS) — target bundle under ~50KB gzipped.
- Programmatic seek via the HTML5 `<video>` API (`video.currentTime = seconds`); support self-hosted files first, YouTube/Vimeo iframe APIs as a later add.
- Graceful fallback: if the config fails to load, play the video as a plain video with no overlay.
- Fires analytics events (see §8).

### Dashboard / admin
- Email + password auth (single account or simple team — no per-tenant isolation needed yet).
- Project CRUD: title, video source, accent colour, post-answer behaviour.
- Pause-point editor: add/edit/delete pause timestamps on a timeline.
- FAQ editor per pause point: question text + answer timestamp, reorderable.
- Embed snippet generator with copy button.
- Basic analytics view (per project): views, FAQ taps by question, completion rate.

### API
- `GET /api/projects/{id}/config` — public, returns the player config (video URL, pause points, FAQs, theme). Cached/CDN-friendly.
- Authenticated CRUD endpoints for projects, pause points, FAQs.
- `POST /api/events` — accepts analytics events from the widget.

## 7. Data model (MVP)

- **users** — id, email, password_hash, created_at.
- **projects** — id, user_id, title, video_url, video_path, accent_color, post_answer_behavior (`continue` | `return_to_pause`), display_mode (`inline` | `chatbot`, default `inline`), video_duration_seconds (nullable), created_at.
- **pause_points** — id, project_id, timestamp_seconds, sort_order.
- **faqs** — id, pause_point_id, question_text, answer_timestamp_seconds, answer_end_timestamp_seconds (nullable), sort_order.
- **events** — id, project_id, type (`view` | `pause_reached` | `faq_tap` | `answer_complete` | `video_complete`), faq_id (nullable), session_id, created_at.

## 8. Analytics events

The widget posts these to `/api/events`: `view` (load), `pause_reached`, `faq_tap` (with faq_id), `answer_complete`, `video_complete`. These power the engagement metrics that decide whether to build the AI tier.

## 9. Tech stack

- **Widget:** Preact 10 + Shadow DOM, HTML5 `<video>` API (no Plyr), single IIFE bundle served via CDN (7.37 KB gzipped).
- **Backend:** Laravel 13 / PHP 8.3+ (API, auth, dashboard via Filament 4 + Livewire 3).
- **Database:** MySQL 8.0+ (InnoDB ROW_FORMAT=DYNAMIC).
- **Storage/CDN:** Cloudflare R2 for video files, Cloudflare CDN for the widget bundle and config endpoint.
- **Build tooling:** Vite 6 + Tailwind CSS 4 (dashboard); Vite 6 + @preact/preset-vite (widget).

## 10. Success metrics

- FAQ tap rate: % of viewers who reach a pause point and tap at least one question (target hypothesis: >25%).
- Video completion lift vs a plain video control.
- Setup time: an owner can configure a video end-to-end in under 15 minutes.

## 11. Milestones

1. **M1 — Backend skeleton** ✓ Done: auth, project/pause/FAQ CRUD, config endpoint.
2. **M2 — Embed widget** ✓ Done: Shadow DOM player, pause/overlay/seek logic, config fetch, fallback.
3. **M3 — Dashboard** ✓ Done: project + pause-point + FAQ editors, embed snippet generator.
4. **M4 — Analytics** ✓ Done: event ingestion + per-project dashboard.
5. **M5 — Pilot** (not started): deploy on 3–4 client sites, collect engagement data, decide on AI tier.
6. **M6 — Multi-video projects** (planned): multiple videos per project; FAQs can answer across videos; player switches video src + seeks on tap.

## 12. Open questions

- Self-hosted video only for MVP, or support YouTube/Vimeo from day one?
- ~~Post-answer default behaviour — continue playing or jump back to the pause menu?~~ **Resolved: configurable per project; default `return_to_pause`.**
- Do we need a visitor session/consent consideration for analytics under GDPR-style rules?

## 13. Future (post-MVP)

AI "ask anything" tier (Whisper transcription + embeddings + pgvector matching), full multi-tenancy + billing, white-labeling, branching FAQ trees, A/B testing of pause points.
