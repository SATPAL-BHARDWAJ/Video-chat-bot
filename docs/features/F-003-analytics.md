# F-003 — Analytics

**Status:** Complete (M4) — rate-limited event ingestion; analytics page with period filter, 5 stat cards, per-pause-point engagement table, and per-FAQ taps table.
**Milestone:** M4
**Last updated:** 2026-05-22

---

## Summary

Lightweight engagement tracking fired by the widget and displayed in the dashboard. The primary goal is to validate the FAQ tap rate hypothesis (>25%) that justifies the AI tier investment.

---

## Functional Requirements

| # | Requirement |
|---|---|
| A-1 | Widget POSTs events to `POST /api/events` (unauthenticated, rate-limited) |
| A-2 | Event types: `view`, `pause_reached`, `faq_tap`, `answer_complete`, `video_complete` |
| A-3 | Each event carries: `project_id`, `event_type`, `session_id`, optional `faq_id` |
| A-4 | Dashboard displays per-project: total views, FAQ tap counts per question, video completion rate |
| A-5 | Session ID generated client-side (UUID); no login required from visitor |

---

## Event Schema

```json
{
  "project_id": "abc123",
  "type": "faq_tap",
  "faq_id": 10,
  "session_id": "uuid-v4",
  "occurred_at": "2026-05-22T10:00:00Z"
}
```

`faq_id` is omitted for non-tap events.

---

## Database Table

```
events
  id            bigint PK
  project_id    uuid FK → projects
  type          enum (view | pause_reached | faq_tap | answer_complete | video_complete)
  faq_id        bigint nullable FK → faqs
  session_id    uuid
  created_at    timestamp
```

---

## Dashboard Metrics

| Metric | Derivation |
|---|---|
| Total views | COUNT events WHERE type = 'view' |
| FAQ tap rate | COUNT(DISTINCT session_id WHERE type='faq_tap') / COUNT(DISTINCT session_id WHERE type='pause_reached') |
| Completion rate | COUNT(DISTINCT session_id WHERE type='video_complete') / COUNT(DISTINCT session_id WHERE type='view') |
| Answer watch rate | COUNT(DISTINCT session_id WHERE type='answer_complete') / COUNT(DISTINCT session_id WHERE type='faq_tap') |
| Taps per question | COUNT events WHERE type='faq_tap' GROUP BY faq_id |
| Per-pause-point taps | JOIN events(faq_tap) → faqs → pause_points, GROUP BY pause_point_id |

---

## Open Questions

- GDPR / ePrivacy: does session_id (even without PII) require a consent banner on EU sites?
- Should events be batched/queued client-side before sending, or fire-and-forget per event?
- ~~Rate limiting strategy for `POST /api/events` to prevent spam.~~ Resolved: `throttle:120,1` (120 req/min/IP).

---

## Implementation Notes

- `POST /api/events` uses Laravel's built-in `throttle:120,1` middleware (120 requests/minute/IP). Returns 429 on breach.
- `AnalyticsProject` Filament page uses `#[Url]` attribute on `$period` (Livewire 3). Valid values: `all`, `30d`, `7d`. Persists in query string so links are shareable.
- All five metric queries route through a private `baseQuery(string $type): Builder` helper that applies the period filter — avoids duplicating the date-range condition.
- `answer_watch_rate` = distinct `answer_complete` sessions ÷ distinct `faq_tap` sessions (both scoped to the same period).
- Per-pause-point table joins `events → faqs → pause_points` on `faq_id` / `pause_point_id`. `pause_reached` events cannot be attributed to a specific pause point (no FK stored on the event row), so only `faq_tap` counts are shown.
- `pausePointStats` exposes `timestamp_seconds`, `faq_tap_sessions` (distinct session_id count), and `faq_tap_count` (raw event count).
- MySQL `ONLY_FULL_GROUP_BY` compliance: the `pausePointStats` query groups by both `pause_points.id` AND `pause_points.timestamp_seconds` — both columns appear in `selectRaw`.
