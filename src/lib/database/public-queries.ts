import { getPrisma } from '@/lib/db/prisma';
import { unstable_cache } from 'next/cache';
import { clientWorkOnly, decorateProject, isVerifiedProject } from '@/lib/portfolio-visibility';
import claimEditsFile from '@/data/claim-edits.json';
import {
  fallbackServices,
  fallbackServicesLocalized,
  fallbackProjects,
  fallbackServiceBySlug,
  fallbackSubServices,
} from './_fallback';

const getPrismaClient = () => getPrisma();

// Public service content is cached for 7 days (tag 'services'; admin edits
// revalidate the tag instantly) so service
// pages serve from the Next data cache instead of hitting Neon on every
// request — the hourly window was re-transferring the whole catalog 24×/day
// against the Neon free-tier transfer quota. Admin content mutations call
// revalidateTag('services'|'projects'|'pricing'|'blog'), so edits still appear
// immediately; the 24h clock only bounds how stale data can get if a bust is
// missed. Pages stay fully server-rendered — crawlers see identical complete
// HTML; this only changes where the data comes from, so it's SEO-safe.
const CACHE_OPTS = { revalidate: 604800, tags: ['services'] };

// Emergency kill-switch: set FORCE_BAKED_CONTENT=1 (Vercel env var) to serve
// the baked snapshot without touching Neon at all — use when the transfer
// quota is nearly exhausted and you'd rather freeze content than go down.
const forceBaked = () => process.env.FORCE_BAKED_CONTENT === '1';

// ikas Development is maintained in the repository's curated fallback until
// it is added to the live content database. Keep the public catalog complete
// without replacing an owner-managed database record if one is created later.
function withIkasFallback<T extends { slug?: string }>(services: T[], locale?: string): T[] {
  let result = services;
  for (const slug of ['ikas-development', 'ecommerce-meta-ads']) {
    if (result.some((service) => service.slug === slug)) continue;
    const curated = fallbackServiceBySlug(slug, locale);
    if (curated) result = [...result, curated as T];
  }
  return result;
}

// Now that public pages are statically prerendered, a DB error at build time
// would fail the whole deploy (previously these were dynamic, so DB errors were
// isolated per-request 500s). These helpers swallow DB errors and return a safe
// empty result so the build/runtime degrades gracefully instead of hard-failing.
// NOTE: this is a safety net — a persistent DB issue (e.g. an exceeded data
// transfer quota) still needs to be resolved for pages to show real content.
function dbError(scope: string, err: unknown) {
  console.error(`[public-queries] DB error in ${scope}:`, err);
}

// ==================== SERVICE QUERIES ====================

export const getPublishedServices = unstable_cache(
  async (locale?: string) => {
    if (forceBaked()) return fallbackServicesLocalized(locale);
    try {
      const services = await getPrismaClient().service.findMany({
        where: { status: { in: ['published', 'active'] } },
        include: {
          translations: locale ? { where: { locale } } : false,
          pricingPackages: true,
        },
        orderBy: { order: 'asc' },
      });
      if (!services.length) return fallbackServicesLocalized(locale);
      return withIkasFallback(services.map((service) => mergeServiceTranslation(service, locale)), locale);
    } catch (err) {
      dbError('getPublishedServices', err);
      return fallbackServicesLocalized(locale);
    }
  },
  ['public:services-all:v3'],
  CACHE_OPTS,
);

export const getFeaturedServices = unstable_cache(
  async (locale?: string) => {
    if (forceBaked()) return fallbackServicesLocalized(locale).filter((s) => s.featured);
    try {
      const services = await getPrismaClient().service.findMany({
        where: { status: { in: ['published', 'active'] }, featured: true },
        include: {
          translations: locale ? { where: { locale } } : false,
          pricingPackages: true,
        },
        orderBy: { order: 'asc' },
      });
      if (!services.length) return fallbackServicesLocalized(locale).filter((s) => s.featured);
      return withIkasFallback(services.map((service) => mergeServiceTranslation(service, locale)), locale);
    } catch (err) {
      dbError('getFeaturedServices', err);
      return fallbackServicesLocalized(locale).filter((s) => s.featured);
    }
  },
  ['public:services-featured:v3'],
  CACHE_OPTS,
);

