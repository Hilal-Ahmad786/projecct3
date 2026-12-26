import metaAdsArticles from '../../content/blog/meta-ads/manifest.json';
import facebookAdsArticles from '../../content/blog/facebook-ads/manifest.json';
import instagramAdsArticles from '../../content/blog/instagram-ads/manifest.json';
import { ENGINE_SERVICES } from '@/lib/engine-services';
import { MetadataRoute } from 'next';
import { localizeFullPath } from '@/lib/routes';
import { hasServiceBlog } from '@/lib/service-blogs';
import { Locale, defaultLocale } from '@/lib/i18n';
import { getServicesForSitemap } from '@/lib/database/public-queries';
import { isSubstantialService } from '@/lib/service-quality';
import corporateWebsiteArticles from '@/data/corporate-website-articles/tr.json';
import { getShopifyGuides } from '@/components/services/service-blogs/shopify-content';
import { getSeoGuides } from '@/components/services/service-blogs/seo';
import { getEcommerceSeoGuides } from '@/components/services/service-blogs/ecommerce-seo';
import { getTechnicalSeoGuides } from '@/components/services/service-blogs/technical-seo';
import customEcommerceArticles from '../../content/blog/custom-ecommerce/manifest.json';
import marketplaceArticles from '../../content/blog/marketplace/manifest.json';
import googleAdsArticles from '../../content/blog/google-ads/manifest.json';
import googleSearchAdsArticles from '../../content/blog/google-search-ads/manifest.json';
import googleShoppingArticles from '../../content/blog/google-shopping/manifest.json';
import performanceMaxArticles from '../../content/blog/performance-max/manifest.json';
import ecommerceMetaAdsArticles from '../../content/blog/ecommerce-meta-ads/manifest.json';
import chatbotDevelopmentArticles from '../../content/blog/chatbot-development/manifest.json';
import whatsappBotsArticles from '../../content/blog/whatsapp-bots/manifest.json';
import workflowAutomationArticles from '../../content/blog/workflow-automation/manifest.json';
import apiDevelopmentArticles from '../../content/blog/api-development/manifest.json';

import { SITE_URL as baseUrl } from '@/config/site';
const allLocales: Locale[] = ['en', 'tr', 'de', 'ar', 'ur'];

// Last content-change dates (avoids false "modified today" on every deploy)
const DATES = {
  seoRefresh: new Date('2026-04-26'), // date of the latest SEO overhaul
  blogBase: '2025-01',               // blog posts were published early 2025
};

const PRIORITY = {
  home: 1.0,
  mainNav: 0.9,
  services: 0.85,
  serviceDetail: 0.8,
  tools: 0.75,
  blog: 0.7,
  blogPost: 0.65,
  other: 0.6,
};

// --------------------------------------------------------------------------
// Page definitions
// --------------------------------------------------------------------------

// Main navigation pages (English paths — localizeFullPath handles localization)
const mainRoutes = [
  { path: '',           priority: PRIORITY.home,    changeFreq: 'daily'   as const, date: DATES.seoRefresh },
  { path: '/about',     priority: PRIORITY.mainNav, changeFreq: 'monthly' as const, date: DATES.seoRefresh },
  { path: '/services',  priority: PRIORITY.services,changeFreq: 'weekly'  as const, date: DATES.seoRefresh },
  { path: '/projects',  priority: PRIORITY.mainNav, changeFreq: 'weekly'  as const, date: DATES.seoRefresh },
  { path: '/contact',   priority: PRIORITY.mainNav, changeFreq: 'monthly' as const, date: DATES.seoRefresh },
  { path: '/careers',   priority: PRIORITY.other,   changeFreq: 'monthly' as const, date: DATES.seoRefresh },
  { path: '/pricing',   priority: PRIORITY.other,   changeFreq: 'monthly' as const, date: DATES.seoRefresh },
  { path: '/blog',      priority: PRIORITY.blog,    changeFreq: 'daily'   as const, date: DATES.seoRefresh },
  { path: '/start-project', priority: 0.8, changeFreq: 'monthly' as const, date: DATES.seoRefresh }, // conversion page
  { path: '/privacy-policy',   priority: PRIORITY.other, changeFreq: 'yearly' as const, date: DATES.seoRefresh },
  { path: '/terms-of-service', priority: PRIORITY.other, changeFreq: 'yearly' as const, date: DATES.seoRefresh },
  { path: '/cookie-policy',    priority: PRIORITY.other, changeFreq: 'yearly' as const, date: DATES.seoRefresh },
];

