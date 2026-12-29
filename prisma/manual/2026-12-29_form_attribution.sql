-- Form attribution: 8 optional text columns on each of two tables.
-- Additive only: no data is changed or removed, existing rows get NULL.
-- Old code keeps working after this runs, so apply it BEFORE deploying the code.
-- Rollback (if ever needed): drop the same 16 columns.

ALTER TABLE "ProjectRequest"
  ADD COLUMN "landingPage"    TEXT,
  ADD COLUMN "submissionPage" TEXT,
  ADD COLUMN "service"        TEXT,
  ADD COLUMN "language"       TEXT,
  ADD COLUMN "utmSource"      TEXT,
  ADD COLUMN "utmMedium"      TEXT,
  ADD COLUMN "utmCampaign"    TEXT,
  ADD COLUMN "gclid"          TEXT;

ALTER TABLE "ContactMessage"
  ADD COLUMN "landingPage"    TEXT,
  ADD COLUMN "submissionPage" TEXT,
  ADD COLUMN "service"        TEXT,
  ADD COLUMN "language"       TEXT,
  ADD COLUMN "utmSource"      TEXT,
  ADD COLUMN "utmMedium"      TEXT,
  ADD COLUMN "utmCampaign"    TEXT,
  ADD COLUMN "gclid"          TEXT;
