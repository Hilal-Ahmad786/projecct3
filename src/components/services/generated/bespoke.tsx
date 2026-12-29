import type { ReactNode } from 'react';
import SeoArtwork from '@/components/seo/visuals/SeoArtwork';
import type { SeoVisualName } from '@/components/seo/visuals/generated';
import type { SectionVisual } from '@/components/e-commerce/ServiceMarkdownPage';
import { HeroStage } from '@/components/services/hero-visuals/scenes-subpages';
import * as CB from '@/components/services/chatbot-demos/ChatbotDemos';
import * as WA from '@/components/services/whatsapp-demos/WhatsAppDemos';
import { ServiceReel } from '@/components/reels/ReelsSections';
import { getReelsForService } from '@/lib/reels';
import * as WF from '@/components/services/workflow-demos/WorkflowDemos';
import * as API from '@/components/services/api-demos/ApiDemos';
import * as ASc from '@/components/services/api-demos/ApiScenes';
import { apiHero } from '@/components/services/api-demos/ApiHeroArt';
import * as WSc from '@/components/services/workflow-demos/WfScenes';
import { wfHero } from '@/components/services/workflow-demos/WfHeroArt';
import * as WS from '@/components/services/whatsapp-demos/WaScenes';
import { waHero } from '@/components/services/whatsapp-demos/WaHeroArt';
import { EcommerceMetaAdsScene, WhatsAppBotScene } from '@/components/services/hero-visuals/scenes-3d';
import type { SeoServiceConfig } from '../seo-pages/SeoServiceEngine';

// Per-service overrides for generated services: an individual overview hero, sub-page hero illustrations and
// body-section art. A generated service without an entry here falls back to the shared label-driven scenes.
// Every illustration is representative: short Turkish labels, no numbers, no brand logos.
type Bespoke = { demos?: Record<string, ReactNode>; overviewArt?: ReactNode; heroArt?: Partial<SeoServiceConfig['heroArt']>; visuals?: SeoServiceConfig['visuals'] };

const art = (name: SeoVisualName, label: string, slotLabels: Record<string, string>, className = 'mx-auto w-full max-w-xl') =>
  <SeoArtwork name={name} loop label={label} slotLabels={slotLabels} className={className} />;
const aside = (node: ReactNode): SectionVisual => ({ place: 'aside', node });
const stage = (label: string, node: ReactNode, steps: string[], badge?: string) => <HeroStage label={label} steps={steps} badge={badge}>{node}</HeroStage>;

