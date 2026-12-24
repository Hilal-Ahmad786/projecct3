import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { CtaCopy } from '@/components/services/ServiceArticle';
import type { ServiceBlogDefinition } from './types';
import { WhatsAppMovementsExample, WhatsAppWindowExample } from '@/components/services/whatsapp-demos/WhatsAppArticleInteractions';
import manifest from '../../../../content/blog/whatsapp-bots/manifest.json';

const servicePath = '/tr/hizmetler/whatsapp-bots';
const enquiry = '/tr/start-project?service=whatsapp-bots';
const link = (label: string, href: string) => ({ label, href });
const cta = { heading: 'WhatsApp bot ihtiyacınızı birlikte değerlendirelim', text: 'Mağazanızı ve müşterilerinizin WhatsApp’ta en sık sorduğu soruları paylaşın; ilk kapsamı birlikte belirleyelim.', primary: link('WhatsApp Bot Teklifi Al', enquiry), secondary: link('Hizmeti İnceleyin', servicePath) };
const articleCta = (heading: string, text: string, detailLabel: string, detailHref: string): CtaCopy => ({ heading, text, primary: link('WhatsApp Bot Teklifi Al', enquiry), secondary: link(detailLabel, detailHref) });
const articleCtas: Record<string, Partial<Record<'early' | 'middle' | 'closing', CtaCopy>>> = {
  'whatsapp-bot-nedir-nasil-calisir': {
    early: articleCta('WhatsApp bot işletmeniz için uygun mu?', 'Sık gelen mesajları ve bugün nasıl yanıtlandıklarını birlikte inceleyelim.', 'Hizmet genel bakışını inceleyin', servicePath),
    middle: articleCta('Hangi bilgi hangi sistemden gelecek?', 'Ürün, stok ve sipariş sorularının veri kaynaklarını ayırarak ilk kapsamı belirleyelim.', 'Özellikleri inceleyin', `${servicePath}/ozellikler`),
    closing: articleCta('İlk WhatsApp akışınızı birlikte seçelim', 'Kişisel bilgileri çıkarılmış bir örnek konuşma paylaşın.', 'Fiyatlandırmayı inceleyin', `${servicePath}/fiyatlandirma`),
  },
  'e-ticaret-whatsapp-otomasyonu-siparis-takibi': {
    early: articleCta('Sipariş takibi mağazanızda mümkün mü?', 'Sipariş, paket ve kargo kayıtlarınızın nerede tutulduğunu birlikte inceleyelim.', 'Örnek senaryoları inceleyin', `${servicePath}/portfoy`),
    middle: articleCta('Kayıtlar çelişirse bot ne söylemeli?', 'Belirsiz durumlar için müşteriye gösterilecek yanıtı ve ekibe aktarımı birlikte tasarlayalım.', 'Süreç aşamalarını inceleyin', `${servicePath}/surec`),
    closing: articleCta('Mağazanız için sipariş takibini planlayalım', 'Mağaza adresinizi ve sipariş takibinde kullandığınız ekranları paylaşın.', 'WhatsApp bot hizmetini inceleyin', servicePath),
  },
};
const renderMarker = (marker: string) => {
  if (marker === '[[WHATSAPP:window]]') return <WhatsAppWindowExample />;
  if (marker === '[[WHATSAPP:movements]]') return <WhatsAppMovementsExample />;
  return null;
};
const contentFor = (slug: string) => readFileSync(join(process.cwd(), 'content/blog/whatsapp-bots', `${slug}.md`), 'utf8');
const readingMinutes = (text: string) => Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 220));

export const whatsappBotsBlog: ServiceBlogDefinition = {
  config: { serviceName: 'WhatsApp Bot Geliştirme', servicePath, blogLabel: 'WhatsApp Bot Rehberleri', brandLine: 'PakSoft · WhatsApp Bot Geliştirme', allGuidesLabel: 'Tüm WhatsApp bot rehberleri', overviewLabel: 'WhatsApp Bot Hizmetini İnceleyin', jsonLdSection: 'WhatsApp Bot Rehberleri', renderMarker, ctas: { early: cta, middle: cta, closing: { ...cta, heading: 'İlk WhatsApp akışınızı birlikte seçelim' } } },
  defaultCategoryLabel: 'WhatsApp Bot Rehberi',
  articles: manifest.map((entry) => ({ ...entry, readingMinutes: readingMinutes(contentFor(entry.slug)), ctas: articleCtas[entry.slug] })),
};

export function getWhatsappBotsGuides() {
  return manifest.map((entry) => ({ ...entry, title: entry.heading, readingMinutes: readingMinutes(contentFor(entry.slug)) }));
}
export function getWhatsappBotsGuide(slug: string) {
  const entry = manifest.find((item) => item.slug === slug);
  if (!entry) return null;
  return { ...entry, title: entry.heading, metaTitle: entry.title, content: contentFor(entry.slug), publishedAt: entry.datePublished, updatedAt: entry.datePublished, language: 'tr' };
}
