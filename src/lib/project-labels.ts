// Translations for the free-text labels stored on project rows in English only:
// the industry line ("Retail — Heating & Climate") and the plain-fact results ("Shipping: Free").
// Unknown text is returned unchanged. English is the stored text; tr, de, ar, ur are listed here.
// Arabic and Urdu need a native read before release.
type Loc = 'tr' | 'de' | 'ar' | 'ur';
type Row = Record<Loc, string>;
const r = (tr: string, de: string, ar: string, ur: string): Row => ({ tr, de, ar, ur });

const INDUSTRY: Record<string, Row> = {
  'Automotive': r('Otomotiv', 'Automobil', 'السيارات', 'آٹوموٹو'),
  'Transportation & Tourism': r('Ulaşım ve Turizm', 'Transport & Tourismus', 'النقل والسياحة', 'ٹرانسپورٹ اور سیاحت'),
  'Real Estate': r('Gayrimenkul', 'Immobilien', 'العقارات', 'رئیل اسٹیٹ'),
  'Furniture & Home': r('Mobilya ve Ev', 'Möbel & Wohnen', 'الأثاث والمنزل', 'فرنیچر اور گھر'),
  'Home Improvement': r('Ev Yenileme', 'Heimwerken & Renovierung', 'تحسين المنزل', 'گھر کی بہتری'),
  'Automotive Services': r('Otomotiv Hizmetleri', 'Kfz-Dienstleistungen', 'خدمات السيارات', 'آٹوموٹو خدمات'),
  'Media & Publishing': r('Medya ve Yayıncılık', 'Medien & Verlagswesen', 'الإعلام والنشر', 'میڈیا اور اشاعت'),
  'B2B Trading & Manufacturing': r('B2B Ticaret ve Üretim', 'B2B-Handel & Fertigung', 'تجارة B2B والتصنيع', 'B2B تجارت اور مینوفیکچرنگ'),
  'Engineering & Construction': r('Mühendislik ve İnşaat', 'Ingenieurwesen & Bau', 'الهندسة والإنشاءات', 'انجینئرنگ اور تعمیرات'),
  'Hospitality & Restaurant': r('Konaklama ve Restoran', 'Gastgewerbe & Restaurant', 'الضيافة والمطاعم', 'مہمان نوازی اور ریستوران'),
  'Personal Development & Coaching': r('Kişisel Gelişim ve Koçluk', 'Persönliche Entwicklung & Coaching', 'التطوير الذاتي والتدريب', 'ذاتی ترقی اور کوچنگ'),
  'HR Tech & Automation': r('İK Teknolojisi ve Otomasyon', 'HR-Tech & Automatisierung', 'تقنية الموارد البشرية والأتمتة', 'HR ٹیک اور آٹومیشن'),
  'Industrial Machinery / Automation': r('Endüstriyel Makine / Otomasyon', 'Industriemaschinen / Automatisierung', 'الآلات الصناعية / الأتمتة', 'صنعتی مشینری / آٹومیشن'),
  'Digital Marketing / Software Development': r('Dijital Pazarlama / Yazılım Geliştirme', 'Digitales Marketing / Softwareentwicklung', 'التسويق الرقمي / تطوير البرمجيات', 'ڈیجیٹل مارکیٹنگ / سافٹ ویئر ڈیولپمنٹ'),
  'Retail & Consumer Goods': r('Perakende ve Tüketim Ürünleri', 'Einzelhandel & Konsumgüter', 'التجزئة والسلع الاستهلاكية', 'ریٹیل اور صارفی اشیاء'),
  'Logistics & Transportation': r('Lojistik ve Taşımacılık', 'Logistik & Transport', 'الخدمات اللوجستية والنقل', 'لاجسٹکس اور ٹرانسپورٹ'),
  'Automotive — Salvage Vehicle Buying': r('Otomotiv — Hasarlı Araç Alımı', 'Automobil — Ankauf von Unfallfahrzeugen', 'السيارات — شراء المركبات المتضررة', 'آٹوموٹو — حادثہ زدہ گاڑیوں کی خریداری'),
  'Healthcare — Mental Health Directory': r('Sağlık — Ruh Sağlığı Rehberi', 'Gesundheit — Verzeichnis für psychische Gesundheit', 'الصحة — دليل الصحة النفسية', 'صحت — ذہنی صحت کی ڈائریکٹری'),
  'Modular Containers & Construction': r('Modüler Konteyner ve İnşaat', 'Modulcontainer & Bau', 'الحاويات المعيارية والإنشاءات', 'ماڈیولر کنٹینرز اور تعمیرات'),
  'Logistics — Customer Order Tracking': r('Lojistik — Müşteri Sipariş Takibi', 'Logistik — Kundenauftragsverfolgung', 'اللوجستيات — تتبع طلبات العملاء', 'لاجسٹکس — کسٹمر آرڈر ٹریکنگ'),
  'Retail — Heating & Climate': r('Perakende — Isıtma ve İklimlendirme', 'Einzelhandel — Heizung & Klima', 'التجزئة — التدفئة والتكييف', 'ریٹیل — حرارت اور موسمیاتی نظام'),
  'Restaurant Technology (SaaS)': r('Restoran Teknolojisi (SaaS)', 'Restauranttechnologie (SaaS)', 'تقنية المطاعم (SaaS)', 'ریستوران ٹیکنالوجی (SaaS)'),
  'EdTech — AI Reading Assistant': r('EdTech — Yapay Zeka Okuma Asistanı', 'EdTech — KI-Leseassistent', 'تقنية التعليم — مساعد قراءة بالذكاء الاصطناعي', 'ایڈ ٹیک — AI ریڈنگ اسسٹنٹ'),
  'Visa Consultancy & Travel Services': r('Vize Danışmanlığı ve Seyahat Hizmetleri', 'Visaberatung & Reisedienstleistungen', 'استشارات التأشيرات وخدمات السفر', 'ویزا کنسلٹنسی اور سفری خدمات'),
  'Architecture & Construction': r('Mimarlık ve İnşaat', 'Architektur & Bau', 'العمارة والإنشاءات', 'فن تعمیر اور تعمیرات'),
  'Technology': r('Teknoloji', 'Technologie', 'التقنية', 'ٹیکنالوجی'),
  'Local Business & Tourism': r('Yerel İşletme ve Turizm', 'Lokales Gewerbe & Tourismus', 'الأعمال المحلية والسياحة', 'مقامی کاروبار اور سیاحت'),
  'Education & E-Learning': r('Eğitim ve E-Öğrenme', 'Bildung & E-Learning', 'التعليم والتعلم الإلكتروني', 'تعلیم اور ای لرننگ'),
  'Food Retail — Dates & Dried Fruit': r('Gıda Perakende — Hurma ve Kuru Meyve', 'Lebensmittelhandel — Datteln & Trockenfrüchte', 'تجزئة الأغذية — التمور والفواكه المجففة', 'فوڈ ریٹیل — کھجور اور خشک میوہ جات'),
  'Luxury Fashion / Traditional Arabic Apparel': r('Lüks Moda / Geleneksel Arap Giyim', 'Luxusmode / Traditionelle arabische Kleidung', 'الأزياء الفاخرة / الملابس العربية التقليدية', 'لگژری فیشن / روایتی عربی ملبوسات'),
  'Manufacturing — Mold technology': r('Üretim — Kalıp teknolojisi', 'Fertigung — Formenbau', 'التصنيع — تقنية القوالب', 'مینوفیکچرنگ — سانچہ ٹیکنالوجی'),
  'Retail — Nuts, coffee and sweets (Konya)': r('Perakende — Kuruyemiş, kahve ve tatlı (Konya)', 'Einzelhandel — Nüsse, Kaffee und Süßwaren (Konya)', 'التجزئة — المكسرات والقهوة والحلويات (قونية)', 'ریٹیل — میوہ جات، کافی اور مٹھائیاں (قونیہ)'),
  'Software — OpenCart themes and modules': r('Yazılım — OpenCart temaları ve modülleri', 'Software — OpenCart-Themes und -Module', 'البرمجيات — قوالب ووحدات OpenCart', 'سافٹ ویئر — OpenCart تھیمز اور ماڈیولز'),
  'Automotive — Damaged vehicle marketplace': r('Otomotiv — Hasarlı araç pazaryeri', 'Automobil — Marktplatz für Unfallfahrzeuge', 'السيارات — سوق المركبات المتضررة', 'آٹوموٹو — حادثہ زدہ گاڑیوں کا بازار'),
};

