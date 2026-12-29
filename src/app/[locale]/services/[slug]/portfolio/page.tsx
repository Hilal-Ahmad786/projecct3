import { FacebookAdsTurkishPage, getFacebookAdsMeta, getFacebookAdsSocialMeta } from '@/components/services/FacebookAdsTurkishPage';
import { visibleCaseStudies } from '@/lib/portfolio-visibility';
import { getEngine } from '@/components/services/engine-registry';
import { MetaAdsTurkishPage, getMetaAdsMeta, getMetaAdsSocialMeta } from '@/components/services/MetaAdsTurkishPage';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { Locale, locales, defaultLocale } from '@/lib/i18n';
import { generateAlternateLinks, getServiceSubPageMeta } from '@/lib/seo';
import { localizeFullPath } from '@/lib/routes';
import { serviceRobots } from '@/lib/service-quality';
import PortfolioPageClient from './PortfolioPageClient';
import CorporateWebsiteSubpage, { getCorporateWebsiteSubpageMeta } from '@/components/services/CorporateWebsiteSubpage';
import EcommerceTurkishPage, { getEcommerceTurkishMeta, getEcommerceTurkishSocialMeta } from '@/components/e-commerce/EcommerceTurkishPage';
import IkasTurkishPortfolio, { getIkasTurkishPortfolioMeta } from '@/components/ikas/IkasTurkishPortfolio';
import ShopifyTurkishPortfolio, { shopifyPortfolioMeta } from '@/components/e-commerce/ShopifyTurkishPortfolio';
import CustomEcommerceTurkishPage, { getCustomEcommerceMeta } from '@/components/e-commerce/CustomEcommerceTurkishPage';
import MarketplaceTurkishPage, { getMarketplaceMeta } from '@/components/e-commerce/MarketplaceTurkishPage';
import TechnicalSeoTurkishPage, { getTechnicalSeoMeta, getTechnicalSeoSocialMeta } from '@/components/services/TechnicalSeoTurkishPage';
import SeoTurkishPage, { getSeoTurkishMeta, getSeoTurkishSocialMeta } from '@/components/services/SeoTurkishPage';
import EcommerceSeoTurkishPage, { getEcommerceSeoTurkishMeta, getEcommerceSeoTurkishSocialMeta } from '@/components/services/EcommerceSeoTurkishPage';
import { GoogleAdsTurkishPage, getGoogleAdsMeta, getGoogleAdsSocialMeta } from '@/components/services/GoogleAdsTurkishPage';
import { GoogleSearchAdsTurkishPage, getGoogleSearchAdsMeta, getGoogleSearchAdsSocialMeta } from '@/components/services/GoogleSearchAdsTurkishPage';
import { GoogleShoppingTurkishPage, getGoogleShoppingMeta, getGoogleShoppingSocialMeta } from '@/components/services/GoogleShoppingTurkishPage';
import { PerformanceMaxTurkishPage, getPerformanceMaxMeta, getPerformanceMaxSocialMeta } from '@/components/services/PerformanceMaxTurkishPage';

import { SITE_URL as baseUrl } from '@/config/site';

interface PageProps {
  params: Promise<{ slug: string; locale: Locale }>;
}