// Free tools (same English path for all locales — no path-segment translation)
const toolRoutes = [
  { path: '/tools',                 priority: PRIORITY.tools, changeFreq: 'monthly' as const },
  { path: '/tools/llm-calculator',  priority: PRIORITY.tools, changeFreq: 'monthly' as const },
  { path: '/tools/cost-estimator',  priority: PRIORITY.tools, changeFreq: 'monthly' as const },
  { path: '/tools/ai-readiness',    priority: PRIORITY.tools, changeFreq: 'monthly' as const },
];

// Turkish services with curated, written sub-pages (content/<service>/tr or a
// dedicated page component). Only these advertise sub-pages in the sitemap.
const ALL_SUBPAGES = ['/features', '/technologies', '/process', '/portfolio', '/pricing', '/faq', '/blog'];
const CURATED_TR_SERVICES: { slug: string; date: string; pages: string[] }[] = [
  // Services on the shared engine (content/<slug>/tr). Blog is listed only where guides exist.
  ...ENGINE_SERVICES.map((e) => ({ slug: e.slug, date: e.date, pages: e.blog ? ALL_SUBPAGES : ALL_SUBPAGES.filter((x) => x !== '/blog') })),
  { slug: 'seo', date: '2026-11-08', pages: ALL_SUBPAGES },
  { slug: 'ecommerce-seo', date: '2026-11-08', pages: ALL_SUBPAGES },
  { slug: 'technical-seo', date: '2026-11-08', pages: ALL_SUBPAGES },
  { slug: 'google-ads', date: '2026-11-08', pages: ALL_SUBPAGES },
  { slug: 'google-search-ads', date: '2026-11-08', pages: ALL_SUBPAGES },
  { slug: 'google-shopping', date: '2026-11-11', pages: ALL_SUBPAGES },
  { slug: 'performance-max', date: '2026-11-11', pages: ALL_SUBPAGES },
  { slug: 'meta-ads', date: '2026-11-19', pages: ALL_SUBPAGES },
  { slug: 'facebook-ads', date: '2026-11-19', pages: ALL_SUBPAGES },
  { slug: 'custom-ecommerce', date: '2026-11-05', pages: ALL_SUBPAGES },
  { slug: 'marketplace-development', date: '2026-11-05', pages: ALL_SUBPAGES },
  { slug: 'shopify-development', date: '2026-11-03', pages: ALL_SUBPAGES },
  { slug: 'ikas-development', date: '2026-11-03', pages: ALL_SUBPAGES },
  { slug: 'e-commerce', date: '2026-11-03', pages: ALL_SUBPAGES },
  { slug: 'corporate-website-design', date: '2026-11-01', pages: ALL_SUBPAGES },
];

// Blog posts are pulled live from the DB inside sitemap() (see below).
async function getBlogPostsForSitemap(): Promise<{ slug: string; date: Date; language: string; category: string }[]> {
  try {
    // Cached, slug+dates-only query — the old path pulled every post's full
    // markdown content and all translations, uncached, on each regeneration.
    const { getBlogSlugsForSitemap } = await import('@/lib/database/public-queries');
    const posts = await getBlogSlugsForSitemap();
    return posts
      .filter((p: { slug?: string }) => !!p.slug)
      .map((p: { slug: string; publishedAt?: Date | string | null; updatedAt?: Date | string; language?: string; category?: string }) => ({
        slug: p.slug,
        date: new Date(p.publishedAt || p.updatedAt || DATES.seoRefresh),
        language: p.language || 'en',
        category: p.category || 'general',
      }));
  } catch {
    return [];
  }
}

// --------------------------------------------------------------------------
// Helpers
// --------------------------------------------------------------------------

/** Build hreflang alternates for a given English path */
function buildAlternates(englishPath: string): Record<string, string> {
  const languages: Record<string, string> = {};
  allLocales.forEach(locale => {
    const localizedPath = englishPath ? localizeFullPath(englishPath, locale) : '';
    languages[locale] = `${baseUrl}/${locale}${localizedPath}`;
  });
  // x-default must match the value the page itself emits (lib/seo.ts builds it
  // from defaultLocale). Hardcoding /en here made the sitemap contradict the
  // page-level tag once the default moved to Turkish — and Google discards a
  // cluster whose signals disagree. It also has to use the *localized* path,
  // because /tr uses Turkish slugs (/tr/hakkimizda, not /tr/about).
  const defaultPath = englishPath ? localizeFullPath(englishPath, defaultLocale) : '';
  languages['x-default'] = `${baseUrl}/${defaultLocale}${defaultPath}`;
  return languages;
}

/** Build a single sitemap entry for one locale */
function entry(
  locale: Locale,
  englishPath: string,
  opts: {
    priority: number;
    changeFreq: MetadataRoute.Sitemap[0]['changeFrequency'];
    date: Date;
    includeAlternates?: boolean;
  }
): MetadataRoute.Sitemap[0] {
  const localizedPath = englishPath ? localizeFullPath(englishPath, locale) : '';
  return {
    url: `${baseUrl}/${locale}${localizedPath}`,
    lastModified: opts.date,
    changeFrequency: opts.changeFreq,
    priority: opts.priority,
    ...(opts.includeAlternates !== false && {
      alternates: { languages: buildAlternates(englishPath) },
    }),
  };
}

