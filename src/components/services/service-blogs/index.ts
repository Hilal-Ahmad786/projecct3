import { hasServiceBlog } from '@/lib/service-blogs';
import type { ServiceArticleConfig } from '@/components/services/ServiceArticle';
import type { ServiceBlogDefinition } from './types';
import { ecommerceBlog } from './ecommerce';
import { ikasBlog } from './ikas';
import { shopifyBlog } from './shopify';
import { customEcommerceBlog } from './custom-ecommerce';
import { marketplaceBlog } from './marketplace';
import { seoBlog } from './seo';
import { ecommerceSeoBlog } from './ecommerce-seo';
import { technicalSeoBlog } from './technical-seo';
import { googleAdsBlog } from './google-ads';
import { googleSearchAdsBlog } from './google-search-ads';
import { googleShoppingBlog } from './google-shopping';
import { metaAdsBlog } from './meta-ads';
import { facebookAdsBlog } from './facebook-ads';
import { instagramAdsBlog } from './instagram-ads';
import { performanceMaxBlog } from './performance-max';
import { ecommerceMetaAdsBlog } from './ecommerce-meta-ads';
import { chatbotDevelopmentBlog } from './chatbot-development';
import { whatsappBotsBlog } from './whatsapp-bots';
import { workflowAutomationBlog } from './workflow-automation';
import { apiDevelopmentBlog } from './api-development';

// Presentation config per service blog. The list of enabled services/locales
// lives in src/lib/service-blogs.ts (kept JSX-free for the sitemap).
const definitions: Record<string, ServiceBlogDefinition> = {
  'e-commerce': ecommerceBlog,
  'ikas-development': ikasBlog,
  'shopify-development': shopifyBlog,
  'custom-ecommerce': customEcommerceBlog,
  'marketplace-development': marketplaceBlog,
  'seo': seoBlog,
  'ecommerce-seo': ecommerceSeoBlog,
  'technical-seo': technicalSeoBlog,
  'google-ads': googleAdsBlog,
  'google-search-ads': googleSearchAdsBlog,
  'google-shopping': googleShoppingBlog,
  'performance-max': performanceMaxBlog,
  'meta-ads': metaAdsBlog,
  'facebook-ads': facebookAdsBlog,
  'instagram-ads': instagramAdsBlog,
  'ecommerce-meta-ads': ecommerceMetaAdsBlog,
  'chatbot-development': chatbotDevelopmentBlog,
  'whatsapp-bots': whatsappBotsBlog,
  'workflow-automation': workflowAutomationBlog,
  'api-development': apiDevelopmentBlog,
};

export function getServiceBlog(serviceSlug: string, locale: string): ServiceBlogDefinition | null {
  return hasServiceBlog(serviceSlug, locale) ? definitions[serviceSlug] ?? null : null;
}

/** Per-article presentation details, with service-level fallbacks. */
export function getServiceArticlePresentation(blog: ServiceBlogDefinition, slug: string, title: string) {
  const entry = blog.articles.find((article) => article.slug === slug);
  const config: ServiceArticleConfig = entry?.ctas
    ? { ...blog.config, ctas: { ...blog.config.ctas, ...entry.ctas } }
    : blog.config;
  return {
    config,
    category: entry?.categoryLabel ?? blog.defaultCategoryLabel,
    coverAlt: entry?.imageAlt ?? title,
    readingMinutes: entry?.readingMinutes,
  };
}
