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

export type ProjectKind = 'client' | 'own';
type StatusEntry = { status: PortfolioStatus; note?: string; kind?: ProjectKind; rank?: number; thumbnail?: string; hideLink?: boolean };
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

/** A project's label: "client", "own", or undefined (no label until the owner confirms). */
export function projectKind(slug: string, item: Entry): ProjectKind | undefined {
  const k = STATUSES[portfolioKey(slug, item)]?.kind;
  return k === 'client' || k === 'own' ? k : undefined;
}

/**
 * "Real project" does not confirm any result. Project results are shown only when they contain
 * no figure: an entry with a digit, %, "+" or "x" in its value or metric is dropped (e.g. "+200%",
 * "98%", "4.9/5", "x3 faster"). Plain facts such as "Shopify" or "Live" are kept.
 */
export function safeResults(results: unknown): { metric: string; value: string }[] {
  if (!Array.isArray(results)) return [];
  return results.filter((r): r is { metric: string; value: string } => {
    if (!r || typeof r !== 'object') return false;
    const { metric, value } = r as { metric?: unknown; value?: unknown };
    const text = `${metric ?? ''} ${value ?? ''}`;
    return typeof value === 'string' && value.trim() !== '' && !/[0-9%+]|\bx[0-9]/i.test(text);
  });
}

type ProjectLike = { projectUrl?: string | null; slug?: string; results?: unknown };
const asEntry = (p: ProjectLike) => ({ url: p.projectUrl, title: p.slug });

// A sentence that states a figure (percent, "+", "x3", "4.9/5", "1,000", "up to", a time span) is
// unproven. The one allowed claim is the 30-minute offer of the car-buying projects.
const FIGURE_SENTENCE = /\d+\s*(%|\+|x\b|k\b)|[+-]\s?\d+%|\bx\s?\d|\d\.\d\s?\/\s?5|\d{1,3}(,\d{3})+|\bup to\b|\b24\s?\/\s?7\b|\b7\s?\/\s?24\b|\d+\s*(days?|hours?|minutes?|min|weeks?|gün|saat|dakika|hafta|tage|stunden|minuten)/i;
const ALLOWED_FIGURE = /\b30\s*(minutes|dakika|minuten)/i;

/** Removes the sentences that state an unproven figure. Returns null when nothing is left. */
export function stripFigureSentences(text: unknown): string | null {
  if (typeof text !== 'string' || !text.trim()) return null;
  const kept = text.split(/(?<=[.!?])\s+|\n+/).filter((sentence) => !FIGURE_SENTENCE.test(sentence) || ALLOWED_FIGURE.test(sentence));
  const out = kept.join(' ').trim();
  return out || null;
}

/** One project, ready to show: the label added and unproven results and figures removed. */
export function decorateProject<T extends object>(project: T): T & { kind?: ProjectKind } {
  const p = project as ProjectLike & Record<string, unknown>;
  const text: Record<string, string | null> = {};
  for (const field of ['description', 'fullDescription', 'challenge', 'solution']) {
    if (field in p) text[field] = stripFigureSentences(p[field]);
  }
  // Optional "thumbnail" in portfolio-status.json replaces a wrong card image without touching the database.
  const thumbnail = STATUSES[portfolioKey('projects', asEntry(p))]?.thumbnail;
  // "hideLink": the live link does not work, so the card shows no link until the owner confirms the right one.
  const hideLink = STATUSES[portfolioKey('projects', asEntry(p))]?.hideLink === true;
  return { ...project, ...text, ...(thumbnail ? { thumbnail } : {}), ...(hideLink ? { projectUrl: null } : {}), results: safeResults(p.results), kind: projectKind('projects', asEntry(p)) };
}

/** A project page may be opened only for a verified project. */
export function isVerifiedProject(project: object | null | undefined): boolean {
  if (!project) return false;
  return portfolioStatus('projects', asEntry(project as ProjectLike)) === 'verified';
}

/**
 * Project table (the /projects gallery, featured lists, fallback list): only "verified" projects are
 * listed as client work, ordered by "rank" in portfolio-status.json (then the original order).
 * A project's key is its link (projectUrl), else "projects|slug". Each project gets its label
 * ("kind") and has unproven results removed.
 */
export function clientWorkOnly<T extends object>(projects: T[] | null | undefined): T[] {
  if (!projects) return [];
  const rankOf = (p: ProjectLike) => STATUSES[portfolioKey('projects', asEntry(p))]?.rank ?? 1000;
  return projects
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => isVerifiedProject(p))
    .sort((a, b) => rankOf(a.p as ProjectLike) - rankOf(b.p as ProjectLike) || a.i - b.i)
    .map(({ p }) => decorateProject(p));
}
