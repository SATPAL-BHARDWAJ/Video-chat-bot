# PROJECT BIBLE — Rewire Video Bot

> This is the North Star. Read this before any discussion, design, or code. Do not contradict it without an ADR.

**Product:** Rewire Video Bot
**Owner:** Rewire Next Innovations
**Status:** MVP — in progress
**Last updated:** 2026-06-03

---

## 1. What We Are Building

An embeddable JavaScript widget that turns a passive marketing/explainer video into an interactive FAQ experience.

**The core loop:**
1. Video plays on the visitor's page.
2. At a pre-defined timestamp (pause point), the video stops and a FAQ overlay appears.
3. The visitor taps a question.
4. The video seeks to the timestamp where that question is answered and resumes.
5. After the answer, the video either continues or returns to the pause menu (configurable).

Everything is configured manually by the video owner in an admin dashboard — **no AI in MVP**.

---

## 2. The Problem We Solve

Visitors abandon marketing videos because they can't find their specific answer fast. Existing interactive video tools are:
- SaaS lock-in with per-view pricing
- Not designed for agencies deploying across many client sites

We build a self-hosted, lightweight alternative the agency controls.

---

## 3. Goals and Non-Goals

### Goals
- Allow a non-technical owner to upload a video, define FAQ pause points, and map each question to an answer timestamp.
- Produce a single `<script>` tag that works on WordPress, React, or plain HTML without CSS conflicts.
- Measure engagement: FAQ tap rate, completion rate, drop-off.

### Non-Goals (MVP hard boundary)
- AI transcription or free-text "ask anything" questions
- Multi-tenant billing / subscription management
- White-label theming beyond a single accent colour
- Mobile-native SDKs
- Branching / nested FAQ trees (flat list only)
- YouTube / Vimeo iframe support (self-hosted first)

---

## 4. Target Users

| User | Role |
|---|---|
| **Primary — Video Owner** | Rewire agency client or Rewire staff. Sets up projects, defines pause points, copies embed snippet. |
| **Secondary — Visitor** | End user on the client's website watching and interacting with the video. |

---

## 5. Core User Flows

### 5.1 Owner Setup
1. Log into dashboard.
2. Create project: title, video source (upload or URL), accent colour, post-answer behaviour.
3. Add pause points on a timeline (timestamps where video stops).
4. Per pause point: add FAQ items — question text + answer timestamp.
5. Copy the generated `<script>` embed snippet.

### 5.2 Visitor Playback
1. Widget loads; video renders inside Shadow DOM.
2. Video plays until a pause point → pauses → FAQ overlay appears.
3. Visitor taps question → video seeks to answer timestamp → resumes.
4. After answer: continue normally OR return to pause menu (per project config; default: continue).
5. Visitor can re-open FAQ overlay at any time via a persistent button.

---

## 6. Functional Requirements

### 6.1 Embed Widget
- Single `<script src=".../bot.js" data-project-id="...">` tag.
- Rendered inside **Shadow DOM** — zero CSS bleed in or out.
- Bundle target: **≤50 KB gzipped** (Preact or vanilla JS).
- Video playback via HTML5 `<video>` API (`video.currentTime = seconds`).
- Graceful fallback: if config fails to load, render plain video with no overlay.
- Fires analytics events (see §8).

### 6.2 Dashboard / Admin
- Email + password auth (single account or small team, no per-tenant isolation).
- Project CRUD: title, video source, accent colour, post-answer behaviour.
- Pause-point editor: add/edit/delete timestamps on a timeline.
- FAQ editor per pause point: question text + answer timestamp, reorderable.
- Embed snippet generator with copy button.
- Basic analytics: views, FAQ taps by question, completion rate.

### 6.3 API
- `GET /api/projects/{id}/config` — public, CDN-cacheable, returns player config.
- Authenticated CRUD for projects, pause points, FAQs.
- `POST /api/events` — public, ingests widget analytics.

---

## 7. Data Model

```
users
  id, email, password_hash, created_at

projects
  id, user_id, title, video_url, video_path, accent_color,
  post_answer_behavior (enum: continue | return_to_pause),
  display_mode (enum: inline | chatbot, default: inline),
  video_duration_seconds (nullable — used for admin validation only), created_at

pause_points
  id, project_id, timestamp_seconds, sort_order

faqs
  id, pause_point_id, question_text,
  answer_timestamp_seconds, answer_end_timestamp_seconds (nullable),
  sort_order

events
  id, project_id, type (enum: view | pause_reached | faq_tap | answer_complete | video_complete),
  faq_id (nullable), session_id, created_at
```

---

## 8. Analytics Events

| Event | Fired when | Payload |
|---|---|---|
| `view` | Widget loads | project_id, session_id |
| `pause_reached` | Video hits a pause point | project_id, pause_point_id, session_id |
| `faq_tap` | Visitor taps a question | project_id, faq_id, session_id |
| `answer_complete` | Answer segment finishes | project_id, faq_id, session_id |
| `video_complete` | Video reaches end | project_id, session_id |

These events determine whether to build the AI tier.

---

## 9. Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Widget | Preact 10 + Shadow DOM | HTML5 `<video>` API only; single IIFE bundle via CDN |
| Backend | Laravel 13 (PHP 8.3+) | API, auth, business logic |
| Admin Dashboard | Filament 4 (Laravel package) | Rapid admin UI; Livewire 3 |
| Database | MySQL 8.0+ | InnoDB ROW_FORMAT=DYNAMIC; standard relational |
| Storage | Cloudflare R2 | S3-compatible; zero egress; local disk in dev |
| CDN | Cloudflare | Widget bundle + config endpoint caching |
| Build tooling | Vite 6 + Tailwind CSS 4 | Dashboard CSS; widget uses separate Vite config |

---

## 10. Success Metrics

| Metric | Target |
|---|---|
| FAQ tap rate (viewers who reach a pause and tap ≥1 question) | >25% (hypothesis) |
| Video completion lift vs plain video control | Positive |
| Owner setup time end-to-end | <15 minutes |

---

## 11. Milestones

| # | Name | Status | Scope |
|---|---|---|---|
| M1 | Backend skeleton | **Done** | Auth, project/pause/FAQ CRUD, config endpoint |
| M2 | Embed widget | **Done** | Shadow DOM player, pause/overlay/seek, config fetch, fallback |
| M3 | Dashboard | **Done** | Project + pause-point + FAQ editors, embed snippet generator |
| M4 | Analytics | **Done** | Event ingestion + per-project dashboard |
| M5 | Pilot | Not started | Deploy on 3–4 client sites, collect engagement data, decide on AI tier |
| M6 | Multi-video projects | Planned | Multiple videos per project; FAQs can answer across videos; player switches video src + seeks on tap |

---

## 12. Open Questions

| # | Question | Owner | Status |
|---|---|---|---|
| OQ-1 | Self-hosted video only, or also YouTube/Vimeo from day one? | — | Open |
| OQ-2 | Post-answer default: continue playing or return to pause menu? | — | **Resolved: return_to_pause** |
| OQ-3 | GDPR/consent requirements for session-level analytics? | — | Open |

---

## 13. Future (Post-MVP — Do Not Build Now)

- AI "ask anything" tier: Whisper transcription + embeddings + pgvector
- Full multi-tenancy and billing
- White-labeling / advanced theming
- Branching FAQ trees
- A/B testing of pause points
- YouTube / Vimeo iframe API support
- Multi-video projects (M6): `videos` table per project with sort order; FAQ `answer_video_id` references which video to switch to; player handles src swap + seek + loading state
