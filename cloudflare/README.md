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
