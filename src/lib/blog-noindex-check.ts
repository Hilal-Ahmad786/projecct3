import { NOINDEX_SERVICE_BLOGS } from '@/data/noindexServiceBlogs';

// Which service blog pages load a post's category, and which of them are noindexed.
// Mirrors the page logic: the page's blog category is the service's parentSlug or its
// own slug; the feed shows posts written in the page language or translated into it,
// and a non-English page with none falls back to the English posts of that category.

export type PostLike = { category: string; language: string; translationLocales?: string[] };
export type ServiceCategory = { slug: string; parentSlug: string | null };

const LOCALES = ['tr', 'en', 'de', 'ar', 'ur'] as const;

function loadsPost(post: PostLike, locale: string) {
  return post.language === locale || (post.translationLocales ?? []).includes(locale);
}

export function pagesLoadingCategory(post: PostLike, services: ServiceCategory[], allPosts: PostLike[] = [post]) {
  const pages: { slug: string; locale: string }[] = [];
  for (const s of services) {
    const category = s.parentSlug || s.slug;
    if (category !== post.category) continue;
    for (const locale of LOCALES) {
      const sameCategory = allPosts.filter((p) => p.category === category);
      const direct = sameCategory.filter((p) => loadsPost(p, locale));
      const shown = direct.length ? direct : locale === 'en' ? [] : sameCategory.filter((p) => loadsPost(p, 'en'));
      if (shown.includes(post)) pages.push({ slug: s.slug, locale });
    }
  }
  return pages;
}

/** Pages that now load this post but are still on the noindex list (they must come off it). */
export function noindexConflicts(post: PostLike, services: ServiceCategory[], allPosts?: PostLike[]) {
  return pagesLoadingCategory(post, services, allPosts).filter(({ slug, locale }) =>
    (NOINDEX_SERVICE_BLOGS as Record<string, readonly string[]>)[locale]?.includes(slug),
  );
}

/** Warnings for a just-published post: noindexed service blog pages that would now list it. */
export async function noindexWarningsForPost(post: { category: string; language: string; status: string; id: string }) {
  if (post.status !== 'PUBLISHED') return [] as { slug: string; locale: string }[];
  try {
    const { getPrisma } = await import('@/lib/db/prisma');
    const prisma = getPrisma();
    const [services, rows] = await Promise.all([
      prisma.service.findMany({ select: { slug: true, parentSlug: true } }),
      prisma.blogPost.findMany({ where: { status: 'PUBLISHED', category: post.category }, select: { id: true, category: true, language: true, translations: { select: { locale: true } } } }),
    ]);
    const all = rows.map((r) => ({ id: r.id, category: r.category, language: r.language, translationLocales: r.translations.map((t) => t.locale) }));
    const mine = all.find((r) => r.id === post.id);
    if (!mine) return [];
    const withFallbacks = [...services, { slug: 'ikas-development', parentSlug: 'e-commerce' }, { slug: 'ecommerce-meta-ads', parentSlug: null }]
      .filter((s, i, a) => a.findIndex((x) => x.slug === s.slug) === i);
    const conflicts = noindexConflicts(mine, withFallbacks, all);
    if (conflicts.length) console.warn(`[blog-noindex] Published post ${post.id} is listed by ${conflicts.length} noindexed service blog page(s). Remove them from src/data/noindexServiceBlogs.json:`, conflicts);
    return conflicts;
  } catch (err) {
    console.error('[blog-noindex] check failed', err);
    return [];
  }
}