// --------------------------------------------------------------------------
// Sitemap
// --------------------------------------------------------------------------

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  // 1. Main navigation — all locales, localized paths
  mainRoutes.forEach(({ path, priority, changeFreq, date }) => {
    allLocales.forEach(locale => {
      entries.push(entry(locale, path, { priority, changeFreq, date }));
    });
  });

  // 2. Tools — all locales (path stays in English, no localization key for "tools")
  toolRoutes.forEach(({ path, priority, changeFreq }) => {
    allLocales.forEach(locale => {
      entries.push(entry(locale, path, { priority, changeFreq, date: DATES.seoRefresh }));
    });
  });

  // 3 + 4. Every published service (live from DB) — main page for all, plus the
  // sub-pages that actually have content. Replaces the old hardcoded ~24 slugs.
  let services: Record<string, unknown>[] = [];
  try {
    services = (await getServicesForSitemap()) as Record<string, unknown>[];
  } catch {
    services = [];
  }
  services.forEach(svc => {
    const slug = typeof svc.slug === 'string' ? svc.slug : null;
    if (!slug) return;
    // Thin long-tail services are noindexed (see src/lib/service-quality.ts);
    // a sitemap must not advertise noindexed URLs, so skip them entirely.
    if (!isSubstantialService(svc as Parameters<typeof isSubstantialService>[0])) return;
    const lastMod = svc.updatedAt ? new Date(svc.updatedAt as string) : DATES.seoRefresh;
    allLocales.forEach(locale => {
      entries.push(entry(locale, `/services/${slug}`, { priority: PRIORITY.serviceDetail, changeFreq: 'weekly', date: lastMod }));
    });
  });

  // 4. Service sub-pages: only the curated Turkish services, whose sub-pages carry
  // their own written content. The generic DB sub-pages (5 per service × 5 locales,
  // ~5,500 URLs of 400–600 words) stay published and indexable through internal
  // links, but are no longer advertised: they drew no clicks and diluted crawl
  // priority for the finished pages (Search Console, Nov 2026).
  CURATED_TR_SERVICES.forEach(({ slug, date, pages }) => {
    const lastMod = new Date(`${date}T00:00:00Z`);
    ['', ...pages].forEach((sub, index) => {
      const path = `/services/${slug}${sub}`;
      const candidate = `${baseUrl}/tr${localizeFullPath(path, 'tr')}`;
      if (entries.some(item => item.url === candidate)) return;
      entries.push(entry('tr', path, { priority: index === 0 ? PRIORITY.serviceDetail : PRIORITY.other, changeFreq: index === 0 ? 'weekly' : 'monthly', date: lastMod, includeAlternates: index === 0 }));
    });
  });

  // 5. Blog posts (live from DB). Each post exists in ONE language
  // (BlogPost.language), so list it once under its own locale — advertising
  // every slug under all 5 locales created duplicate URLs with bogus hreflang.
  const blogPosts = await getBlogPostsForSitemap();
  blogPosts.forEach(({ slug, date, language, category }) => {
    const loc = (allLocales as string[]).includes(language) ? (language as Locale) : 'en';
    const path = hasServiceBlog(category, loc) ? `/services/${category}/blog/${slug}` : `/blog/${slug}`;
    entries.push(entry(loc, path, {
      priority: PRIORITY.blogPost,
      changeFreq: 'weekly',
      date,
      includeAlternates: false,
    }));
  });

  // Repository-backed Shopify articles have no database publication record;
  // include only the two visible, localized routes from their manifest.
  getShopifyGuides().forEach(({ slug, dateModified }) => {
    entries.push(entry('tr', `/services/shopify-development/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'weekly',
      date: new Date(`${dateModified}T00:00:00Z`),
      includeAlternates: false,
    }));
  });

  // Facebook ads guides are repository-backed, like the Meta Ads guides.
  ecommerceMetaAdsArticles.forEach(({ slug }) => {
    entries.push(entry('tr', `/services/ecommerce-meta-ads/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date('2026-11-24T00:00:00Z'),
      includeAlternates: false,
    }));
  });
  apiDevelopmentArticles.forEach(({ slug, datePublished }) => {
    entries.push(entry('tr', `/services/api-development/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date(`${datePublished}T00:00:00Z`),
      includeAlternates: false,
    }));
  });
  workflowAutomationArticles.forEach(({ slug, datePublished }) => {
    entries.push(entry('tr', `/services/workflow-automation/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date(`${datePublished}T00:00:00Z`),
      includeAlternates: false,
    }));
  });
  whatsappBotsArticles.forEach(({ slug, datePublished }) => {
    entries.push(entry('tr', `/services/whatsapp-bots/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date(`${datePublished}T00:00:00Z`),
      includeAlternates: false,
    }));
  });
  chatbotDevelopmentArticles.forEach(({ slug, datePublished }) => {
    entries.push(entry('tr', `/services/chatbot-development/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: datePublished ? new Date(`${datePublished}T00:00:00Z`) : new Date('2026-12-02T00:00:00Z'),
      includeAlternates: false,
    }));
  });
  facebookAdsArticles.forEach(({ slug, datePublished }) => {
    entries.push(entry('tr', `/services/facebook-ads/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'weekly',
      date: new Date(`${datePublished}T00:00:00Z`),
      includeAlternates: false,
    }));
  });
  // Instagram ads guides are repository-backed, like the Meta Ads guides.
  instagramAdsArticles.forEach(({ slug, datePublished }) => {
    entries.push(entry('tr', `/services/instagram-ads/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'weekly',
      date: new Date(`${datePublished}T00:00:00Z`),
      includeAlternates: false,
    }));
  });

  // Repository-backed custom e-commerce guides have no CMS publication rows.
  // Include only the two visible article routes; their cards do not claim
  // publication dates, so sitemap lastmod reflects this content release.
  customEcommerceArticles.forEach(({ slug }) => {
    entries.push(entry('tr', `/services/custom-ecommerce/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date('2026-11-04T00:00:00Z'),
      includeAlternates: false,
    }));
  });

  // Repository-backed SEO guides (Turkish only, published from their manifest).
  getSeoGuides().forEach(({ slug, datePublished }) => {
    entries.push(entry('tr', `/services/seo/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date(`${datePublished}T00:00:00Z`),
      includeAlternates: false,
    }));
  });

  // Repository-backed e-commerce SEO guides (Turkish only, dated in manifest).
  getEcommerceSeoGuides().forEach(({ slug, datePublished }) => {
    entries.push(entry('tr', `/services/ecommerce-seo/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date(`${datePublished}T00:00:00Z`),
      includeAlternates: false,
    }));
  });

  // Repository-backed technical SEO guides (Turkish only, dated in their manifest).
  getTechnicalSeoGuides().forEach(({ slug, datePublished }) => {
    entries.push(entry('tr', `/services/technical-seo/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date(`${datePublished}T00:00:00Z`),
      includeAlternates: false,
    }));
  });

  // Repository-backed Google Ads guides are Turkish-only and have no authored
  // publication date, so the sitemap lastmod reflects the content release.
  googleAdsArticles.forEach(({ slug }) => {
    entries.push(entry('tr', `/services/google-ads/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date('2026-11-08T00:00:00Z'),
      includeAlternates: false,
    }));
  });
  googleSearchAdsArticles.forEach(({ slug, datePublished }) => {
    entries.push(entry('tr', `/services/google-search-ads/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date(`${datePublished}T00:00:00Z`),
      includeAlternates: false,
    }));
  });
  performanceMaxArticles.forEach(({ slug }) => {
    entries.push(entry('tr', `/services/performance-max/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date('2026-11-11T00:00:00Z'),
      includeAlternates: false,
    }));
  });
  googleShoppingArticles.forEach(({ slug }) => {
    entries.push(entry('tr', `/services/google-shopping/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date('2026-11-11T00:00:00Z'),
      includeAlternates: false,
    }));
  });

  metaAdsArticles.forEach(({ slug }) => {
    const path = `/services/meta-ads/blog/${slug}`;
    const candidate = `${baseUrl}/tr${localizeFullPath(path, 'tr')}`;
    if (!entries.some(item => item.url === candidate)) entries.push(entry('tr', path, { priority: PRIORITY.blogPost, changeFreq: 'monthly', date: new Date('2026-11-12T00:00:00Z'), includeAlternates: false }));
  });
  // Repository-backed pazaryeri guides (Turkish only, dated in their manifest).
  marketplaceArticles.forEach(({ slug, datePublished }) => {
    entries.push(entry('tr', `/services/marketplace-development/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date(`${datePublished}T00:00:00Z`),
      includeAlternates: false,
    }));
  });

  // Turkish-only editorial guides for the corporate website service. They use
  // nested service URLs rather than the database-backed /blog route and have
  // no translated counterparts, so do not emit hreflang alternates.
  Object.values(corporateWebsiteArticles).forEach(({ slug, dateModified }) => {
    entries.push(entry('tr', `/services/corporate-website-design/blog/${slug}`, {
      priority: PRIORITY.blogPost,
      changeFreq: 'monthly',
      date: new Date(dateModified),
      includeAlternates: false,
    }));
  });

  return entries;
}
