-- Form attribution: 8 optional text columns on each of two tables.
-- Additive only: no data is changed or removed, existing rows get NULL.
-- Old code keeps working after this runs, so apply it BEFORE deploying the code.
--
-- One transaction. If another session holds a lock, it gives up after 3 seconds
-- and changes nothing, rather than queueing behind it and blocking the site.
-- IF NOT EXISTS makes a second run a no-op.
--
-- Rollback KEEPS the columns (see 2026-12-29_form_attribution_rollback.sql).
BEGIN;
SET LOCAL lock_timeout = '3s';
SET LOCAL statement_timeout = '30s';

ALTER TABLE "ProjectRequest"
  ADD COLUMN IF NOT EXISTS "landingPage"    TEXT,
  ADD COLUMN IF NOT EXISTS "submissionPage" TEXT,
  ADD COLUMN IF NOT EXISTS "inferredService" TEXT,
  ADD COLUMN IF NOT EXISTS "language"       TEXT,
  ADD COLUMN IF NOT EXISTS "utmSource"      TEXT,
  ADD COLUMN IF NOT EXISTS "utmMedium"      TEXT,
  ADD COLUMN IF NOT EXISTS "utmCampaign"    TEXT,
  ADD COLUMN IF NOT EXISTS "gclid"          TEXT;

ALTER TABLE "ContactMessage"
  ADD COLUMN IF NOT EXISTS "landingPage"    TEXT,
  ADD COLUMN IF NOT EXISTS "submissionPage" TEXT,
  ADD COLUMN IF NOT EXISTS "inferredService" TEXT,
  ADD COLUMN IF NOT EXISTS "language"       TEXT,
  ADD COLUMN IF NOT EXISTS "utmSource"      TEXT,
  ADD COLUMN IF NOT EXISTS "utmMedium"      TEXT,
  ADD COLUMN IF NOT EXISTS "utmCampaign"    TEXT,
  ADD COLUMN IF NOT EXISTS "gclid"          TEXT;

COMMIT;
