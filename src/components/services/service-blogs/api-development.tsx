import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { CtaCopy } from '@/components/services/ServiceArticle';
import type { ServiceBlogDefinition } from './types';
import manifest from '../../../../content/blog/api-development/manifest.json';

const servicePath = '/tr/hizmetler/api-development';
const enquiry = '/tr/start-project?service=api-development';
const link = (label: string, href: string) => ({ label, href });
const cta = { heading: 'Entegrasyonunuzu birlikte değerlendirelim', text: 'Hangi iki sistemi bağlamak istediğinizi ve bugün elle yaptığınız işlemi paylaşın; ilk kapsamı birlikte belirleyelim.', primary: link('Entegrasyon Teklifi Al', enquiry), secondary: link('Hizmeti İnceleyin', servicePath) };
const articleCta = (heading: string, text: string, detailLabel: string, detailHref: string): CtaCopy => ({ heading, text, primary: link('Entegrasyon Teklifi Al', enquiry), secondary: link(detailLabel, detailHref) });
const articleCtas: Record<string, Partial<Record<'early' | 'middle' | 'closing', CtaCopy>>> = {
  'api-entegrasyonu-nedir': {
    early: articleCta('Siparişleriniz ERP’ye elle mi giriliyor?', 'Mağaza ve ERP yazılımınızın adını ve aksayan adımı paylaşın; hangi bilgilerin aktarılacağını birlikte belirleyelim.', 'Hizmet kapsamını inceleyin', `${servicePath}/ozellikler`),
    middle: articleCta('Aktarım yarıda kalırsa kimin haberi olur?', 'Zaman aşımı ve çift kayıt durumlarını canlıya geçmeden örnek siparişlerle birlikte deneyelim.', 'Test ve geçiş sürecini inceleyin', `${servicePath}/surec`),
    closing: articleCta('İlk aktarımı birlikte seçelim', 'Bugün elle yaptığınız bir siparişi anlatmanız yeterli. Gerçek müşteri kaydı göndermenize gerek yok.', 'API hizmetini inceleyin', servicePath),
  },
  'xml-entegrasyonu-api-stok-guncelleme': {
    early: articleCta('Stokunuz tedarikçiyle farklı görünüyor mu?', 'Tedarikçinizin sunduğu veri biçimini ve güncelleme sıklığını birlikte inceleyelim.', 'Veri aktarım yöntemlerini inceleyin', `${servicePath}/teknoloji`),
    middle: articleCta('Eksik ürün sıfır stok mu demek?', 'Dosyada olmayan bir ürünün mağazada nasıl işleneceğini canlıdan önce birlikte belirleyelim.', 'Test ve geçiş sürecini inceleyin', `${servicePath}/surec`),
    closing: articleCta('Stok bağlantınızı birlikte planlayalım', 'Mağaza altyapınızı ve tedarikçinizin sunduğu veriyi paylaşın.', 'Maliyet kalemlerini inceleyin', `${servicePath}/fiyatlandirma`),
  },
  'webhook-nedir-kargo-bildirimleri': {
    early: articleCta('Müşteriye aynı kargo mesajı iki kez mi gidiyor?', 'Kargo firmanızın bildirim şeklini ve mağazanızın bu bildirimi nasıl işlediğini birlikte inceleyelim.', 'Bağlantı yöntemlerini inceleyin', `${servicePath}/teknoloji`),
    middle: articleCta('Bildirimler yanlış sırada gelirse?', 'Geç gelen ve tekrar eden olayları örnek senaryolarla sınayalım.', 'Kabul testlerini inceleyin', `${servicePath}/surec`),
    closing: articleCta('Kargo bildirimlerinizi birlikte inceleyelim', 'Kargo firmanızı ve müşteriye gönderdiğiniz mesajı paylaşın.', 'Örnek sipariş akışını inceleyin', `${servicePath}/portfoy`),
  },
  'rest-api-nedir-siparis-sorgusu': {
    early: articleCta('Mobil uygulamanız sipariş durumunu gösterecek mi?', 'Hangi bilgilerin hangi kullanıcıya açılacağını birlikte belirleyelim.', 'Örnek mobil akışı inceleyin', `${servicePath}/portfoy`),
    middle: articleCta('401, 403 ve 404 aynı hata değil', 'Yetki ve kayıt hatalarının ekranda nasıl gösterileceğini birlikte planlayalım.', 'Hizmet kapsamını inceleyin', `${servicePath}/ozellikler`),
    closing: articleCta('API’nizi kimin kullanacağını birlikte belirleyelim', 'Bayi, mobil uygulama veya iç ekip ihtiyacınızı kısaca anlatın.', 'API hizmetini inceleyin', servicePath),
  },
};
const contentFor = (slug: string) => readFileSync(join(process.cwd(), 'content/blog/api-development', `${slug}.md`), 'utf8');
const readingMinutes = (text: string) => Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 220));

export const apiDevelopmentBlog: ServiceBlogDefinition = {
  config: { serviceName: 'API Entegrasyonu', servicePath, blogLabel: 'API Entegrasyonu Rehberleri', brandLine: 'PakSoft · API Entegrasyonu', allGuidesLabel: 'Tüm API entegrasyonu rehberleri', overviewLabel: 'API Entegrasyonu Hizmetini İnceleyin', jsonLdSection: 'API Entegrasyonu Rehberleri', renderMarker: () => null, ctas: { early: cta, middle: cta, closing: { ...cta, heading: 'İlk entegrasyonunuzu birlikte seçelim' } } },
  defaultCategoryLabel: 'API Entegrasyonu Rehberi',
  articles: manifest.map((entry) => ({ ...entry, readingMinutes: readingMinutes(contentFor(entry.slug)), ctas: articleCtas[entry.slug] })),
};

export function getApiDevelopmentGuides() {
  return manifest.map((entry) => ({ ...entry, title: entry.heading, readingMinutes: readingMinutes(contentFor(entry.slug)) }));
}
export function getApiDevelopmentGuide(slug: string) {
  const entry = manifest.find((item) => item.slug === slug);
  if (!entry) return null;
  return { ...entry, title: entry.heading, metaTitle: entry.title, content: contentFor(entry.slug), publishedAt: entry.datePublished, updatedAt: entry.datePublished, language: 'tr' };
}
