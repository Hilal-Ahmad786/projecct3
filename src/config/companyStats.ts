// Single source of truth for company stats.
// Only figures we can back up belong here (no client counts, satisfaction rates or
// team sizes). Update `projects` when the published portfolio count changes.
//   projects  - published portfolio entries (35 unique sites, Dec 2026)
//   years     - working in web development since 2021
//   languages - site locales: tr, en, de, ur, ar
export const COMPANY_STATS = {
  projects: '35+',
  years: '5+',
  languages: '5',
} as const;
