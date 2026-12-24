import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { CtaCopy } from '@/components/services/ServiceArticle';
import type { ServiceBlogDefinition } from './types';
import manifest from '../../../../content/blog/workflow-automation/manifest.json';

const servicePath = '/tr/hizmetler/workflow-automation';
const enquiry = '/tr/start-project?service=workflow-automation';
const link = (label: string, href: string) => ({ label, href });
const cta = { heading: 'İş akışı otomasyonunu birlikte değerlendirelim', text: 'En çok tekrarladığınız işi, kullandığınız uygulamaları ve beklediğiniz adımı paylaşın; ilk kapsamı birlikte belirleyelim.', primary: link('İş Akışımı Değerlendirin', enquiry), secondary: link('Hizmeti İnceleyin', servicePath) };
const articleCta = (heading: string, text: string, detailLabel: string, detailHref: string): CtaCopy => ({ heading, text, primary: link('İş Akışımı Değerlendirin', enquiry), secondary: link(detailLabel, detailHref) });
const articleCtas: Record<string, Partial<Record<'early' | 'middle' | 'closing', CtaCopy>>> = {
  'n8n-kurulumu-siparis-otomasyonu': {
    early: articleCta('n8n sizin işiniz için uygun mu?', 'Kullandığınız mağaza ve kargo sistemlerinin hangi verileri paylaştığını birlikte inceleyelim.', 'Araçları ve bağlantıları inceleyin', `${servicePath}/teknoloji`),
    middle: articleCta('Deneme ortamını canlı mağazaya taşımadan önce', 'Erişimleri, test siparişlerini ve hata bildirimlerini birlikte planlayalım.', 'Uygulama sürecini inceleyin', `${servicePath}/surec`),
    closing: articleCta('İlk otomasyonunuzu birlikte seçelim', 'Bugün elle kontrol ettiğiniz bir sipariş listesini anlatmanız yeterli.', 'Hizmet kapsamını inceleyin', `${servicePath}/ozellikler`),
  },
  'e-ticaret-siparis-kargo-otomasyonu': {
    early: articleCta('Siparişleriniz birden fazla paketle gidiyor mu?', 'Depo ve kargo kayıtlarınızın nerede tutulduğunu birlikte inceleyelim.', 'Örnek iş akışlarını inceleyin', `${servicePath}/portfoy`),
    middle: articleCta('Hangi kayıtlar ekibin önüne gelmeli?', 'Karar gerektiren durumları ve sorumlu kişileri birlikte belirleyelim.', 'Karar kurallarını inceleyin', `${servicePath}/ozellikler#karar-kurallari`),
    closing: articleCta('İlk sipariş akışınızı birlikte planlayalım', 'Mağazanızı, kargo firmanızı ve elle yaptığınız adımı paylaşın.', 'İş akışı otomasyonu hizmetini inceleyin', servicePath),
  },
  'n8n-make-zapier-karsilastirmasi': {
    early: articleCta('Aracı seçmeden önce işi tanımlayalım', 'Aylık sipariş ve paket sayınızı, kullandığınız uygulamaları paylaşın.', 'Araçları inceleyin', `${servicePath}/teknoloji`),
    middle: articleCta('Kurulum ve bakım giderlerini ayırın', 'Platform aboneliği, kurulum ve bakım kalemlerini teklifte ayrı ayrı görelim.', 'Fiyatlandırmayı inceleyin', `${servicePath}/fiyatlandirma`),
    closing: articleCta('Kısa listenizi birlikte oluşturalım', 'Mağazanızın adını, kargo firmanızı ve aylık paket sayınızı paylaşın.', 'Uygulama sürecini inceleyin', `${servicePath}/surec`),
  },
  'satis-ve-crm-otomasyonu': {
    early: articleCta('Teklif talepleriniz tek kayıtta toplanıyor mu?', 'Web formu, WhatsApp ve CRM kayıtlarınızın nasıl eşleştiğini birlikte inceleyelim.', 'Hizmet kapsamını inceleyin', `${servicePath}/ozellikler`),
    middle: articleCta('Entegrasyonu canlıya almadan önce test edin', 'Aynı müşteri, çift kayıt ve değişen teklif senaryolarını birlikte deneyelim.', 'Kabul testi örneğini inceleyin', `${servicePath}/surec#onay-testi`),
    closing: articleCta('Son on teklifinizi birlikte inceleyelim', 'İlk otomasyonun hangi adımı kapsayacağını birlikte belirleyelim.', 'İş akışı otomasyonu hizmetini inceleyin', servicePath),
  },
};
const contentFor = (slug: string) => readFileSync(join(process.cwd(), 'content/blog/workflow-automation', `${slug}.md`), 'utf8');
const readingMinutes = (text: string) => Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 220));

export const workflowAutomationBlog: ServiceBlogDefinition = {
  config: { serviceName: 'İş Akışı Otomasyonu', servicePath, blogLabel: 'İş Akışı Otomasyonu Rehberleri', brandLine: 'PakSoft · İş Akışı Otomasyonu', allGuidesLabel: 'Tüm iş akışı otomasyonu rehberleri', overviewLabel: 'İş Akışı Otomasyonu Hizmetini İnceleyin', jsonLdSection: 'İş Akışı Otomasyonu Rehberleri', renderMarker: () => null, ctas: { early: cta, middle: cta, closing: { ...cta, heading: 'İlk iş akışınızı birlikte seçelim' } } },
  defaultCategoryLabel: 'İş Akışı Otomasyonu Rehberi',
  articles: manifest.map((entry) => ({ ...entry, readingMinutes: readingMinutes(contentFor(entry.slug)), ctas: articleCtas[entry.slug] })),
};

export function getWorkflowAutomationGuides() {
  return manifest.map((entry) => ({ ...entry, title: entry.heading, readingMinutes: readingMinutes(contentFor(entry.slug)) }));
}
export function getWorkflowAutomationGuide(slug: string) {
  const entry = manifest.find((item) => item.slug === slug);
  if (!entry) return null;
  return { ...entry, title: entry.heading, metaTitle: entry.title, content: contentFor(entry.slug), publishedAt: entry.datePublished, updatedAt: entry.datePublished, language: 'tr' };
}