// Trimmed sitemap query. The sitemap only needs: slug + updatedAt (for the URL
// and lastmod) and enough to decide which sub-pages exist (features / content
// sub-arrays / whether any pricing package exists). Previously it called
// getPublishedServices(), which additionally pulls each service's name, long
// descriptions, benefits, meta fields and FULL pricing-package rows for ~270
// services on every (re)generation — all discarded. We keep `content` because
// subPagesFor() inspects it, but drop the rest and reduce pricing to a bare
// existence check, cutting the transfer without losing any sitemap URLs.
export const getServicesForSitemap = unstable_cache(
  async () => {
    if (forceBaked()) {
      return fallbackServices.map((s) => ({
        slug: s.slug,
        updatedAt: s.updatedAt,
        features: s.features,
        content: s.content,
        pricingPackages: (s.pricingPackages ?? []).slice(0, 1).map((p: any) => ({ id: p.id })),
      }));
    }
    try {
      const services = await getPrismaClient().service.findMany({
        where: { status: { in: ['published', 'active'] } },
        select: {
          slug: true,
          updatedAt: true,
          features: true,
          content: true,
          // isParent + descriptions feed the thin-content indexation gate
          // (isSubstantialService) so the sitemap and the pages' robots meta
          // stay in agreement about what is indexable.
          isParent: true,
          fullDescription: true,
          shortDescription: true,
          pricingPackages: { select: { id: true }, take: 1 },
        },
        orderBy: { order: 'asc' },
      });
      return withIkasFallback(services);
    } catch (err) {
      dbError('getServicesForSitemap', err);
      return fallbackServices.map((s) => ({
        slug: s.slug,
        updatedAt: s.updatedAt,
        features: s.features,
        content: s.content,
        isParent: s.isParent,
        fullDescription: s.fullDescription,
        pricingPackages: (s.pricingPackages ?? []).slice(0, 1).map((p: any) => ({ id: p.id })),
      }));
    }
  },
  ['public:services-sitemap:v3'],
  CACHE_OPTS,
);

export const getPublishedServiceBySlug = unstable_cache(
  async (slug: string, locale?: string) => {
    if (forceBaked()) return fallbackServiceBySlug(slug, locale);
    try {
      const service = await getPrismaClient().service.findFirst({
        where: { slug, status: { in: ['published', 'active'] } },
        include: {
          translations: locale ? { where: { locale } } : false,
          pricingPackages: {
            orderBy: { tier: 'asc' },
          },
        },
      });
      if (!service) return fallbackServiceBySlug(slug, locale);
      return mergeServiceTranslation(service, locale);
    } catch (err) {
      dbError('getPublishedServiceBySlug', err);
      return fallbackServiceBySlug(slug, locale);
    }
  },
  ['public:service-by-slug:v3'],
  CACHE_OPTS,
);

// English is the base row, so English pages normally ignore the translation row. These two services
// were seeded from repository files whose English meta title and description exist only in the
// English translation row (the Service table has no meta columns), so for them English reads those
// two fields from it. Other services are untouched on purpose.
const EN_META_FROM_TRANSLATION = new Set(['ikas-development', 'ecommerce-meta-ads']);

// Unproven uptime guarantees, savings and performance figures are removed at read time (the database is
// not changed). See src/data/claim-edits.json: slug -> locale -> path -> new text, null = remove the item.
type ClaimEdits = Record<string, Record<string, Record<string, string | null>>>;
const CLAIM_EDITS = (claimEditsFile as unknown as { edits: ClaimEdits }).edits;