const E = {
  sets: () => art('category-filters', 'Katalogdaki ürünler ayrı setlere bölünür: stoktaki çok satanlar ve yeni gelenler reklamda, tükenen ve görseli eksik ürünler set dışında', { 'slot-category': 'Ürün kataloğu', 'slot-urls': 'Reklam setleri', 'slot-url-1': 'Çok satanlar · stokta', 'slot-url-2': 'Tükenen ürünler', 'slot-url-3': 'Yeni gelenler · stokta', 'slot-url-4': 'Görseli eksik', 'slot-legend-ok': 'Sette', 'slot-legend-skip': 'Set dışı' }),
  dedupe: () => art('gads-tag-flow', 'Satın alma ölçümü: tarayıcıdaki Meta Pixel olayı ve Conversions API sunucu olayı aynı olay kimliğiyle gelir, siparişi iki kez saymaz', { 'slot-step-1': 'Tarayıcı olayı', 'slot-sub-1': 'Meta Pixel', 'slot-step-2': 'Sunucu olayı', 'slot-sub-2': 'Conversions API', 'slot-step-3': 'Aynı olay kimliği', 'slot-sub-3': 'Tek kayıt', 'slot-note': 'Her satın alma raporda bir kez sayılır.' }),
  rail: () => art('process-rail', 'E-ticaret reklam süreci: mağaza ve hedef, ürün ve stok seçimi, katalog ve ölçüm kontrolü, yayın ve değerlendirme', { 'slot-step-1': 'Mağaza', 'slot-sub-1': 'Hedef ve katalog', 'slot-step-2': 'Ürün', 'slot-sub-2': 'Stok ve teklif', 'slot-step-3': 'Ölçüm', 'slot-sub-3': 'Katalog ve olay', 'slot-step-4': 'Yayın', 'slot-sub-4': 'İlk kontrol' }),
  scenarios: () => art('ecom-scenarios', 'Temsili senaryolar: çok varyantlı katalog, ürün faydasını anlatan video ve satın alma kaydı tutarsızlığı', { 'slot-title-1': 'Çok varyantlı katalog', 'slot-check-1': 'Varyant kimliği', 'slot-tag-1': 'Katalog', 'slot-title-2': 'Fayda videosu', 'slot-check-2': 'Ürün sayfası', 'slot-tag-2': 'Kreatif', 'slot-title-3': 'Kayıt tutarsız', 'slot-check-3': 'Olay kontrolü', 'slot-tag-3': 'Ölçüm' }),
  budget: () => art('gads-budget-split', 'Maliyet kalemleri: reklam bütçesi Meta’ya ödenir; yönetim, içerik ve teknik çalışma PakSoft teklifinde ayrı kalemlerdir', { 'slot-budget': 'Reklam bütçesi', 'slot-budget-sub': 'Meta’ya ödenir', 'slot-fee': 'Yönetim bedeli', 'slot-setup': 'İçerik ve katalog işi', 'slot-google': 'Reklam hesabınız', 'slot-google-sub': 'Ödeme doğrudan Meta’ya', 'slot-paksoft': 'PakSoft teklifi', 'slot-paksoft-sub': 'Kalemler ayrı yazılır' }),
  funnel: () => art('ecom-sales-funnel', 'Reklamdan siparişe: reklamı gören, ürün sayfasını açan, sepete ekleyen ve sipariş veren kişiye aynı ürün mesajı korunur', { 'slot-step-1': 'Reklamı gören', 'slot-step-2': 'Ürün sayfası', 'slot-step-3': 'Sepete ekleyen', 'slot-step-4': 'Sipariş', 'slot-once': 'Aynı ürün mesajı' }),
  platforms: () => art('ecom-platforms', 'Altyapıya göre hazırlık: Shopify, ikas, WooCommerce ve özel yazılımda katalog ve ölçüm bağlantısı ayrı kontrol edilir', { 'slot-plat-1': 'Shopify', 'slot-focus-1': 'Mevcut uygulama', 'slot-plat-2': 'ikas', 'slot-focus-2': 'Katalog bağlantısı', 'slot-plat-3': 'WooCommerce', 'slot-focus-3': 'Eklenti kontrolü', 'slot-plat-4': 'Özel yazılım', 'slot-focus-4': 'Özel kapsam' }),
  scope: () => art('deliverables', 'Hizmet kapsamı: ürün ve stok seçimi, içerik planı, katalog kontrolü ve satın alma ölçümü', { 'slot-doc-1': 'Ürün ve stok seçimi', 'slot-doc-2': 'İçerik planı', 'slot-doc-3': 'Katalog kontrolü', 'slot-doc-4': 'Satın alma ölçümü' }),
  stock: () => art('ecom-stock-rules', 'Ürün gruplarına göre kurallar: stoktaki ürün reklamda, az stoklu ürün izlenir, tükenen ürün durdurulur', { 'slot-head-state': 'Stok durumu', 'slot-head-rule': 'Reklam kuralı', 'slot-state-1': 'Stokta', 'slot-rule-1': 'Reklamda', 'slot-state-2': 'Az stok', 'slot-rule-2': 'İzlenir', 'slot-state-3': 'Tükendi', 'slot-rule-3': 'Durdurulur' }),
  page: () => art('page-annotate', 'Ürün sayfasında kontrol edilenler: net fiyat, varyant bilgisi, teslimat bilgisi ve güven öğeleri', { 'slot-tag-1': 'Net fiyat', 'slot-tag-2': 'Varyant seçimi', 'slot-tag-3': 'Teslimat bilgisi', 'slot-tag-4': 'Güven öğeleri' }),
  tools: () => art('tools', 'Mevcut kurulumun envanteri: Meta Pixel, katalog, Conversions API ve mağaza paneli birlikte kontrol edilir', { 'slot-tool-1': 'Meta Pixel', 'slot-tool-2': 'Katalog', 'slot-tool-3': 'Conversions API', 'slot-tool-4': 'Mağaza paneli', 'slot-center': 'Kurulum envanteri' }),
  status: () => art('tech-status', 'Satın alma testi: tarayıcı olayı, sunucu olayı ve olay kimliği kontrol edilir; sonuç tek satın alma olarak sayılır', { 'slot-url': 'Test siparişi', 'slot-check-1': 'Tarayıcı olayı', 'slot-value-1': 'Gönderildi', 'slot-check-2': 'Sunucu olayı', 'slot-value-2': 'Gönderildi', 'slot-check-3': 'Olay kimliği', 'slot-value-3': 'Aynı', 'slot-verdict': 'Tek satın alma sayıldı' }),
  launch: () => art('contract-scope', 'Yayın öncesi kontrol: katalog durumu, ürün bağlantıları, ölçüm testi ve içerik onayı', { 'slot-doc': 'Yayın kontrol kaydı', 'slot-clause-1': 'Katalog durumu', 'slot-clause-2': 'Ürün bağlantıları', 'slot-clause-3': 'Mobil görünüm', 'slot-clause-4': 'Ölçüm testi', 'slot-clause-5': 'Onay eksikse yayın bekler' }),
  quote: () => art('quote-groups', 'Hizmet bedelini etkileyenler: ürün grupları, içerik üretimi, katalog ve ölçüm işi, rapor ve toplantı; reklam bütçesi ayrı', { 'slot-group-1': 'Ürün grupları', 'slot-group-2': 'İçerik üretimi', 'slot-group-3': 'Katalog ve ölçüm', 'slot-group-4': 'Rapor ve toplantı', 'slot-quote': 'Yönetim bedeli', 'slot-extra': 'Reklam bütçesi ayrı' }),
  plan: () => art('monthly-plan', 'Temsili bütçe planı: küçük testler, sonucu iyi olan ürün grubuna kademeli bütçe aktarımı ve dönem sonu değerlendirmesi', { 'slot-month': 'Bütçe planı', 'slot-week-1': 'Başlangıç', 'slot-week-2': 'Test', 'slot-week-3': 'Aktarım', 'slot-week-4': 'Dönem sonu', 'slot-task-1': 'Ölçüm kontrolü', 'slot-task-sub-1': 'Olaylar doğru mu?', 'slot-task-2': 'Ürün grubu testi', 'slot-task-sub-2': 'Tek değişken', 'slot-task-3': 'Bütçe aktarımı', 'slot-task-sub-3': 'Gerekçesiyle', 'slot-task-4': 'Değerlendirme', 'slot-task-sub-4': 'Sipariş kaydıyla' }),
};