const METRIC: Record<string, Row> = {
  'Applications Tracked': r('Takip Edilen Başvurular', 'Verfolgte Bewerbungen', 'الطلبات المتتبَّعة', 'ٹریک کی گئی درخواستیں'),
  'Status': r('Durum', 'Status', 'الحالة', 'حیثیت'),
  'Coverage': r('Kapsam', 'Abdeckung', 'التغطية', 'کوریج'),
  'Towing': r('Çekici', 'Abschleppen', 'السحب', 'ٹوئنگ'),
  'Offer': r('Teklif', 'Angebot', 'العرض', 'پیشکش'),
  'Valuation': r('Değerleme', 'Bewertung', 'التقييم', 'قدر کا تعین'),
  'Profiles': r('Profiller', 'Profile', 'الملفات الشخصية', 'پروفائلز'),
  'Search': r('Arama', 'Suche', 'البحث', 'تلاش'),
  'Sessions': r('Seanslar', 'Sitzungen', 'الجلسات', 'سیشنز'),
  'Market': r('Pazar', 'Markt', 'السوق', 'مارکیٹ'),
  'Configurator': r('Konfigüratör', 'Konfigurator', 'المهيّئ', 'کنفیگریٹر'),
  'Languages': r('Diller', 'Sprachen', 'اللغات', 'زبانیں'),
  'Protection': r('Koruma', 'Schutz', 'الحماية', 'تحفظ'),
  'Type': r('Tür', 'Typ', 'النوع', 'قسم'),
  'Platform': r('Platform', 'Plattform', 'المنصة', 'پلیٹ فارم'),
  'Model': r('Model', 'Modell', 'النموذج', 'ماڈل'),
  'Stage': r('Aşama', 'Phase', 'المرحلة', 'مرحلہ'),
  'Voices': r('Sesler', 'Stimmen', 'الأصوات', 'آوازیں'),
  'Output': r('Çıktı', 'Ausgabe', 'المخرجات', 'آؤٹ پٹ'),
  'Formats': r('Formatlar', 'Formate', 'الصيغ', 'فارمیٹس'),
  'Intake': r('Ön kayıt', 'Aufnahme', 'الاستقبال', 'داخلہ'),
  'First review': r('İlk inceleme', 'Erste Prüfung', 'المراجعة الأولى', 'پہلا جائزہ'),
  'SEO': r('SEO', 'SEO', 'SEO', 'SEO'),
  'Booking System': r('Rezervasyon Sistemi', 'Buchungssystem', 'نظام الحجز', 'بکنگ سسٹم'),
  'Shipping': r('Kargo', 'Versand', 'الشحن', 'شپنگ'),
  'Currency': r('Para birimi', 'Währung', 'العملة', 'کرنسی'),
};