function applyClaimEdits(slug: string, locale: string, merged: any) {
  const edits = CLAIM_EDITS[slug]?.[locale];
  if (!edits || !merged) return merged;
  const out: any = { ...merged };
  const removals = new Map<string, Set<number>>(); // array path -> indexes to remove
  const clone = (parent: any, key: string) => {
    const v = parent[key];
    parent[key] = Array.isArray(v) ? [...v] : v && typeof v === 'object' ? { ...v } : v;
    return parent[key];
  };
  for (const [path, after] of Object.entries(edits)) {
    const keys = path.split('.');
    let node = out;
    for (let i = 0; i < keys.length - 1; i++) {
      if (node == null) break;
      node = clone(node, keys[i]);
    }
    if (node == null) {
      console.warn(`[claim-edits] path no longer resolves: ${slug}/${locale}/${path} (run scripts/check-claim-edits.mjs)`);
      continue;
    }
    const last = keys[keys.length - 1];
    if (after === null) {
      // list item (benefits.N / features.N) or a FAQ item (content.faq.N.answer): remove the whole item
      const isFaq = last === 'answer' && keys[keys.length - 3] === 'faq';
      const arrKeys = isFaq ? keys.slice(0, -2) : keys.slice(0, -1);
      const idx = Number(isFaq ? keys[keys.length - 2] : last);
      const arrPath = arrKeys.join('.');
      if (!removals.has(arrPath)) removals.set(arrPath, new Set());
      removals.get(arrPath)!.add(idx);
    } else {
      node[last] = after;
    }
  }
  for (const [arrPath, idxs] of removals) {
    const keys = arrPath.split('.');
    let node = out;
    for (let i = 0; i < keys.length - 1; i++) node = clone(node, keys[i]);
    const arr = node[keys[keys.length - 1]];
    if (Array.isArray(arr)) node[keys[keys.length - 1]] = arr.filter((_: unknown, i: number) => !idxs.has(i));
  }
  return out;
}

function mergeServiceTranslation(service: any, locale?: string) {
  return applyClaimEdits(service.slug, locale || 'en', mergeServiceTranslationRaw(service, locale));
}

function mergeServiceTranslationRaw(service: any, locale?: string) {
  const translation = service.translations?.[0];
  if (!translation || !locale || locale === 'en') {
    const { translations, ...rest } = service;
    if (locale === 'en' && translation && EN_META_FROM_TRANSLATION.has(service.slug)) {
      return { ...rest, metaTitle: translation.metaTitle ?? rest.metaTitle, metaDescription: translation.metaDescription ?? rest.metaDescription };
    }
    return rest;
  }

  const { translations, ...base } = service;
  return {
    ...base,
    name: translation.name || base.name,
    shortDescription: translation.shortDescription || base.shortDescription,
    fullDescription: translation.fullDescription || base.fullDescription,
    features: translation.features?.length ? translation.features : base.features,
    benefits: translation.benefits?.length ? translation.benefits : base.benefits,
    content: translation.content
      ? {
          ...(base.content as Record<string, unknown> || {}),
          ...(translation.content as Record<string, unknown> || {}),
          animation: (base.content as Record<string, unknown>)?.animation,
        }
      : base.content,
    metaTitle: translation.metaTitle,
    metaDescription: translation.metaDescription,
  };
}

// ==================== SUB-SERVICE QUERIES ====================

export const getSubServices = unstable_cache(
  async (parentSlug: string, locale?: string) => {
    if (forceBaked()) return fallbackSubServices(parentSlug, locale);
    try {
      const services = await getPrismaClient().service.findMany({
        where: { parentSlug, status: { in: ['published', 'active'] } },
        include: {
          translations: locale ? { where: { locale } } : false,
        },
        orderBy: { order: 'asc' },
      });
      if (!services.length) return fallbackSubServices(parentSlug, locale);
      const localizedServices = services.map((service) => mergeServiceTranslation(service, locale));
      return parentSlug === 'e-commerce' || parentSlug === 'meta-ads'
        ? withIkasFallback(localizedServices, locale).filter((service: any) => service.parentSlug === parentSlug)
        : localizedServices;
    } catch (err) {
      dbError('getSubServices', err);
      return fallbackSubServices(parentSlug, locale);
    }
  },
  ['public:sub-services:v3'],
  CACHE_OPTS,
);

