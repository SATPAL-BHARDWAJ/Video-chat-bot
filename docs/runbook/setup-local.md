# Runbook — Local Development Setup

**Last updated:** 2026-05-22 (rev 1 — MySQL + local disk)

---

## Prerequisites

| Tool | Version | Notes |
|---|---|---|
| PHP | ≥8.2 | Required for Laravel |
| Composer | ≥2.x | PHP dependency manager |
| Node.js | ≥20 LTS | Widget build |
| pnpm / npm | latest | Widget package manager |
| MySQL | ≥8.0 | Local DB |
| Git | any | — |

---

## Backend (Laravel)

```bash
# 1. Install PHP dependencies
composer install

# 2. Copy environment file
cp .env.example .env

# 3. Generate app key
php artisan key:generate

# 4. Configure database and storage in .env
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=rewire_video_bot
# DB_USERNAME=your_user
# DB_PASSWORD=your_password

# Local dev uses local disk storage — no Cloudflare R2 credentials needed
# FILESYSTEM_DISK=local

# 5. Run migrations
php artisan migrate

# 6. (Optional) Seed demo data
php artisan db:seed

# 7. Start dev server
php artisan serve
# → http://localhost:8000
```

---

## Widget (Preact)

```bash
cd widget

# Install dependencies
pnpm install   # or: npm install

# Development build with watch
pnpm dev

# Production build (outputs to widget/dist/bot.js)
pnpm build
```

---

## Admin Dashboard (Filament)

Filament is served by the same Laravel app. After running migrations, visit:

```
http://localhost:8000/admin
```

Create the first admin user:

```bash
php artisan make:filament-user
```

---

## Environment Variables (key ones)

| Variable | Description |
|---|---|
| `APP_URL` | Laravel app URL (e.g. `http://localhost:8000`) |
| `DB_CONNECTION` | Set to `mysql` for local dev |
| `DB_HOST` / `DB_PORT` / `DB_DATABASE` / `DB_USERNAME` / `DB_PASSWORD` | MySQL connection details (port 3306) |
| `FILESYSTEM_DISK` | Set to `local` for local dev (default); set to `s3` for production R2 |
| `CLOUDFLARE_R2_*` | R2 credentials — **production only**, not required for local dev |

---

## Running Tests

```bash
# PHP / Laravel
php artisan test

# Widget
cd widget && pnpm test
```

---

## Storage: Local Disk vs Cloudflare R2

| Environment | Storage driver | Config |
|---|---|---|
| Local dev / testing | Laravel local disk | `FILESYSTEM_DISK=local` (default) — files saved to `storage/app/` |
| Production | Cloudflare R2 | `FILESYSTEM_DISK=s3` + all `CLOUDFLARE_R2_*` env vars |

You do **not** need an R2 account or credentials to run the project locally.

---

## Notes

- Update this file when new setup steps are added.