async function getService(slug: string, locale: string) {
  const { getPublishedServiceBySlug } = await import('@/lib/database/public-queries');
  return getPublishedServiceBySlug(slug, locale);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, locale } = await params;
  const validLocale = locales.includes(locale) ? locale : defaultLocale;
  const service = await getService(slug, validLocale);

  if (!service) {
    return { title: 'Service Not Found | PakSoft' };
  }

  const path = `/services/${slug}/portfolio`;
  const localizedPath = localizeFullPath(path, validLocale);

  const engineSvc = getEngine(slug, validLocale);
  const engineOn = !!engineSvc;
  const customMeta = engineOn ? engineSvc!.getMeta('portfolio') : slug === 'facebook-ads' && validLocale === 'tr' ? getFacebookAdsMeta('portfolio') : slug === 'meta-ads' && validLocale === 'tr' ? getMetaAdsMeta('portfolio') : slug === 'performance-max' && validLocale === 'tr' ? getPerformanceMaxMeta('portfolio') : slug === 'google-shopping' && validLocale === 'tr' ? getGoogleShoppingMeta('portfolio') : slug === 'google-search-ads' && validLocale === 'tr' ? getGoogleSearchAdsMeta('portfolio') : slug === 'google-ads' && validLocale === 'tr' ? getGoogleAdsMeta('portfolio') : slug === 'technical-seo' && validLocale === 'tr' ? getTechnicalSeoMeta('portfolio') : slug === 'ecommerce-seo' && validLocale === 'tr' ? getEcommerceSeoTurkishMeta('portfolio') : slug === 'seo' && validLocale === 'tr' ? getSeoTurkishMeta('portfolio') : slug === 'marketplace-development' && validLocale === 'tr' ? getMarketplaceMeta('portfolio') : slug === 'custom-ecommerce' && validLocale === 'tr' ? getCustomEcommerceMeta('portfolio')
    : slug === 'corporate-website-design' && (validLocale === 'tr' || validLocale === 'en')
    ? getCorporateWebsiteSubpageMeta('portfolio', validLocale)
    : slug === 'e-commerce' && validLocale === 'tr' ? getEcommerceTurkishMeta('portfolio')
    : slug === 'ikas-development' && validLocale === 'tr' ? getIkasTurkishPortfolioMeta()
    : slug === 'shopify-development' && validLocale === 'tr' ? shopifyPortfolioMeta : null;
  const { title, description } = customMeta || getServiceSubPageMeta('portfolio', validLocale, service.name);
  const isTurkishCorporatePortfolio = slug === 'corporate-website-design' && validLocale === 'tr';
  const canonicalUrl = `${baseUrl}/${validLocale}${localizedPath}`;

  return {
    title,
    description,
    robots: engineOn ? { index: true, follow: true } : (slug === 'facebook-ads' || slug === 'google-search-ads' || slug === 'google-shopping' || slug === 'performance-max') && validLocale === 'tr' ? { index: true, follow: true } : serviceRobots(service),
    ...(slug === 'ecommerce-seo' && validLocale === 'tr' ? getEcommerceSeoTurkishSocialMeta('portfolio', canonicalUrl) : {}),
    ...(slug === 'seo' && validLocale === 'tr' ? getSeoTurkishSocialMeta('portfolio', canonicalUrl) : {}),
    ...(slug === 'technical-seo' && validLocale === 'tr' ? getTechnicalSeoSocialMeta('portfolio', canonicalUrl) : {}),
    ...(slug === 'performance-max' && validLocale === 'tr' ? getPerformanceMaxSocialMeta('portfolio', canonicalUrl) : {}),
    ...(engineOn ? engineSvc!.getSocialMeta('portfolio', canonicalUrl) : {}),
    ...(slug === 'facebook-ads' && validLocale === 'tr' ? getFacebookAdsSocialMeta('portfolio', canonicalUrl) : {}),
    ...(slug === 'meta-ads' && validLocale === 'tr' ? getMetaAdsSocialMeta('portfolio', canonicalUrl) : {}),
    ...(slug === 'google-shopping' && validLocale === 'tr' ? getGoogleShoppingSocialMeta('portfolio', canonicalUrl) : {}),
    ...(slug === 'google-search-ads' && validLocale === 'tr' ? getGoogleSearchAdsSocialMeta('portfolio', canonicalUrl) : {}),
    ...(slug === 'google-ads' && validLocale === 'tr' ? getGoogleAdsSocialMeta('portfolio', canonicalUrl) : {}),
    alternates: {
      canonical: canonicalUrl,
      languages: generateAlternateLinks(path),
    },
    ...(slug === 'shopify-development' && validLocale === 'tr' ? {
      openGraph: { title, description, url: canonicalUrl, siteName: 'PakSoft', locale: 'tr_TR', type: 'website' as const, images: [{ url: `${baseUrl}/images/portfolio/termopazar.png`, width: 1366, height: 850, alt: 'Termopazar Shopify mağaza portföy örneği' }] },
      twitter: { card: 'summary_large_image' as const, title, description, images: [`${baseUrl}/images/portfolio/termopazar.png`] },
    } : isTurkishCorporatePortfolio ? {
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: 'PakSoft',
        locale: 'tr_TR',
        type: 'website' as const,
        images: [{ url: `${baseUrl}/images/portfolio/sun-container.png`, width: 1366, height: 850, alt: 'Sun Container kurumsal web sitesi örneği' }],
      },
      twitter: {
        card: 'summary_large_image' as const,
        title,
        description,
        images: [`${baseUrl}/images/portfolio/sun-container.png`],
      },
    } : slug === 'e-commerce' && validLocale === 'tr' ? getEcommerceTurkishSocialMeta('portfolio', canonicalUrl) : {}),
  };
}

