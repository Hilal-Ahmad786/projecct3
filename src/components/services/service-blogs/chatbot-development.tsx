import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { CtaCopy } from '@/components/services/ServiceArticle';
import type { ServiceBlogDefinition } from './types';
import { ChatbotAcceptanceExample, ChatbotFlowExample } from '@/components/services/chatbot-demos/ChatbotArticleInteractions';
import manifest from '../../../../content/blog/chatbot-development/manifest.json';

const servicePath = '/tr/hizmetler/chatbot-development';
const enquiry = '/tr/start-project?service=chatbot-development';
const link = (label: string, href: string) => ({ label, href });
const cta = { heading: 'Chatbot ihtiyacınızı birlikte değerlendirelim', text: 'Web sitenizi ve müşterilerinizin sık sorduğu soruları paylaşın; ilk kapsamı birlikte belirleyelim.', primary: link('Chatbot Projemi Değerlendirin', enquiry), secondary: link('Hizmeti İnceleyin', servicePath) };
const articleCta = (heading: string, text: string, detailLabel: string, detailHref: string): CtaCopy => ({ heading, text, primary: link('Chatbot Projemi Değerlendirin', enquiry), secondary: link(detailLabel, detailHref) });
const articleCtas: Record<string, Partial<Record<'early' | 'middle' | 'closing', CtaCopy>>> = {
  'chatbot-nedir-nasil-calisir': {
    early: articleCta('Chatbot işletmeniz için uygun mu?', 'Sık sorulan soruları ve mevcut destek düzeninizi birlikte inceleyelim.', 'Hizmet genel bakışını inceleyin', servicePath),
    middle: articleCta('İlk kullanım alanını seçelim', 'Ürün, sipariş ve destek sorularını ayırarak ilk kapsamı belirleyelim.', 'Özellikleri inceleyin', `${servicePath}/ozellikler`),
    closing: articleCta('İlk chatbot senaryonuzu birlikte planlayalım', 'Site adresinizi ve sık gelen üç soruyu paylaşın.', 'Fiyatlandırmayı inceleyin', `${servicePath}/fiyatlandirma`),
  },
  'e-ticaret-chatbot-siparis-destek': {
    early: articleCta('Mağazanızda hangi görevler tekrarlanıyor?', 'Ürün sorularını, sipariş taleplerini ve destek aktarımını ayrı ayrı değerlendirin.', 'Özellikleri inceleyin', `${servicePath}/ozellikler`),
    middle: articleCta('İlk sürümün kontrol ölçütlerini belirleyin', 'Gerekli veri kaynaklarını ve beklenen davranışları birlikte netleştirelim.', 'Süreç aşamalarını inceleyin', `${servicePath}/surec`),
    closing: articleCta('Mağazanız için chatbot kapsamını planlayalım', 'Mağaza adresinizi ve sık gelen müşteri sorularını paylaşın.', 'Chatbot hizmetini inceleyin', servicePath),
  },
};
const renderMarker = (marker: string) => {
  if (marker === '[[CHATBOT:flow]]') return <ChatbotFlowExample />;
  if (marker === '[[CHATBOT:acceptance]]') return <ChatbotAcceptanceExample />;
  return null;
};
const contentFor = (slug: string) => readFileSync(join(process.cwd(), 'content/blog/chatbot-development', `${slug}.md`), 'utf8');
const readingMinutes = (text: string) => Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 220));

export const chatbotDevelopmentBlog: ServiceBlogDefinition = {
  config: { serviceName: 'Chatbot Geliştirme', servicePath, blogLabel: 'Chatbot Geliştirme Rehberleri', brandLine: 'PakSoft · Chatbot Geliştirme', allGuidesLabel: 'Tüm chatbot geliştirme rehberleri', overviewLabel: 'Chatbot Geliştirme Hizmetini İnceleyin', jsonLdSection: 'Chatbot Geliştirme Rehberleri', renderMarker, ctas: { early: cta, middle: cta, closing: { ...cta, heading: 'İlk chatbot senaryonuzu birlikte seçelim' } } },
  defaultCategoryLabel: 'Chatbot Geliştirme Rehberi',
  articles: manifest.map((entry) => ({ ...entry, readingMinutes: (entry as { readingMinutes?: number }).readingMinutes ?? readingMinutes(contentFor(entry.slug)), ctas: articleCtas[entry.slug] })),
};

export function getChatbotDevelopmentGuides() {
  return manifest.map((entry) => ({
    ...entry,
    title: entry.slug === 'e-ticaret-chatbot-siparis-destek' ? 'Mağazanız İçin Chatbot Nasıl Planlanır?' : entry.heading,
    readingMinutes: readingMinutes(contentFor(entry.slug)),
  }));
}
export function getChatbotDevelopmentGuide(slug: string) {
  const entry = manifest.find((item) => item.slug === slug);
  if (!entry) return null;
  return { ...entry, title: (entry as typeof entry & { articleHeading?: string }).articleHeading ?? entry.heading, metaTitle: entry.title, content: contentFor(entry.slug), publishedAt: entry.datePublished, updatedAt: entry.datePublished, language: 'tr' };
}