const after = (node: ReactNode): SectionVisual => ({ place: 'after', node });
const below = (node: ReactNode): SectionVisual => ({ place: 'below', node });

const bespoke: Record<string, Bespoke> = {
  'chatbot-development': {
    visuals: {
      overview: [ ['Chatbot işletmenizde hangi işleri', after(<CB.SourceChooserDemo />)], ['Yapay zekâ ile müşteri hizmetlerinde', after(<CB.MissingInfoDemo />)] ],
      features: [ ['E-ticaret chatbot entegrasyonunda', after(<CB.AuthorityCardsDemo />)], ['Canlı desteğe aktarım', after(<CB.SupportStateDemo />)] ],
      technologies: [ ['Web sitesi ile veri kaynakları', after(<CB.DataPathsDemo />)], ['Test ortamında hangi', after(<CB.TestReviewDemo />)] ],
      process: [ ['Chatbot projesi beş aşamada', below(<CB.ProcessStagesDemo />)], ['Hangi durumlarda yayını bekletiriz', after(<CB.ReleaseDecisionDemo />)] ],
      portfolio: [ ['Senaryo 1', after(<CB.ScenarioChatDemo scenario="urun" />)], ['Senaryo 2', after(<CB.ScenarioChatDemo scenario="siparis" />)], ['Senaryo 3', after(<CB.ScenarioChatDemo scenario="parca" />)] ],
      pricing: [ ['Chatbot maliyeti hangi kalemlerden', after(<CB.CostItemsDemo />)], ['Aynı mağaza için neden', after(<CB.ScopeCompareDemo />)] ],
    },
  },
  'workflow-automation': {
    overviewArt: <WF.WfOrderReceipt />,
    demos: { 'wf-retry': <WF.WfRetryDemo /> },
    heroArt: {
      features: () => stage('İş akışı otomasyonu özellikleri: kurallar ve istisnalar', wfHero.features(), ['Kural', 'Onay', 'İstisna', 'Ekip'], 'Temsili'),
      technologies: () => stage('İş akışı araçları: webhook ve API ile kayıt güncelleme', wfHero.technologies(), ['Olay', 'Webhook', 'API', 'Kayıt'], 'Temsili'),
      process: () => stage('İş akışı otomasyonu süreci: beş adım', wfHero.process(), ['Analiz', 'Sınır', 'Deneme', 'Devir']),
      portfolio: () => stage('İş akışı örneği: etiketi var, taşıyıcı kaydı yok', wfHero.portfolio(), ['Durum', 'Kontrol', 'Kayıt', 'Bildirim'], 'Temsili senaryo'),
      pricing: () => stage('İş akışı otomasyonu giderleri: kime ödenir', wfHero.pricing(), ['Kapsam', 'Gider', 'Teklif', 'Onay'], 'Kalemler ayrı'),
      faq: () => stage('İş akışı otomasyonu hakkında sık sorulan sorular', wfHero.faq(), ['Soru', 'Yanıt', 'Kapsam', 'Teklif']),
    },
    visuals: {
      overview: [
        ['Ödeme alındıktan sonra', after(<WSc.OrderFlowScene />)],
        ['Ekibiniz hangi adımlarda', after(<WSc.TeamStepsScene />)],
        ['n8n hangi durumlarda', after(<WSc.TransformScene />)],
        ['İlk iş akışını nasıl', after(<WSc.TestPairScene />)],
        ['Otomasyon maliyetini', after(<WSc.CostLayersScene />)],
      ],
      features: [
        ['Hangi işlemleri otomat', after(<WSc.CapabilityScene />)],
        ['Hangi durumda ekip', { place: 'before', node: <WF.WfRecordMatch /> }],
        ['Bir işlem yarıda', after(<WSc.RetryScene />)],
      ],
      technologies: [
        ['n8n ile bir iade', after(<WF.WfPartialReturn />)],
        ['Hangi araç işletmenize', after(<WSc.ToolMatchScene />)],
        ['API ve webhook', after(<WSc.WebhookApiScene />)],
        ['Otomasyonun doğru çalıştığını', after(<WSc.ReconcileScene />)],
      ],
      process: [
        ['İlk görüşmeden teslimata', after(<WSc.ProcessRailScene />)],
        ['Örnek kabul testi', { place: 'before', node: <WF.WfVersionApproval /> }],
        ['Teslimde ekibinizin', after(<WSc.DeliverablesScene />)],
      ],
      portfolio: [
        ['Üç örnek iş akışı', after(<><WSc.CancelScene /><WF.WfCarrierCheck /><WSc.FirstReplyScene /></>)],
      ],
      pricing: [
        ['Hangi gideri kime', after(<WSc.CostPayersScene />)],
        ['Aynı mağazada kurulum', after(<WF.WfScopeChoice />)],
        ['Hangi çalışma modeli', after(<WSc.WorkModelsScene />)],
      ],
      faq: [
        ['Mağaza, CRM ve kargo', after(<WSc.HubScene />)],
        ['Erişim ve hata', after(<WSc.DuplicateScene />)],
      ],
    },
  },
  'api-development': {
    overviewArt: <API.ApiOrderToErp />,
    demos: { 'api-faq-access': <API.ApiFaqAccess />, 'api-faq-duplicate': <API.ApiFaqDuplicate />, 'api-faq-cutover': <API.ApiFaqCutover /> },
    heroArt: {
      features: () => stage('API entegrasyonu özellikleri: sipariş, stok, CRM ve kargo aktarımı', apiHero.features(), ['Sipariş', 'Stok', 'CRM', 'Kargo'], 'Temsili'),
      technologies: () => stage('API entegrasyonu teknolojileri: erişim, yöntem ve izleme', apiHero.technologies(), ['Erişim', 'Yöntem', 'Olay', 'İzleme'], 'Temsili'),
      process: () => stage('API entegrasyonu süreci: beş adım', apiHero.process(), ['Erişim', 'Eşleme', 'Test', 'Devir']),
      portfolio: () => stage('API entegrasyonu örneği: bir sipariş, iki paket', apiHero.portfolio(), ['Sipariş', 'Paket', 'Takip', 'Müşteri'], 'Temsili senaryo'),
      pricing: () => stage('API entegrasyonu giderleri: kime ödenir', apiHero.pricing(), ['Kapsam', 'Gider', 'Teklif', 'Onay'], 'Kalemler ayrı'),
      faq: () => stage('API entegrasyonu hakkında sık sorulan sorular', apiHero.faq(), ['Soru', 'Yanıt', 'Kontrol', 'Teklif']),
    },
    visuals: {
      overview: [
        ['Hangi verileri elle', after(<ASc.ApiManualDataScene />)],
        ['Teklif için hangi bilgiler', after(<ASc.ApiQuoteInfoScene />)],
        ['Mevcut API yeterli', after(<ASc.ApiNeedScene />)],
        ['Aktarım başarısız olursa', after(<ASc.ApiFailureScene />)],
      ],
      features: [
        ['Sipariş ve stok aktarımında', after(<API.ApiInventory />)],
        ['CRM entegrasyonunda', after(<ASc.ApiCrmMatchScene />)],
        ['Kargo ve fatura durumları', after(<ASc.ApiShipmentStatusScene />)],
        ['Proje sonunda ekibinize', after(<ASc.ApiDeliverablesScene />)],
        ['Hangi işler ayrıca', after(<ASc.ApiExtraScopeScene />)],
      ],
      technologies: [
        ['Kullandığınız sistem hangi verilere', after(<ASc.ApiPermissionDataScene />)],
        ['Bağlantının çalıştığını', after(<ASc.ApiMonitorScene />)],
        ['Webhook mu', after(<API.ApiWebhookRecovery />)],
        ['Erişim izinleri', after(<><ASc.ApiAccessScene /><ASc.ApiVersionScene /></>)],
      ],
      process: [
        ['Erişim ve örnek kayıtlarla', after(<ASc.ApiStartScene />)],
        ['Takip ve bakım sorumluluklarını', after(<ASc.ApiHandoverScene />)],
        ['İki sistemdeki alanları', after(<ASc.ApiMappingScene />)],
        ['Kabul testlerini', after(<API.ApiAcceptance />)],
        ['Canlıya geçişi', after(<ASc.ApiCutoverScene />)],
      ],
      portfolio: [
        ['Örnek 1', after(<API.ApiSplitShipment />)],
        ['Örnek 2', after(<ASc.ApiMobileScene />)],
        ['Teslim sırasında hangi', after(<ASc.ApiHandoffTestScene />)],
      ],
      pricing: [
        ['İlk kurulum ve', after(<API.ApiScopeChoice />)],
        ['Üçüncü taraf ücretlerini', after(<ASc.ApiThirdPartyScene />)],
        ['Bakım ve izleme', after(<ASc.ApiMaintenanceScene />)],
        ['İki örnek proje', after(<ASc.ApiScopeCompareScene />)],
        ['Teklif almak için', after(<ASc.ApiQuoteWriteScene />)],
      ],
    },
  },
  'whatsapp-bots': {
    overviewArt: <WhatsAppBotScene />,
    heroArt: {
      features: () => stage('WhatsApp bot özellikleri: ürün sorusundan göreve', waHero.features(), ['Soru', 'Kaynak', 'Görev', 'Aktarım'], 'Temsili'),
      technologies: () => stage('WhatsApp bot teknolojileri: doğrulama ve yetkili sorgu', waHero.technologies(), ['Mesaj', 'Doğrulama', 'Sorgu', 'Yanıt'], 'Temsili'),
      process: () => stage('WhatsApp bot süreci: kargo kaydına göre yanıt', waHero.process(), ['Plan', 'Hesap', 'Test', 'Yayın']),
      portfolio: () => stage('WhatsApp bot örnekleri: iki paketli sipariş', waHero.portfolio(), ['Durum', 'Kontrol', 'Yanıt', 'Sonuç'], 'Temsili senaryo'),
      pricing: () => stage('WhatsApp bot fiyatları: kapsam kalemleri', waHero.pricing(), ['Kapsam', 'Gider', 'Teklif', 'Onay'], 'Kalemler ayrı'),
      faq: () => stage('WhatsApp bot hakkında sık sorulan sorular', waHero.faq(), ['Soru', 'Yanıt', 'Kapsam', 'Teklif']),
    },
    visuals: {
      overview: [ ['WhatsApp chatbot hangi talepleri', after(<><ServiceReel reel={getReelsForService('whatsapp-bots')[0]} /><WA.FirstStepDemo /></>)], ['Sabit yanıt, konuşma akışı', after(<WA.AnswerSourceDemo />)], ['WhatsApp bot ile API', after(<WS.LayersScene />)], ['ikas, Shopify ve WooCommerce', after(<WS.PermissionsScene />)], ['Temsilciye aktarım müşteriye', after(<WS.HandoffStory />)], ['Kurulumda hangi çıktıları', after(<WS.ChecklistScene />)], ['WhatsApp bot maliyetini', after(<WS.CostFactorsScene />)] ],
      features: [ ['Ürün sorularını onaylı', after(<WA.TaskPickerDemo />)], ['Temsilciye aktarımda konuşmanın', after(<WA.HandoffStateDemo />)], ['Sipariş sorgulamasını', after(<WS.VerifyOrderScene />)], ['Destek taleplerini doğru', after(<WS.RoutingScene />)], ['Belirsiz sorular', after(<WS.ClarifyScene />)], ['Yayın sonrası iyileştirmeyi', after(<WS.MeasureScene />)] ],
      technologies: [ ['Mağaza bağlantılarında okuma', after(<WA.ConnectionPathDemo />)], ['Hesap sahipliği, erişimler', after(<WA.AuthorityScopeDemo />)], ['Mesajlaşma bağlantısı', after(<WS.SplitLogicScene />)], ['Bağlantı kesintileri', after(<WS.OutageScene />)], ['Ürün bilgisi için', after(<WS.SourcesScene />)] ],
      process: [ ['Hesabı ve mağaza bağlantılarını', after(<WA.ShipmentStateDemo />)], ['Konuşmayı ekibinizle birlikte test', after(<WA.HandoffTestDemo />)], ['İlk görüşmede hangi müşteri', after(<WS.ProcessRailScene />)], ['Sınırlı kullanımla', after(<WS.LimitedLaunchScene />)] ],
      portfolio: [ ['İki paketli siparişte', after(<WA.SeparatePackagesDemo />)], ['Seçilen randevu saati', after(<WA.AppointmentDemo />)], ['Kutu eksik geldiyse', after(<WS.MissingItemScene />)], ['WhatsApp bot projesinde sonuçları', after(<WS.TwoStageScene />)] ],
      pricing: [ ['WhatsApp bot fiyatını en çok', after(<WA.ScopeCompareDemo />)], ['İki teklifi aynı bütçe', after(<WA.ExpensePlanDemo />)], ['Hangi çalışma biçimi', after(<WS.WorkModesScene />)] ],
    },
  },
  'ecommerce-meta-ads': {
    overviewArt: <EcommerceMetaAdsScene />,
    heroArt: {
      features: () => stage('E-ticaret Meta reklamları: ürün setleri ve stok durumu', E.sets(), ['Ürün', 'İçerik', 'Katalog', 'Rapor'], 'Stok kontrollü'),
      technologies: () => stage('E-ticaret Meta reklamları: satın alma ölçümü ve olay tekrarının önlenmesi', E.dedupe(), ['Piksel', 'Sunucu', 'Kontrol', 'Rapor'], 'Tek kayıt'),
      process: () => stage('E-ticaret Meta reklamları: mağaza, ürün, ölçüm ve yayın süreci', E.rail(), ['Plan', 'Onay', 'Yayın', 'Rapor']),
      portfolio: () => stage('E-ticaret Meta reklamları: temsili senaryolar', E.scenarios(), ['Durum', 'Kontrol', 'Değişiklik', 'Sonuç'], 'Temsili'),
      pricing: () => stage('E-ticaret Meta reklamları: maliyet kalemleri', E.budget(), ['Bütçe', 'Kapsam', 'Teklif', 'Onay'], 'Kalemler ayrı'),
    },
    visuals: {
      overview: [
        ['Mağazanız hangi aşamada', aside(E.tools())],
        ['E-ticaret reklam yönetimi neleri', aside(E.scope())],
        ['Reklamdan siparişe', aside(E.funnel())],
        ['Shopify, ikas ve WooCommerce', aside(E.platforms())],
        ['İlk görüşmede hangi dört', aside(E.rail())],
      ],
      features: [
        ['Ürün gruplarına göre', aside(E.stock())],
        ['Ürün mesajı ve kreatif', aside(E.page())],
        ['Sezonluk ve az stoklu', aside(E.stock())],
        ['Çok varyantlı ürünlerde', aside(E.sets())],
        ['Sepet terk ve ürün görüntüleme', aside(E.funnel())],
      ],
      technologies: [
        ['Önce mevcut kurulumu', aside(E.tools())],
        ['Bir satın almayı iki kez', aside(E.status())],
        ['Shopify, ikas ve WooCommerce', aside(E.platforms())],
        ['Ticaret Yöneticisi', aside(E.sets())],
        ['Tarayıcı ve sunucu verisi', aside(E.dedupe())],
      ],
      process: [
        ['1. Mağaza ve hedeflerin', aside(E.scope())],
        ['3. Katalog ve ölçüm', aside(E.launch())],
        ['İlk otuz gün', aside(E.plan())],
        ['Hangi durumda yayını bekletiriz', aside(E.launch())],
      ],
      portfolio: [
        ['Sorun hangi sırayla', aside(E.status())],
      ],
      pricing: [
        ['Hizmet bedelini değiştiren', aside(E.quote())],
        ['E-ticaret reklam bütçesi nasıl', aside(E.plan())],
        ['Katalog kurulumu ve içerik', aside(E.scope())],
      ],
    },
  },
};

export const getBespoke = (slug: string): Bespoke | undefined => bespoke[slug];