export const getParentService = unstable_cache(
  async (slug: string, locale?: string) => {
    if (forceBaked()) {
      const s = fallbackServiceBySlug(slug, locale);
      return s ? { name: s.name, slug: s.slug, icon: s.icon, color: s.color } : null;
    }
    try {
      // Only 4 fields are returned, so only fetch those (plus the localized
      // name) instead of the full row with its multi-KB content JSON.
      const service = await getPrismaClient().service.findFirst({
        where: { slug, status: { in: ['published', 'active'] } },
        select: {
          name: true,
          slug: true,
          icon: true,
          color: true,
          translations: locale && locale !== 'en'
            ? { where: { locale }, select: { name: true } }
            : false,
        },
      });
      if (service) {
        const localizedName = (service as any).translations?.[0]?.name || service.name;
        return { name: localizedName, slug: service.slug, icon: service.icon, color: service.color };
      }
      const src = fallbackServiceBySlug(slug, locale);
      if (!src) return null;
      return { name: src.name, slug: src.slug, icon: src.icon, color: src.color };
    } catch (err) {
      dbError('getParentService', err);
      const s = fallbackServiceBySlug(slug, locale);
      return s ? { name: s.name, slug: s.slug, icon: s.icon, color: s.color } : null;
    }
  },
  ['public:parent-service:v3'],
  CACHE_OPTS,
);

// Lightweight service catalog for link lists (e.g. "related services" on every
// service detail page). The previous implementation pulled getPublishedServices
// — 268 full rows with content JSON, translations and pricing (~1.8-3.6 MB) —
// just to render 6 links. This selects only the card fields (~80 KB total).
const getServicesIndexCached = unstable_cache(
  async (locale?: string) => {
    const toIndex = (s: any) => ({
      slug: s.slug,
      name: s.name,
      shortDescription: s.shortDescription ?? null,
      category: s.category ?? null,
      isParent: !!s.isParent,
    });
    if (forceBaked()) return fallbackServicesLocalized(locale).map(toIndex);
    try {
      const services = await getPrismaClient().service.findMany({
        where: { status: { in: ['published', 'active'] } },
        select: {
          slug: true,
          name: true,
          shortDescription: true,
          category: true,
          isParent: true,
          translations: locale && locale !== 'en'
            ? { where: { locale }, select: { name: true, shortDescription: true } }
            : false,
        },
        orderBy: { order: 'asc' },
      });
      if (!services.length) return fallbackServicesLocalized(locale).map(toIndex);
      return withIkasFallback(services.map((s: any) => ({
        ...toIndex(s),
        name: s.translations?.[0]?.name || s.name,
        shortDescription: s.translations?.[0]?.shortDescription || s.shortDescription || null,
      })), locale);
    } catch (err) {
      dbError('getServicesIndex', err);
      return fallbackServicesLocalized(locale).map(toIndex);
    }
  },
  ['public:services-index:v3'],
  CACHE_OPTS,
);

// Card text (related-service cards, service lists) gets the same read-time claim edits as the detail pages.
// Applied outside the cache so a change in claim-edits.json takes effect on deploy.
export const getServicesIndex = async (locale?: string) => {
  const rows = await getServicesIndexCached(locale);
  return (rows as any[]).map((r) => {
    const edited = CLAIM_EDITS[r.slug]?.[locale || 'en']?.shortDescription;
    return typeof edited === 'string' ? { ...r, shortDescription: edited } : r;
  });
};

// ==================== PROJECT QUERIES ====================

const getPublishedProjectsCached = unstable_cache(
  async (locale?: string, category?: string) => {
    if (forceBaked()) return fallbackProjectList(locale, category);
    const where: Record<string, unknown> = { status: { in: ['published', 'PUBLISHED', 'active'] } };
    if (category) where.category = category;

    try {
      const projects = await getPrismaClient().project.findMany({
        where,
        include: {
          translations: locale ? { where: { locale } } : false,
        },
        orderBy: { createdAt: 'desc' },
      });

      if (!projects.length) return fallbackProjectList(locale, category);
      return projects.map((project) => mergeProjectTranslation(project, locale));
    } catch (err) {
      dbError('getPublishedProjects', err);
      return fallbackProjectList(locale, category);
    }
  },
  ['public:projects-all'],
  { revalidate: 604800, tags: ['projects'] },
);

// Status filter is applied outside the cache so a change in portfolio-status.json takes effect on deploy.
export const getPublishedProjects = async (locale?: string, category?: string) => clientWorkOnly(await getPublishedProjectsCached(locale, category));

