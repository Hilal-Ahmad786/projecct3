-- Rollback for form attribution. It KEEPS the 16 columns.
--
-- 1. Redeploy the previous code. Old code never reads or writes these columns, so nothing breaks.
-- 2. Optional, only if the stored values must go too: clear them (the columns stay).
BEGIN;
SET LOCAL lock_timeout = '3s';
UPDATE "ProjectRequest" SET "landingPage"=NULL,"submissionPage"=NULL,"inferredService"=NULL,"language"=NULL,"utmSource"=NULL,"utmMedium"=NULL,"utmCampaign"=NULL,"gclid"=NULL
  WHERE "landingPage" IS NOT NULL OR "submissionPage" IS NOT NULL OR "inferredService" IS NOT NULL OR "language" IS NOT NULL OR "utmSource" IS NOT NULL OR "utmMedium" IS NOT NULL OR "utmCampaign" IS NOT NULL OR "gclid" IS NOT NULL;
UPDATE "ContactMessage" SET "landingPage"=NULL,"submissionPage"=NULL,"inferredService"=NULL,"language"=NULL,"utmSource"=NULL,"utmMedium"=NULL,"utmCampaign"=NULL,"gclid"=NULL
  WHERE "landingPage" IS NOT NULL OR "submissionPage" IS NOT NULL OR "inferredService" IS NOT NULL OR "language" IS NOT NULL OR "utmSource" IS NOT NULL OR "utmMedium" IS NOT NULL OR "utmCampaign" IS NOT NULL OR "gclid" IS NOT NULL;
COMMIT;
-- Dropping the columns is NOT part of the rollback. Do it later, separately, only if wanted.
