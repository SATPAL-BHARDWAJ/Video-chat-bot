# Rewire Video Bot

An embeddable interactive video FAQ widget. Drop a `<script>` tag on any site — the video pauses at defined timestamps, shows clickable FAQs, and seeks to the answer on tap.

---

## Quick Start

### Embed on a page

```html
<script src="https://cdn.example.com/bot.js" data-project-id="YOUR_PROJECT_ID"></script>
```

Place the tag where you want the video player to appear. It renders inside a Shadow DOM and will not conflict with your page styles.

### Admin dashboard

See [docs/runbook/setup-local.md](docs/runbook/setup-local.md) for local development setup.

---

## Documentation

- [PROJECT_BIBLE.md](PROJECT_BIBLE.md) — Goals, data model, milestones (read first)
- [CHANGELOG.md](CHANGELOG.md) — Version history
- [docs/features/](docs/features/) — Per-feature specs
- [docs/decisions/](docs/decisions/) — Architecture decisions
- [docs/runbook/](docs/runbook/) — Setup and deployment

---

## Tech Stack

Laravel 13 · Filament 4 · MySQL 8.0+ · Preact 10 · Vite 6 · Cloudflare R2 · Cloudflare CDN
