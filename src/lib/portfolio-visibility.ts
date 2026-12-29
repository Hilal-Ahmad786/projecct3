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

type Entry = { url?: string | null; link?: string | null; title?: string | null };

/** The key used in portfolio-status.json: the live link when there is one, else "service|title". */
export function portfolioKey(slug: string, item: Entry): string {
  const link = (item.url || item.link || '').trim();
  if (/^https?:\/\//i.test(link)) return link.toLowerCase().replace(/\/+$/, '');
  return `${slug}|${(item.title || '').trim()}`;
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
