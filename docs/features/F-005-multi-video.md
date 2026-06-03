# F-005 — Multi-Video Projects

**Status:** Planned — not started
**Milestone:** M6
**Last updated:** 2026-05-22

---

## Summary

Allow a project to contain multiple ordered video files instead of one. FAQs can answer in any video — if the answer is in a different video than the one currently playing, the widget switches the video source and seeks to the answer timestamp. This avoids the need to upload one long video and makes content easier to manage.

---

## Motivation

Long videos are slow to upload, slow to buffer, and hard to edit. Splitting content into short focused segments (intro, demo, pricing walkthrough) is a natural production pattern. Multi-video support lets the admin manage segments independently while the viewer experiences a seamless FAQ-driven flow.

---

## Functional Requirements

| # | Requirement |
|---|---|
| V-1 | A project has an ordered list of videos (title, URL/path, duration_seconds) |
| V-2 | The main player plays videos in sequence (playlist mode) |
| V-3 | Pause points belong to a specific video (video_id) |
| V-4 | Each FAQ's answer references a video_id + answer_timestamp_seconds |
| V-5 | If the answer video differs from the current video, the player swaps src, seeks, and plays |
| V-6 | A loading indicator is shown during the video src swap |
| V-7 | Admin UI lets the owner add/reorder/remove videos per project |
| V-8 | Pause point and FAQ timestamp fields are scoped to their video's duration |

---

## Proposed Data Model Changes

```
videos
  id, project_id, title, video_url, video_path,
  duration_seconds (nullable), sort_order, created_at

projects
  remove: video_url, video_path, video_duration_seconds
  (video source moves entirely to the videos table)

pause_points
  add: video_id (FK → videos)

faqs
  add: answer_video_id (FK → videos, nullable — null = same video as pause point)
```

---

## Widget Changes

- `config` payload gains a `videos[]` array instead of a single `video_url`
- Player tracks `currentVideoIndex`
- On FAQ tap: if `faq.answer_video_id !== currentVideo.id`, swap `video.src`, wait for `canplay`, then seek and play
- On playlist end: auto-advance to next video (if any), applying its pause points
- Loading state during src swap

---

## Admin UI Changes

- Project form: replace single "Video Source" section with a `videos` repeater (title, upload/URL, duration)
- PausePointsRelationManager: add video selector, scope timestamp max to that video's duration
- FAQ repeater: add "Answer Video" selector (defaults to same video as pause point)

---

## Open Questions

- Should the playlist auto-advance, or only advance when the viewer clicks "Continue"?
- Should analytics track which video a `view` / `pause_reached` event belongs to?
- How to handle a project that currently has `video_url` set — migration path to `videos` table?
