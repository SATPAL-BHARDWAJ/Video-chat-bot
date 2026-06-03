# F-002 — Dashboard / Admin

**Status:** Done — M1 backend + M3 dashboard UI complete.
**Milestone:** M1 (backend), M3 (UI)
**Last updated:** 2026-05-22

---

## Summary

A web-based admin panel (Filament on Laravel) where the video owner creates projects, configures pause points and FAQs, and copies the embed snippet. Single-account or small-team auth — no per-tenant isolation in MVP.

---

## Functional Requirements

| # | Requirement |
|---|---|
| D-1 | Email + password authentication |
| D-2 | Project CRUD: title, video source (upload to R2 or hosted URL), accent colour, post-answer behaviour |
| D-3 | Pause-point editor: add/edit/delete timestamps on a visual timeline |
| D-4 | FAQ editor per pause point: question text + answer timestamp, drag-to-reorder |
| D-5 | Embed snippet generator: display `<script>` tag with copy button |
| D-6 | Basic analytics view per project: views, FAQ tap counts by question, completion rate |

---

## Pages / Sections

| Route | Description |
|---|---|
| `/login` | Auth screen |
| `/dashboard` | Project list |
| `/projects/create` | New project form |
| `/projects/{id}` | Project detail: video, pause points, embed snippet |
| `/projects/{id}/analytics` | Engagement metrics |

---

## Data Managed

- **projects** — title, video_url/video_path, accent_color, post_answer_behavior, display_mode (inline | chatbot), video_duration_seconds (nullable; admin-only)
- **pause_points** — timestamp_seconds, sort_order (per project)
- **faqs** — question_text, answer_timestamp_seconds, answer_end_timestamp_seconds (nullable), sort_order (per pause point)

---

## Embed Snippet Output

```html
<script src="https://cdn.example.com/bot.js" data-project-id="{project_id}"></script>
```

One-click copy via Clipboard API.

---

## Open Questions

- Does the timeline UI need a video scrubber/preview for setting timestamps, or is a number input sufficient for MVP?
- Should video upload go directly from the browser to R2 (presigned URL), or through the Laravel server?

---

## Implementation Notes

- Filament 4 (required for Laravel 13 compatibility) uses `Filament\Schemas\Schema` instead of `Filament\Forms\Form` for the `form()` method signature. `Section` also moved to `Filament\Schemas\Components\Section`.
- Table/header actions use `Filament\Actions\{EditAction,DeleteAction,CreateAction,Action}` — not the deprecated `Filament\Tables\Actions\*` namespace.
- `$view` on Filament 4 `Page` subclasses is non-static (`protected string $view`).
- `getRelationManagers()` on `EditRecord` subclasses must be `public`.
- FAQs are managed as an inline `Repeater` inside the pause-point modal using `->relationship('faqs')` — Filament handles the HasMany save automatically.
- Embed snippet is shown in a modal on the Edit page (no dedicated page/tab) via `Action::make('embed_snippet')` with Alpine.js clipboard copy.
- Analytics page (`/admin/projects/{id}/analytics`) is a custom Filament `Page`; stats are computed in `mount()` from the `events` table.
