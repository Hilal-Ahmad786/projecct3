// Case studies that cannot be backed by a real client or a live link are hidden, not deleted.
//
// Rule: an entry is shown only if it has an http(s) link to a real project. Everything
// else stays in the database and in the locale files, untouched, and can be shown again
// by setting HIDE_UNVERIFIED_CASE_STUDIES to false, or per entry by adding its live link.
//
// Applies to: DB Service.content.portfolio (+ translations) and the locale-file
// `serviceSubpages.<slug>.portfolio.items`. Internal links (/en/projects/...) built from the
// Project table are real projects and are added after this filter, so they are not affected.
export const HIDE_UNVERIFIED_CASE_STUDIES = true;

type MaybeLinked = object;

export function hasLiveLink(item: MaybeLinked): boolean {
  const { url, link } = item as { url?: string | null; link?: string | null };
  const v = url || link || '';
  return /^https?:\/\//i.test(v);
}

export function visibleCaseStudies<T extends MaybeLinked = any>(items: T[] | null | undefined): T[] {
  if (!items) return [];
  return HIDE_UNVERIFIED_CASE_STUDIES ? items.filter(hasLiveLink) : items;
}