// Merge a baked fallback project down to a single locale, reusing the same
// translation-merge logic the DB path uses.
function fallbackProjectList(locale?: string, category?: string) {
  let list = fallbackProjects;
  if (category) list = list.filter((p) => p.category === category);
  return list.map((p) => mergeProjectTranslation(fallbackForLocale(p, locale), locale));
}

function fallbackForLocale(p: any, locale?: string) {
  return {
    ...p,
    translations: locale ? (p.translations ?? []).filter((t: any) => t.locale === locale) : [],
  };
}

// Lightweight gallery query for the public /projects page. Selects only the
// fields the project grid actually renders and EXCLUDES the heavy detail-only
// fields (content JSON, fullDescription, challenge, solution, images) on both the
// project row and its 5 translations. The previous path (admin getProjects with
// `include: { translations: true }`) pulled full localized content for every card,
// which was the main data-transfer drain. Cached for 1h like the other public reads.
const getProjectsForGalleryCached = unstable_cache(
  async (limit = 50) => {
    if (forceBaked()) return fallbackProjects.slice(0, limit);
    try {
      const rows = await getPrismaClient().project.findMany({
        where: { status: { in: ['published', 'PUBLISHED', 'active'] } },
        select: {
          id: true,
          name: true,
          slug: true,
          client: true,
          category: true,
          industry: true,
          description: true,
          thumbnail: true,
          technologies: true,
          projectUrl: true,
          results: true,
          translations: {
            select: { locale: true, name: true, description: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: limit,
      });
      return rows.length ? rows : fallbackProjects.slice(0, limit);
    } catch (err) {
      dbError('getProjectsForGallery', err);
      return fallbackProjects.slice(0, limit);
    }
  },
  ['public:projects-gallery'],
  { revalidate: 604800, tags: ['projects'] },
);

// Status filter is applied outside the cache so a change in portfolio-status.json takes effect on deploy.
export const getProjectsForGallery = async (limit = 50) => clientWorkOnly(await getProjectsForGalleryCached(limit));

const getFeaturedProjectsCached = unstable_cache(
  async (locale?: string) => {
    if (forceBaked()) {
      return fallbackProjects.filter((p) => p.featured).map((p) => mergeProjectTranslation(fallbackForLocale(p, locale), locale));
    }
    try {
      const projects = await getPrismaClient().project.findMany({
        where: { status: { in: ['published', 'PUBLISHED', 'active'] }, featured: true },
        include: {
          translations: locale ? { where: { locale } } : false,
        },
        orderBy: { createdAt: 'desc' },
      });

      if (!projects.length) {
        return fallbackProjects.filter((p) => p.featured).map((p) => mergeProjectTranslation(fallbackForLocale(p, locale), locale));
      }
      return projects.map((project) => mergeProjectTranslation(project, locale));
    } catch (err) {
      dbError('getFeaturedProjects', err);
      return fallbackProjects.filter((p) => p.featured).map((p) => mergeProjectTranslation(fallbackForLocale(p, locale), locale));
    }
  },
  ['public:projects-featured'],
  { revalidate: 604800, tags: ['projects'] },
);

// Status filter is applied outside the cache so a change in portfolio-status.json takes effect on deploy.
export const getFeaturedProjects = async (locale?: string) => clientWorkOnly(await getFeaturedProjectsCached(locale));

const getPublishedProjectBySlugCached = unstable_cache(
  async (slug: string, locale?: string) => {
    if (forceBaked()) {
      const fb = fallbackProjects.find((p) => p.slug === slug);
      return fb ? mergeProjectTranslation(fallbackForLocale(fb, locale), locale) : null;
    }
    try {
      const project = await getPrismaClient().project.findFirst({
        where: { slug, status: { in: ['published', 'PUBLISHED', 'active'] } },
        include: {
          translations: locale ? { where: { locale } } : false,
        },
      });

      if (!project) {
        const fb = fallbackProjects.find((p) => p.slug === slug);
        return fb ? mergeProjectTranslation(fallbackForLocale(fb, locale), locale) : null;
      }

      return mergeProjectTranslation(project, locale);
    } catch (err) {
      dbError('getPublishedProjectBySlug', err);
      const fb = fallbackProjects.find((p) => p.slug === slug);
      return fb ? mergeProjectTranslation(fallbackForLocale(fb, locale), locale) : null;
    }
  },
  ['public:project-by-slug'],
  { revalidate: 604800, tags: ['projects'] },
);

// Only a verified project has a page (unverified: null, so the page returns 404). The status filter
// is applied outside the cache so a change in portfolio-status.json takes effect on deploy.
export const getPublishedProjectBySlug = async (slug: string, locale?: string) => {
  const project = await getPublishedProjectBySlugCached(slug, locale);
  return project && isVerifiedProject(project) ? decorateProject(project) : null;
};

function mergeProjectTranslation(project: any, locale?: string) {
  const translation = project.translations?.[0];
  if (!translation || !locale || locale === 'en') {
    const { translations, ...rest } = project;
    return rest;
  }

  const { translations, ...base } = project;
  return {
    ...base,
    name: translation.name || base.name,
    description: translation.description || base.description,
    fullDescription: translation.fullDescription || base.fullDescription,
    challenge: translation.challenge || base.challenge,
    solution: translation.solution || base.solution,
    results: translation.results || base.results,
    content: translation.content || base.content,
  };
}

// ==================== PRICING QUERIES ====================

export const getPublicPricingPackages = unstable_cache(
  async (serviceSlug?: string) => {
    if (forceBaked()) return fallbackPricingPackages(serviceSlug);
    const where: Record<string, unknown> = {};
    if (serviceSlug) {
      where.service = { slug: serviceSlug, status: { in: ['published', 'active'] } };
    } else {
      where.service = { status: { in: ['published', 'active'] } };
    }

    try {
      const packages = await getPrismaClient().pricingPackage.findMany({
        where,
        include: {
          service: {
            select: { id: true, name: true, slug: true, icon: true, color: true },
          },
        },
        orderBy: [{ service: { order: 'asc' } }, { tier: 'asc' }],
      });

      if (!packages.length) return fallbackPricingPackages(serviceSlug);

      // Group by service
      const grouped: Record<string, { service: any; packages: any[] }> = {};
      for (const pkg of packages) {
        const key = pkg.service.slug;
        if (!grouped[key]) {
          grouped[key] = { service: pkg.service, packages: [] };
        }
        const { service, ...pkgData } = pkg;
        grouped[key].packages.push(pkgData);
      }

      return Object.values(grouped);
    } catch (err) {
      dbError('getPublicPricingPackages', err);
      return fallbackPricingPackages(serviceSlug);
    }
  },
  ['public:pricing-packages'],
  { revalidate: 604800, tags: ['pricing', 'services'] },
);

// ==================== BLOG QUERIES (public, cached) ====================
// The admin blog-queries layer is uncached; these wrappers are what public
// pages / APIs / the sitemap must use so blog reads stop hitting Neon per
// request. Cached 1h (not 24h) so scheduled posts (publishedAt <= now checks)
// appear within the hour; admin blog mutations also call revalidateTag('blog').
// 24 h (was 1 h): admin publish/edit refreshes instantly via revalidateTag('blog');
// this only bounds how late a *scheduled* post (future publishedAt) appears.
const BLOG_CACHE_OPTS = { revalidate: 86400, tags: ['blog'] };

export const getPublicBlogPosts = unstable_cache(
  async (locale: string = 'en', page: number = 1, limit: number = 10, category?: string) => {
    try {
      const { getPublishedBlogPosts } = await import('@/lib/admin/database/blog-queries');
      // 'general' = the company-wide blog. Posts carry topical categories
      // ('ai', 'marketing', ...), so an exact category='general' match used to
      // return ZERO posts and the public blog rendered empty. The company blog
      // is defined as "everything that is not a per-service blog post", i.e.
      // exclude categories that are published service slugs.
      if (category === 'general') {
        const services = await getServicesIndex();
        const serviceSlugs = services.map((s: { slug: string }) => s.slug);
        const result = await getPublishedBlogPosts(locale, { page, limit }, undefined, serviceSlugs);
        // Locales with no posts in their language yet (e.g. ur) fall back to
        // the English listing rather than an empty "no posts" page. The post
        // pages themselves canonicalize to the source-language URL.
        if (result.total === 0 && locale !== 'en') {
          return await getPublishedBlogPosts('en', { page, limit }, undefined, serviceSlugs);
        }
        return result;
      }
      const result = await getPublishedBlogPosts(locale, { page, limit }, category);
      if (result.total === 0 && locale !== 'en') {
        return await getPublishedBlogPosts('en', { page, limit }, category);
      }
      return result;
    } catch (err) {
      dbError('getPublicBlogPosts', err);
      return { data: [], total: 0, page, limit, totalPages: 0 };
    }
  },
  ['public:blog-posts'],
  BLOG_CACHE_OPTS,
);

export const getPublicBlogPostBySlug = unstable_cache(
  async (slug: string, locale?: string) => {
    try {
      const { getBlogPostBySlug } = await import('@/lib/admin/database/blog-queries');
      const post = await getBlogPostBySlug(slug, locale);
      if (!post || post.status !== 'PUBLISHED') return null;
      return post;
    } catch (err) {
      dbError('getPublicBlogPostBySlug', err);
      return null;
    }
  },
  ['public:blog-post-by-slug'],
  BLOG_CACHE_OPTS,
);

// Service-specific article pages need to distinguish an unpublished/missing
// slug from a database outage. Unlike the general blog helper above, this
// query deliberately lets database errors reach the route error boundary.
export const getPublicServiceBlogPostBySlug = unstable_cache(
  async (slug: string, locale: string, category: string, cacheVersion = '') => {
    void cacheVersion;
    const { getBlogPostBySlug } = await import('@/lib/admin/database/blog-queries');
    const post = await getBlogPostBySlug(slug, locale);
    if (!post || post.status !== 'PUBLISHED' || !post.publishedAt || post.publishedAt > new Date()) return null;
    if (post.category !== category || post.language !== locale) return null;
    return post;
  },
  ['public:service-blog-post-by-slug:v3'],
  BLOG_CACHE_OPTS,
);

// Card fields for a service blog's listing and "related guide" box. Like the
// slug lookup above, errors propagate so the listing can tell an outage apart
// from an empty blog.
export const getPublicServiceBlogCards = unstable_cache(
  async (category: string, locale: string, limit: number = 24, cacheVersion = '') => {
    void cacheVersion;
    const posts = await getPrismaClient().blogPost.findMany({
      where: { status: 'PUBLISHED', publishedAt: { lte: new Date() }, category, language: locale },
      select: { slug: true, title: true, excerpt: true, featuredImage: true, publishedAt: true },
      orderBy: { publishedAt: 'desc' },
      take: limit,
    });
    return posts.map((post) => ({ ...post, publishedAt: post.publishedAt?.toISOString() ?? null }));
  },
  ['public:service-blog-cards:v3'],
  BLOG_CACHE_OPTS,
);

// Sitemap only needs slug + dates — not translations or full markdown content.
export const getBlogSlugsForSitemap = unstable_cache(
  async () => {
    try {
      return await getPrismaClient().blogPost.findMany({
        where: { status: 'PUBLISHED', publishedAt: { lte: new Date() } },
        select: { slug: true, publishedAt: true, updatedAt: true, language: true, category: true },
        orderBy: { publishedAt: 'desc' },
        take: 1000,
      });
    } catch (err) {
      dbError('getBlogSlugsForSitemap', err);
      return [];
    }
  },
  ['public:blog-sitemap:v3'],
  BLOG_CACHE_OPTS,
);

// Rebuild the grouped pricing structure from the baked service snapshot (each
// fallback service carries its pricingPackages inline).
function fallbackPricingPackages(serviceSlug?: string) {
  const services = serviceSlug
    ? fallbackServices.filter((s) => s.slug === serviceSlug)
    : fallbackServices;
  return services
    .filter((s) => Array.isArray(s.pricingPackages) && s.pricingPackages.length)
    .map((s) => ({
      service: { id: s.id, name: s.name, slug: s.slug, icon: s.icon, color: s.color },
      packages: s.pricingPackages,
    }));
}
