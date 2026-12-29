// Service blog pages that send noindex,follow and are left out of hreflang.
//
// The list itself is src/data/noindexServiceBlogs.json (1,238 URLs, one slug list
// per language) so scripts can read the same file. It comes from the sub-page
// audit: page = "blog", class = "empty", action = noindex, minus:
//   - /en/services/corporate-website-design/blog (lists 6 articles), and
//   - /tr/.../magento-development/blog and /tr/.../b2b-ecommerce/blog, which load
//     the 3 published e-commerce posts.
// A page that loads a published post must never be in the list. The checker in
// src/lib/blog-noindex-check.ts (used when a post is published) and
// scripts/check-blog-noindex.mjs enforce that.
//
// To take a page out of the list, delete its slug from the JSON.
import { locales, type Locale } from '@/lib/i18n';
import list from './noindexServiceBlogs.json';

export const NOINDEX_SERVICE_BLOGS = list as Record<Locale, readonly string[]>;

const SETS: Record<string, Set<string>> = Object.fromEntries(
  Object.entries(NOINDEX_SERVICE_BLOGS).map(([locale, slugs]) => [locale, new Set(slugs)]),
);

export function isNoindexServiceBlog(slug: string, locale: string): boolean {
  return SETS[locale]?.has(slug) ?? false;
}

/**
 * hreflang for a service blog page. A noindex page gets none, and no page points
 * to a noindex variant. x-default is the English page when English is indexable.
 */
export function serviceBlogAlternates(
  slug: string,
  locale: string,
  build: (locale: Locale) => string,
  buildDefault: () => string,
): Record<string, string> | undefined {
  if (isNoindexServiceBlog(slug, locale)) return undefined;
  const languages: Record<string, string> = {};
  for (const l of locales) if (!isNoindexServiceBlog(slug, l)) languages[l] = build(l);
  if (!isNoindexServiceBlog(slug, 'en')) languages['x-default'] = buildDefault();
  return languages;
}
