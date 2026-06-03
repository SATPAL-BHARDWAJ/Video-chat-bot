# F-001 — Embed Widget

**Status:** Done — M2 complete; chatbot display mode added post-M4
**Milestone:** M2
**Last updated:** 2026-05-22

---

## Summary

A single JavaScript file dropped onto any host page via a `<script>` tag. It fetches project config, renders a video player inside Shadow DOM, and manages the pause/overlay/seek lifecycle.

---

## Embed Usage

```html
<script src="https://cdn.example.com/bot.js" data-project-id="PROJECT_ID"></script>
```

No other dependencies required on the host page.

---

## Functional Requirements

| # | Requirement |
|---|---|
| W-1 | Render inside Shadow DOM — zero CSS bleed in or out |
| W-2 | Bundle ≤50 KB gzipped (Preact or vanilla JS) |
| W-3 | Fetch config from `GET /api/projects/{id}/config` on load |
| W-4 | Play video via HTML5 `<video>` API |
| W-5 | Detect when `video.currentTime` crosses a pause-point threshold and call `video.pause()` |
| W-6 | Overlay FAQ list on pause; resume / seek on question tap |
| W-7 | Re-open FAQ overlay via persistent button at any time |
| W-8 | Post-answer behaviour: continue (default) or return to pause menu — per project config |
| W-9 | Graceful fallback: if config fetch fails, render plain `<video>` with no overlay |
| W-10 | Fire analytics events to `POST /api/events` (see §Analytics Events below) |

---

## Analytics Events Fired

| Event | When |
|---|---|
| `view` | Widget initialises and video is ready |
| `pause_reached` | Video hits a pause-point timestamp |
| `faq_tap` | Visitor taps a question (includes `faq_id`) |
| `answer_complete` | Answer segment ends (next pause point or video end detected) |
| `video_complete` | Video reaches end |

---

## Player Tech

- HTML5 `<video>` element; optionally wrapped by Plyr for UI controls.
- Seek: `video.currentTime = answer_timestamp_seconds`.
- Self-hosted files only in MVP. YouTube/Vimeo iframe APIs are post-MVP.

---

## Display Modes

| Mode | Behaviour |
|---|---|
| `inline` (default) | Widget renders in-place immediately after the `<script>` tag |
| `chatbot` | Widget renders nothing inline; a 60 × 60 px round launcher button appears fixed to the bottom-right of the page (`z-index: max`). Clicking it opens a 360 px popup with the full player inside. Closing the popup unmounts the player (video stops). |

---

## Config Shape (from API)

```json
{
  "video_url": "https://r2.example.com/videos/abc.mp4",
  "accent_color": "#FF5A1F",
  "post_answer_behavior": "continue",
  "display_mode": "inline",
  "title": "My Project",
  "pause_points": [
    {
      "id": 1,
      "timestamp_seconds": 30,
      "faqs": [
        { "id": 10, "question": "What does this cost?", "answer_timestamp_seconds": 62 },
        { "id": 11, "question": "Is this for me?", "answer_timestamp_seconds": 95 }
      ]
    }
  ]
}
```

---

## Open Questions

- ~~Should `answer_complete` be detected by a fixed duration, the next pause point, or user interaction?~~ **Resolved:** detected when video crosses the next pause point's timestamp (or video end).
- ~~Plyr vs. plain `<video>` controls~~ **Resolved:** plain `<video>` — bundle is 7.37 KB gzipped (well within 50 KB budget).

---

## Implementation Notes

**M2 implementation (2026-05-22):**
- `widget/src/index.jsx` — bootstrap: finds `script[data-project-id]`, creates Shadow DOM host, mounts Preact app.
- `widget/src/App.jsx` — fetches config; branches on `config.display_mode`: renders `<Player>` (inline) or `<Chatbot>` (chatbot). On fetch failure renders `null`.
- `widget/src/Chatbot.jsx` — chatbot mode root; manages open/close state; launcher button (SVG play/close icon); popup with header (project title + ✕) and `<Player>` mounted only when open.
- `widget/src/Player.jsx` — `timeupdate` listener for pause detection and answer-complete detection; `onFaqTap` seeks video; re-open "Questions" button.
- `widget/src/FaqOverlay.jsx` — FAQ overlay buttons.
- `widget/src/analytics.js` — session ID in `sessionStorage`; fire-and-forget POSTs to `/api/events`.
- `widget/src/styles.js` — CSS string builder, injected into shadow root, accent-color-aware.
- Built with Vite 6 + Preact 10. Output: `widget/dist/bot.js` → copied to `public/bot.js`.
- API URL via `data-api-url` attribute on the script tag.
- Test page: `public/test-widget.html`.
