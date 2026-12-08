# Paintzone cloud backend — initial release
Worker: https://paintzone-api.paintzone2027.workers.dev
D1: paintzone-db (DB binding)
R2: paintzone-storage (STORAGE binding; private)
Migration: migrations/0001_core.sql
Worker module: worker.mjs
The Next.js /admin route calls the Worker. Set NEXT_PUBLIC_API_URL if the API origin changes. /pos opens the same operations console.
All money is integer LKR cents. Import existing catalogue is insert-only. No opening stock or real financial transactions are invented.
The current online-only owner/admin UI supports catalogue price edits, customer/supplier creation, single-line GRN and single-line fully paid sales, expenses and summary. The API supports multi-line GRN/sales. Supplier payment workflows, cheque transitions, loyalty, SMS, refunds, full public catalogue sync, offline mode, receipt printing, backup/restore, barcode labels, and full staff permissions remain pending. Do not treat as production-ready until tests pass.
Do not commit passwords or API tokens. Create the initial owner using a private credential provisioning process. Require password rotation.
The original product image assets remain in the website. The Worker supports private image uploads; no public R2 bucket is required. Use authentic packshots only.

## Automatic deployment (GitHub Actions)

`.github/workflows/cloudflare-deploy.yml` deploys the Worker on every push to `main` that changes `cloudflare/**` (or run it manually: Actions → Deploy Cloudflare API → Run workflow).
Steps: syntax check → wrangler dry-run → `d1 migrations apply --remote` (non-destructive, `IF NOT EXISTS` / `INSERT OR IGNORE` only) → `wrangler deploy` → `/health` check.
Config: `cloudflare/wrangler.toml` (existing D1 `paintzone-db` + R2 `paintzone-storage`; nothing is recreated).

### One-time setup
1. Cloudflare dashboard → My Profile → API Tokens → Create Token → "Edit Cloudflare Workers" template, add **D1: Edit** and **Workers R2 Storage: Edit**, scope to account `2dc1bbaa2ce864c17b4a4c4c22595d5d`.
2. GitHub repo → Settings → Secrets and variables → Actions → New secret:
   - `CLOUDFLARE_API_TOKEN` = the token
   - `CLOUDFLARE_ACCOUNT_ID` = `2dc1bbaa2ce864c17b4a4c4c22595d5d`
3. Actions → Deploy Cloudflare API → Run workflow. Without secrets the job skips deployment with a warning (it never reports a fake success).

### Migrations
Add new files as `migrations/000N_name.sql`. Only additive SQL (CREATE ... IF NOT EXISTS, ALTER TABLE ADD COLUMN, INSERT OR IGNORE). Never DROP/DELETE production data.