// Enable ISR - revalidate every hour for better performance
export const revalidate = 604800; // weekly safety net — admin edits refresh instantly via revalidateTag (Vercel CPU/ISR cost)

// Empty list = build nothing at deploy time, render each slug on its first
// request and cache it as ISR. Without this export Next treats the [slug]
// segment as fully dynamic and ignores `revalidate`: every request (and every
// <Link> prefetch) was a fresh server render with 0% CDN caching.
export function generateStaticParams() {
  return [];
}

export default async function ServicePortfolioPage({ params }: PageProps) {
  const { slug, locale } = await params;
  const service = await getService(slug, locale);

  if (!service) {
    notFound();
  }

  if (slug === 'ecommerce-seo' && locale === 'tr') return <EcommerceSeoTurkishPage page="portfolio" />;

  if (slug === 'performance-max' && locale === 'tr') return <PerformanceMaxTurkishPage page="portfolio" />;
  { const eng = getEngine(slug, locale); if (eng) return <eng.Page page="portfolio" />; }
  if (slug === 'facebook-ads' && locale === 'tr') return <FacebookAdsTurkishPage page="portfolio" />;
  if (slug === 'meta-ads' && locale === 'tr') return <MetaAdsTurkishPage page="portfolio" />;
  if (slug === 'google-shopping' && locale === 'tr') return <GoogleShoppingTurkishPage page="portfolio" />;
  if (slug === 'google-search-ads' && locale === 'tr') return <GoogleSearchAdsTurkishPage page="portfolio" />;

  if (slug === 'google-ads' && locale === 'tr') return <GoogleAdsTurkishPage page="portfolio" />;

  if (slug === 'technical-seo' && locale === 'tr') return <TechnicalSeoTurkishPage page="portfolio" />;

  if (slug === 'seo' && locale === 'tr') return <SeoTurkishPage page="portfolio" />;

  if (slug === 'marketplace-development' && locale === 'tr') return <MarketplaceTurkishPage page="portfolio" />;

  if (slug === 'corporate-website-design' && (locale === 'tr' || locale === 'en')) {
    return <CorporateWebsiteSubpage page="portfolio" locale={locale} />;
  }
  if (slug === 'custom-ecommerce' && locale === 'tr') return <CustomEcommerceTurkishPage page="portfolio" />;
  if (slug === 'e-commerce' && locale === 'tr') return <EcommerceTurkishPage page="portfolio" />;
  if (slug === 'ikas-development' && locale === 'tr') return <IkasTurkishPortfolio />;
  if (slug === 'shopify-development' && locale === 'tr') return <ShopifyTurkishPortfolio />;

  const content = service.content as any || {};
  let portfolio: any[] = visibleCaseStudies(slug, content.portfolio || []);

  // Do not present unrelated company projects as ikas case studies when we
  // have no verified project content for this service yet.
  if (slug === 'ikas-development' && portfolio.length === 0) {
    notFound();
  }

  // Content fallback: services without their own portfolio show real featured
  // projects (Project table) instead of an empty "coming soon" state, enriched
  // with description/technologies and linked to the project page.
  if (portfolio.length === 0) {
    const { getFeaturedProjects } = await import('@/lib/database/public-queries');
    const projects = await getFeaturedProjects(locale);
    portfolio = (projects || []).slice(0, 6).map((p: any) => ({
      title: p.name,
      category: p.industry || p.category || '',
      image: p.thumbnail || '',
      description: p.description || undefined,
      technologies: p.technologies?.length ? p.technologies : undefined,
      link: `/${locale}/projects/${p.slug}`,
    }));
  }

  return (
    <PortfolioPageClient
      serviceName={service.name}
      serviceSlug={slug}
      serviceColor={service.color}
      portfolio={portfolio}
      locale={locale}
    />
  );
}
