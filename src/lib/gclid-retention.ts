// How long an enquiry keeps its Google Ads click ID (gclid). After this the value is set to
// empty; the enquiry itself and its other attribution fields are not touched.
//
// Configure with the environment variable GCLID_RETENTION_DAYS (whole days, 1 to 365).
// Unset or invalid values fall back to the default, so a typo can never switch clearing off
// or make it delete sooner than intended.
export const GCLID_RETENTION_DEFAULT_DAYS = 90;

export function getGclidRetentionDays(raw: string | undefined = process.env.GCLID_RETENTION_DAYS): number {
  if (!raw || !/^\d{1,3}$/.test(raw.trim())) return GCLID_RETENTION_DEFAULT_DAYS;
  const n = parseInt(raw.trim(), 10);
  return n >= 1 && n <= 365 ? n : GCLID_RETENTION_DEFAULT_DAYS;
}
