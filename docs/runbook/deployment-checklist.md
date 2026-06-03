# Runbook — Deployment Checklist

**Last updated:** 2026-05-22

---

## Pre-Deployment

- [ ] All tests passing (`php artisan test` + widget tests)
- [ ] `CHANGELOG.md` updated with this release
- [ ] Feature docs in `docs/features/` reflect current behaviour
- [ ] No open questions in affected feature docs that block release
- [ ] `.env.production` values confirmed (DB, R2 credentials, `APP_KEY`, `APP_URL`)
- [ ] Database migrations reviewed — no destructive changes without a rollback plan

---

## Widget Build & Deploy

```bash
cd widget
pnpm build
# Outputs: widget/dist/bot.js
```

- [ ] Upload `bot.js` to Cloudflare R2 (or the CDN origin bucket)
- [ ] Confirm Cloudflare CDN cache is invalidated / purged for `bot.js`
- [ ] Test embed on a staging page: `<script src="...bot.js?v=X" data-project-id="test">`
- [ ] Verify bundle size ≤50 KB gzipped

---

## Backend Deploy

```bash
# On the server / via CI:
composer install --no-dev --optimize-autoloader
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan migrate --force
php artisan queue:restart   # if queues are used
```

- [ ] Migrations ran without errors
- [ ] `GET /api/projects/{id}/config` returns 200 for a known project
- [ ] `POST /api/events` returns 2xx
- [ ] Filament dashboard loads at `/admin`

---

## Post-Deployment Smoke Test

- [ ] Embed widget loads on target page
- [ ] Video plays and pauses at the correct timestamp
- [ ] FAQ overlay appears with correct questions
- [ ] Tapping a question seeks to the correct timestamp
- [ ] Analytics events appear in the dashboard within 60 seconds
- [ ] Fallback: temporarily break the config URL → widget renders plain video (no JS errors)

---

## Rollback

```bash
# Revert to previous widget
# Re-upload previous bot.js to CDN and purge cache

# Revert backend
git checkout <previous-tag>
composer install --no-dev
php artisan migrate:rollback   # only if migration was destructive
php artisan config:cache && php artisan route:cache
# Restart web server / PHP-FPM
```

---

## Notes

- Update this checklist whenever the deployment process changes.
- Tag git commits for each production deploy: `git tag v0.x.0`.
