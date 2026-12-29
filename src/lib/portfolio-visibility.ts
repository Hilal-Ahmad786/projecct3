// Which case studies may be shown as client work.
//
// Every entry has a status, kept in src/data/portfolio-status.json and set by the owner:
//   verified      real client work the owner confirms. The ONLY status shown as client work.
//   confidential  real, but the client does not allow it to be shown
//   internal      the company's own project, not client work
//   illustrative  an example scenario, not a real project (shown only where it is labelled as one)
//   unverified    not confirmed (the default for anything not listed). Hidden.
//
// A live link alone is NOT proof. Entries are never deleted; changing a status in the JSON file
// is the only thing needed to show or hide one.
import statusFile from '@/data/portfolio-status.json';

export type PortfolioStatus = 'verified' | 'confidential' | 'internal' | 'illustrative' | 'unverified';
export const PORTFOLIO_STATUSES: readonly PortfolioStatus[] = ['verified', 'confidential', 'internal', 'illustrative', 'unverified'];

type StatusEntry = { status: PortfolioStatus; note?: string };
const STATUSES = (statusFile as { statuses: Record<string, StatusEntry> }).statuses;

type Entry = { url?: string | null; link?: string | null; title?: string | null; name?: string | null };

/**
 * The key used in portfolio-status.json: the live link, normalised (no scheme, no "www.", no
 * trailing slash, lower case), else "scope|name" when there is no link.
 */
export function portfolioKey(scope: string, item: Entry): string {
  const link = (item.url || item.link || '').trim();
  if (/^https?:\/\//i.test(link)) return link.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '');
  return `${scope}|${(item.title || item.name || '').trim()}`;
}

export function portfolioStatus(slug: string, item: Entry): PortfolioStatus {
  const s = STATUSES[portfolioKey(slug, item)]?.status;
  return s && PORTFOLIO_STATUSES.includes(s) ? s : 'unverified';
}

/** Entries that may be shown as client work: status "verified" only. */
export function visibleCaseStudies<T extends object = any>(slug: string, items: T[] | null | undefined): T[] {
  if (!items) return [];
  return items.filter((item) => portfolioStatus(slug, item as Entry) === 'verified');
}

/**
 * Project table (the /projects gallery, featured lists, fallback list): only "verified" projects are
 * listed as client work. A project's key is its link (projectUrl), else "projects|slug".
 * Detail pages are not affected by this filter.
 */
export function clientWorkOnly<T extends object>(projects: T[] | null | undefined): T[] {
  if (!projects) return [];
  return projects.filter((p) => {
    const x = p as { projectUrl?: string | null; slug?: string };
    return portfolioStatus('projects', { url: x.projectUrl, title: x.slug }) === 'verified';
  });
}