const VALUE: Record<string, Row> = {
  'Unlimited': r('Sınırsız', 'Unbegrenzt', 'غير محدود', 'لامحدود'),
  'Live': r('Yayında', 'Live', 'منشور', 'لائیو'),
  'Free': r('Ücretsiz', 'Kostenlos', 'مجاني', 'مفت'),
  'Instant cash': r('Anında nakit', 'Sofort Bargeld', 'نقد فوري', 'فوری نقد'),
  'On-site': r('Yerinde', 'Vor Ort', 'في الموقع', 'موقع پر'),
  'Verified': r('Doğrulanmış', 'Verifiziert', 'موثَّق', 'تصدیق شدہ'),
  'By need': r('İhtiyaca göre', 'Nach Bedarf', 'حسب الحاجة', 'ضرورت کے مطابق'),
  'Online/In-person': r('Çevrim içi / Yüz yüze', 'Online / Vor Ort', 'عبر الإنترنت / حضوري', 'آن لائن / بالمشافہ'),
  'Germany': r('Almanya', 'Deutschland', 'ألمانيا', 'جرمنی'),
  'Yes': r('Evet', 'Ja', 'نعم', 'ہاں'),
  'Bot-guarded': r('Bot korumalı', 'Bot-geschützt', 'محمي من الروبوتات', 'بوٹ سے محفوظ'),
  'Self-service': r('Self-servis', 'Self-Service', 'خدمة ذاتية', 'سیلف سروس'),
  'Managed': r('Yönetilen', 'Verwaltet', 'مُدار', 'منظم شدہ'),
  'Beta': r('Beta', 'Beta', 'تجريبي', 'بیٹا'),
  'Multilingual TTS': r('Çok dilli TTS', 'Mehrsprachiges TTS', 'تحويل نص إلى كلام متعدد اللغات', 'کثیر لسانی TTS'),
  'Cited notes': r('Kaynaklı notlar', 'Notizen mit Quellenangabe', 'ملاحظات مع المصادر', 'حوالہ جات کے ساتھ نوٹس'),
  'Pre-application form': r('Ön başvuru formu', 'Vorab-Antragsformular', 'نموذج طلب مسبق', 'ابتدائی درخواست فارم'),
  'Optimised': r('Optimize edilmiş', 'Optimiert', 'مُحسَّن', 'بہتر بنایا گیا'),
};

const norm = (s: string) => s.trim();
function pick(map: Record<string, Row>, locale: string, text: string): string {
  if (locale === 'en') return text;
  const hit = map[norm(text)];
  return hit ? hit[locale as Loc] ?? text : text;
}
export const translateIndustry = (locale: string, text: string) => pick(INDUSTRY, locale, text);
export function translateResult(locale: string, result: { metric: string; value: string }) {
  return { metric: pick(METRIC, locale, result.metric), value: pick(VALUE, locale, result.value) };
}
