'use client';

import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { useInViewOnce } from '../chatbot-demos/ChatbotDemos';

// Scroll-in explanatory scenes for the İş Akışı Otomasyonu pages: node-and-connector diagrams that build up
// step by step when scrolled into view. Representative wording only (no client names, results or prices).
// Without JavaScript or with reduced motion every step is simply visible.

/* ---------------------------------------------------------------- icons */

const P: Record<string, ReactNode> = {
  order: <><path d="M5 7h14l-1.2 11H6.2L5 7Z" /><path d="M9 7V6a3 3 0 0 1 6 0v1" /></>,
  truck: <><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.6" /><circle cx="17" cy="17.5" r="1.6" /></>,
  check: <><circle cx="12" cy="12" r="8.5" /><path d="M8.3 12.3l2.5 2.5 4.9-5.3" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  user: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 19c.8-3.4 3.5-5 7-5s6.2 1.6 7 5" /></>,
  mail: <><rect x="3.5" y="6" width="17" height="12" rx="2" /><path d="m4 8 8 5.5L20 8" /></>,
  db: <><ellipse cx="12" cy="6.5" rx="7" ry="2.8" /><path d="M5 6.5v11c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-11M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" /></>,
  branch: <><circle cx="7" cy="6" r="2" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="9" r="2" /><path d="M7 8v8M17 11c0 3-4 3-10 5" /></>,
  shield: <><path d="M12 3.5 19 6v5.5c0 4.2-2.9 7.3-7 9-4.1-1.7-7-4.8-7-9V6l7-2.5Z" /><path d="m9 12 2.2 2.2L15.2 10" /></>,
  doc: <><path d="M7 3.5h7l4 4V20H7z" /><path d="M14 3.5V8h4M9.5 12h5M9.5 15.5h5" /></>,
  tag: <><path d="M4 12.5V5h7.5l8 8-7.5 7.5-8-8Z" /><circle cx="8.5" cy="9" r="1.2" /></>,
  box: <><path d="m4 8 8-4 8 4v8l-8 4-8-4V8Z" /><path d="m4 8 8 4 8-4M12 12v8" /></>,
  bell: <><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15L6 16.5Z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></>,
  link: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1" /></>,
  webhook: <><circle cx="8" cy="15.5" r="2.5" /><circle cx="16" cy="15.5" r="2.5" /><circle cx="12" cy="7" r="2.5" /><path d="m10.4 8.8-2 4.4M13.6 8.8l2 4.4M10.5 15.5h3" /></>,
  api: <><path d="M8 8 4 12l4 4M16 8l4 4-4 4M13.5 6.5l-3 11" /></>,
  retry: <><path d="M19 8a7.5 7.5 0 1 0 1 5" /><path d="M19.5 3.5V8H15" /></>,
  lock: <><rect x="5.5" y="10.5" width="13" height="9" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></>,
  stop: <><circle cx="12" cy="12" r="8.5" /><path d="m8.5 8.5 7 7M15.5 8.5l-7 7" /></>,
  coin: <><circle cx="12" cy="12" r="8.5" /><path d="M9.5 9.5c0-1.2 1.1-2 2.5-2s2.5.8 2.5 2-1.1 1.7-2.5 2-2.5.8-2.5 2 1.1 2 2.5 2 2.5-.8 2.5-2M12 6v1.5M12 16.5V18" /></>,
  server: <><rect x="4" y="5" width="16" height="6" rx="1.5" /><rect x="4" y="13" width="16" height="6" rx="1.5" /><path d="M7.5 8h.01M7.5 16h.01" /></>,
  flag: <><path d="M6 20V4.5M6 5h11l-2 3.5 2 3.5H6" /></>,
  layers: <><path d="m12 4 8 4-8 4-8-4 8-4Z" /><path d="m4 12 8 4 8-4M4 16l8 4 8-4" /></>,
  merge: <><path d="M6 5v4a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4v2M18 5v4a4 4 0 0 1-4 4" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.2-4.2" /></>,
};
export type WIconName = keyof typeof P;
export const WIco = ({ name, className = 'h-5 w-5' }: { name: WIconName; className?: string }) => <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{P[name]}</svg>;

/* ---------------------------------------------------------------- primitives */

const st = (i: number): CSSProperties => ({ ['--i' as string]: i }) as CSSProperties;
const S = ({ i, children, className = '' }: { i: number; children: ReactNode; className?: string }) => <div className={`wa-s min-w-0 ${className}`} style={st(i)}>{children}</div>;

export function Scene({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  const [ref, seen] = useInViewOnce<HTMLElement>();
  useEffect(() => { ref.current?.setAttribute('data-js', '1'); }, [ref]);
  return <figure ref={ref} data-in={seen ? '1' : '0'} data-wf-scene className="wa-scene not-prose my-8 rounded-2xl border border-heritage-sand bg-[#F9FAFB] p-4 @lg:p-6">
    <figcaption className="mb-4 flex flex-wrap items-center gap-2"><span className="rounded-full border border-[#0F7C7B]/40 bg-white px-3 py-1 text-xs font-semibold text-[#095D5C]">Temsili akış</span><span className="text-sm font-semibold text-[#101828]">{title}</span></figcaption>
    <div className="@container">{children}</div>
    <p className="mt-4 text-xs leading-5 text-gray-600">{note}</p>
  </figure>;
}

type Tone = 'n' | 'ok' | 'warn' | 'stop' | 'human';
const toneCls: Record<Tone, string> = { n: 'border-heritage-sand bg-white', ok: 'border-[#0F7C7B]/60 bg-white', warn: 'border-[#E0A93B]/70 bg-[#FFFBF0]', stop: 'border-dashed border-gray-300 bg-white/70', human: 'border-[#0F7C7B]/60 bg-[#E6F2F2]' };
const iconCls: Record<Tone, string> = { n: 'bg-[#E6F2F2] text-[#095D5C]', ok: 'bg-[#0F7C7B] text-white', warn: 'bg-[#FFF3D6] text-[#7A4B00]', stop: 'bg-gray-100 text-gray-500', human: 'bg-white text-[#095D5C]' };

export function Node({ icon, title, sub, tone = 'n', tag }: { icon: WIconName; title: string; sub?: string; tone?: Tone; tag?: string }) {
  return <div className={`flex h-full items-start gap-3 rounded-xl border px-3 py-3 ${toneCls[tone]}`}>
    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconCls[tone]}`}><WIco name={icon} /></span>
    <span className="min-w-0 leading-tight"><span className="block text-sm font-semibold text-[#101828]">{title}</span>{sub && <span className="mt-0.5 block text-xs leading-4 text-gray-600">{sub}</span>}{tag && <span className="mt-1.5 inline-block rounded-full bg-[#E6F2F2] px-2 py-0.5 text-[11px] font-semibold text-[#095D5C]">{tag}</span>}</span>
  </div>;
}
/** A connector with a pulse that travels along it (vertical on phones, horizontal from md up). */
export const Pipe = ({ label }: { label?: string }) => <div aria-hidden="true" className="wf-pipe relative mx-auto my-1 @2xl:my-0 @2xl:mx-1">{label && <span className="wf-pipe-label">{label}</span>}</div>;

/** Nodes joined by pipes. `cols` = horizontal on md. */
export function Flow({ nodes, start = 0 }: { nodes: ReactNode[]; start?: number }) {
  return <div className="flex flex-col items-stretch @2xl:flex-row @2xl:items-stretch">
    {nodes.map((n, k) => <div key={k} className="contents">
      {k > 0 && <S i={start + k * 2 - 1} className="flex items-center justify-center @2xl:flex-none"><Pipe /></S>}
      <S i={start + k * 2} className="@2xl:min-w-0 @2xl:flex-1">{n}</S>
    </div>)}
  </div>;
}
const Cap = ({ children }: { children: ReactNode }) => <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">{children}</p>;
const Chip = ({ children, tone = 'n' }: { children: ReactNode; tone?: 'n' | 'ok' | 'warn' }) => <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${tone === 'ok' ? 'border-[#0F7C7B]/50 bg-[#E6F2F2] text-[#095D5C]' : tone === 'warn' ? 'border-[#E0A93B]/60 bg-[#FFF3D6] text-[#7A4B00]' : 'border-heritage-sand bg-white text-gray-800'}`}>{children}</span>;
const Lane = ({ title, children }: { title: string; children: ReactNode }) => <div className="rounded-xl border border-heritage-sand bg-white/70 p-3"><p className="mb-2 text-xs font-semibold text-gray-600">{title}</p><div className="space-y-2">{children}</div></div>;

/* ================================================================ overview */

export function OrderFlowScene() {
  return <Scene title="Ödeme alındıktan sonra sipariş hangi yoldan ilerler?" note="Adımlar mağazanızın ve kargo firmanızın sunduğu bağlantılara göre uyarlanır.">
    <Flow nodes={[
      <Node key="a" icon="order" title="Ödeme alındı" sub="Sipariş hâlâ geçerli mi, daha önce kargo kaydı açıldı mı?" />,
      <Node key="b" icon="shield" title="Adres kontrolü" sub="Eksik alan varsa sipariş beklemeye alınır" tone="ok" />,
      <Node key="c" icon="truck" title="Kargo kaydı" sub="Takip numarası mağazaya yazılır" />,
      <Node key="d" icon="bell" title="Müşteri bildirimi" sub="Takip bağlantısı seçtiğiniz kanaldan gider" />,
    ]} />
    <S i={9} className="mt-3"><div className="grid gap-2 @lg:grid-cols-2"><Node icon="clock" title="Adres eksikse" sub="Sorumlu kişiye hangi alanın tamamlanacağı bildirilir" tone="warn" /><Node icon="user" title="Kargo sistemi yanıt vermezse" sub="Yeni gönderi açılmaz; mevcut kayıt araştırılır, doğrulanamazsa kontrol listesine alınır" tone="human" /></div></S>
  </Scene>;
}

export function TeamStepsScene() {
  return <Scene title="Ekibiniz hangi adımlarda devreye girer?" note="İndirim sınırı ve atama kuralları sizin işleyişinize göre belirlenir.">
    <div className="grid gap-4 @2xl:grid-cols-2">
      <div><Cap>Satış talebi</Cap><Flow nodes={[<Node key="1" icon="mail" title="Web formu" sub="Yeni teklif talebi" />, <Node key="2" icon="merge" title="CRM eşleşmesi" sub="Aynı müşteriyse mevcut karta eklenir" tone="ok" />, <Node key="3" icon="user" title="Satış temsilcisi" sub="Görev açılır" tone="human" />]} start={0} /></div>
      <div><Cap>Teklif onayı</Cap><Flow nodes={[<Node key="1" icon="doc" title="Teklif hazır" sub="İndirim sınırı kontrol edilir" />, <Node key="2" icon="shield" title="Yönetici onayı" sub="Sınırı aşan teklifler buraya gelir" tone="human" />, <Node key="3" icon="retry" title="Düzeltme" sub="Gerekçesiyle hazırlayana döner" tone="warn" />]} start={4} /></div>
    </div>
  </Scene>;
}

export function TransformScene() {
  return <Scene title="Mağaza ile kargo firması farklı adres biçimi bekliyorsa" note="Hazır bağlantıların karşılamadığı kurallar için özel kod ihtiyacı ayrıca değerlendirilir.">
    <Flow nodes={[
      <Node key="1" icon="order" title="Mağaza" sub="Adres tek alan olarak gelir" />,
      <Node key="2" icon="branch" title="Veri dönüştürme adımı" sub="İl, ilçe ve açık adres ayrılır" tone="ok" tag="n8n" />,
      <Node key="3" icon="truck" title="Kargo firması" sub="Ayrı alanlar bekler" />,
    ]} />
  </Scene>;
}

export function TestPairScene() {
  return <Scene title="İlk denemede bir normal işlem, bir istisna" note="Örnek sipariş verileri kurgusaldır.">
    <div className="grid gap-3 @2xl:grid-cols-2">
      <S i={0}><Lane title="Normal işlem"><Node icon="order" title="Eksiksiz adresli sipariş" sub="Kargo kaydı açılır" tone="ok" /><Node icon="check" title="Beklenen sonuç" sub="Takip numarası siparişe yazılır" /></Lane></S>
      <S i={2}><Lane title="İstisna"><Node icon="order" title="Aynı sipariş ikinci kez bildirilir" sub="Mağaza aynı bildirimi tekrar gönderir" tone="warn" /><Node icon="stop" title="Beklenen sonuç" sub="İkinci kargo kaydı açılmaz" tone="stop" /></Lane></S>
    </div>
  </Scene>;
}

export function CostLayersScene() {
  const rows: [string, string, WIconName][] = [['Mevcut bağlantıyla takip numarasını aktarmak', 'Daha az bağlantı ve test', 'link'], ['Birden fazla taşıyıcı arasından seçim yapmak', 'Karar kuralları ve ek senaryolar', 'branch'], ['Platform aboneliği ve bakım', 'Varsa ayrıca açıklanır', 'coin']];
  return <Scene title="Maliyeti ne belirler?" note="Teklifte bağlantılar, karar kuralları ve test senaryoları ayrı ayrı ele alınır.">
    <div className="space-y-2">{rows.map(([a, b, ic], i) => <S key={a} i={i}><div className="grid items-center gap-2 rounded-xl border border-heritage-sand bg-white p-3 @lg:grid-cols-[auto_1fr_1fr]"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E6F2F2] text-[#095D5C]"><WIco name={ic} /></span><span className="text-sm font-semibold text-[#101828]">{a}</span><span className="text-xs text-gray-600">{b}</span></div></S>)}</div>
  </Scene>;
}

/* ================================================================ features */

export function CapabilityScene() {
  const caps: [WIconName, string, string][] = [['user', 'Satış ve müşteri takibi', 'Talep CRM’e, temsilciye görev'], ['box', 'Sipariş ve stok', 'Ürün kodları depo kaydıyla eşleşir'], ['truck', 'Kargo ve teslimat', 'Paket başına ayrı takip'], ['shield', 'Onaylar', 'Tutara veya orana göre yetkili kişi'], ['doc', 'Günlük rapor', 'Bekleyen işler tek listede']];
  return <Scene title="Beş alanda otomatikleşen işler" note="Her alanın kapsamı kullandığınız uygulamaların sağladığı verilere göre belirlenir.">
    <div className="grid gap-2 @lg:grid-cols-2 @4xl:grid-cols-5">{caps.map(([ic, t, s], i) => <S key={t} i={i}><Node icon={ic} title={t} sub={s} tone={i === 3 ? 'human' : 'n'} /></S>)}</div>
  </Scene>;
}

export function RetryScene() {
  return <Scene title="İşlem yarıda kalırsa yalnızca eksik adım yeniden denenir" note="Gönderi kaydı doğrulanamıyorsa yeni kayıt açılmaz; işlem devralacak kişiye aktarılır.">
    <Flow nodes={[
      <Node key="1" icon="truck" title="Kargo etiketi oluştu" sub="Gönderi kaydı doğrulanabiliyor" tone="ok" />,
      <Node key="2" icon="stop" title="Takip numarası yazılamadı" sub="Mağaza geçici olarak yanıt vermedi" tone="warn" />,
      <Node key="3" icon="retry" title="Yalnızca aktarım yeniden denenir" sub="Etiket tekrar oluşturulmaz" tone="ok" />,
      <Node key="4" icon="user" title="Sorun sürerse" sub="Sipariş numarası ve son başarılı adım kişiye iletilir" tone="human" />,
    ]} />
  </Scene>;
}

/* ================================================================ technologies */

export function ToolMatchScene() {
  const t: [string, string, string][] = [['n8n', 'Sipariş durumuna göre farklı ekipler devreye giriyorsa', 'Kayıtları okuyup her aşamanın sonucunu sisteme yazabiliyor muyuz?'], ['Make', 'Siparişteki ürünleri ayrı işleyip tek raporda toplamak istiyorsanız', 'Kısmi iadede rapor toplamı doğru mu?'], ['Zapier', 'Formdan CRM’de görev açmak gibi tek bir işi bağlıyorsanız', 'Bağlantı özel form alanlarını aktarabiliyor mu?'], ['Python', 'Depo dosyalarındaki ürün kodlarını size özgü kurallarla eşleştiriyorsanız', 'Eşleşmeyen kodlar stoktan ayrılıyor mu?']];
  return <Scene title="Hangi durumda hangi araç denenir?" note="Aynı iş birden fazla araçla yapılabilir; işlem sayısı, abonelik gideri ve akışı sonradan kimin güncelleyeceği birlikte değerlendirilir.">
    <div className="grid gap-3 @lg:grid-cols-2">{t.map(([n, w, q], i) => <S key={n} i={i}><div className="h-full rounded-xl border border-heritage-sand bg-white p-3"><span className="inline-block rounded-md bg-[#095D5C] px-2 py-0.5 text-xs font-semibold text-white">{n}</span><p className="mt-2 text-sm text-[#101828]">{w}</p><p className="mt-2 border-t border-heritage-sand pt-2 text-xs text-gray-600"><span className="font-semibold text-[#095D5C]">İlk kontrol: </span>{q}</p></div></S>)}</div>
  </Scene>;
}

export function WebhookApiScene() {
  return <Scene title="Webhook haber verir, API ayrıntıyı sorar" note="Mağaza bildirim göndermiyorsa yeni kayıtları belirli aralıklarla sorgulama seçeneği incelenir.">
    <Flow nodes={[
      <Node key="1" icon="order" title="Mağazada olay" sub="Yeni iade talebi açıldı" />,
      <Node key="2" icon="webhook" title="Webhook" sub="Yalnızca iade numarası gelir" tone="ok" />,
      <Node key="3" icon="api" title="API sorgusu" sub="Ürün ve tutar bilgisi okunur" tone="ok" />,
      <Node key="4" icon="check" title="İş akışı sürer" sub="Depo ve muhasebe adımları başlar" />,
    ]} />
  </Scene>;
}

export function ReconcileScene() {
  const rows: [string, string, 'ok' | 'warn'][] = [['İade #1 · Mağaza ✓  Muhasebe ✓', 'Eşleşti', 'ok'], ['İade #2 · Mağaza ✓  Muhasebe —', 'Eksik kayıt', 'warn'], ['İade #3 · İki kez açıldı', 'Tekrarlanan işlem', 'warn'], ['İade #4 · Onay bekliyor', 'Bekleme süresi izlenir', 'warn']];
  return <Scene title="Otomasyonun doğru çalıştığı nasıl anlaşılır?" note="Örnek kayıtlar kurgusaldır; ekip hangi iadeyi kontrol edeceğini listeden görür.">
    <div className="space-y-2">{rows.map(([a, b, tone], i) => <S key={a} i={i}><div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-heritage-sand bg-white px-3 py-2.5"><span className="text-sm text-[#101828]">{a}</span><Chip tone={tone}>{b}</Chip></div></S>)}</div>
  </Scene>;
}

/* ================================================================ process */

export function ProcessRailScene() {
  const steps: [WIconName, string, string][] = [['search', '1. Akışı çıkarırız', 'Adım, sorumlu ve uygulama tek şemada'], ['flag', '2. Sınırı yazarız', 'İlk teslimata girenler ve sonraya kalanlar'], ['link', '3. Bağlantıları deneriz', 'Örnek verilerle okuma ve yazma'], ['check', '4. Kabul testi', 'Beklenen sonuç ile gerçekleşen karşılaştırılır'], ['server', '5. Sınırlı kullanım', 'Önce seçtiğiniz bir ekipte; sonra devir']];
  return <Scene title="İlk görüşmeden teslimata beş adım" note="Süre; bağlantı izinlerine, onay kurallarına ve test için ayrılacak zamana bağlıdır.">
    <ol className="grid gap-2 @2xl:grid-cols-5">{steps.map(([ic, t, s], i) => <li key={t}><S i={i} className="h-full"><Node icon={ic} title={t} sub={s} tone={i === 3 ? 'ok' : 'n'} /></S></li>)}</ol>
  </Scene>;
}

export function DeliverablesScene() {
  const d: [WIconName, string, string][] = [['branch', 'İş akışı şeması', 'Hangi kararı kimin verdiğini gösterir'], ['check', 'Test sonuçları', 'Denenen senaryolar ve açık konular'], ['doc', 'Kullanım kılavuzu', 'Bekleyeni bulma, durdurma, kaldığı yerden sürdürme']];
  return <Scene title="Teslimde ekibinizin elinde ne olur?" note="Teslim sonrası bakım ve yeni kural talepleri teklif aşamasında ayrıca belirlenir.">
    <div className="grid gap-2 @lg:grid-cols-3">{d.map(([ic, t, s], i) => <S key={t} i={i}><Node icon={ic} title={t} sub={s} /></S>)}</div>
  </Scene>;
}

/* ================================================================ portfolio */

export function CancelScene() {
  return <Scene title="Paket hazırlandıktan sonra gelen iptal" note="Paket yola çıktıysa ekip, taşıyıcının sunduğu seçeneklere göre karar verir.">
    <div className="grid gap-3 @2xl:grid-cols-[1fr_auto_1fr] @2xl:items-stretch">
      <S i={0}><Node icon="order" title="İptal talebi geldi" sub="Paket hazırlanmış" tone="warn" /></S>
      <S i={1} className="hidden items-center @2xl:flex"><Pipe /></S>
      <S i={2}><div className="space-y-2"><Node icon="box" title="Paket depodaysa" sub="Depo görevi kapanır, kalan ürünün kaydı açık kalır" tone="ok" /><Node icon="truck" title="Paket yola çıktıysa" sub="Talep müşteri hizmetlerine yönlenir" tone="human" /></div></S>
    </div>
  </Scene>;
}

export function FirstReplyScene() {
  return <Scene title="Otomatik “Talebinizi aldık” mesajı ilk yanıt sayılmaz" note="Yanıt süresi satış temsilcisinin ilk yanıtından ölçülür.">
    <Flow nodes={[
      <Node key="1" icon="mail" title="Talep geldi" sub="Kurumsal satış formu" />,
      <Node key="2" icon="bell" title="Otomatik mesaj" sub="“Talebinizi aldık”" tone="stop" tag="Sayaç durmaz" />,
      <Node key="3" icon="user" title="Temsilcinin ilk yanıtı" sub="Yanıtsız kalanlar listede görünür" tone="ok" tag="Sayaç durur" />,
    ]} />
  </Scene>;
}

/* ================================================================ pricing */

export function CostPayersScene() {
  const g: [WIconName, string, string, string][] = [['user', 'PakSoft’a', 'Analiz, kurulum, test; isteğe bağlı izleme ve bakım', 'Teklifteki ödeme planına göre'], ['layers', 'Platform sağlayıcısına', 'Otomasyon platformu aboneliği', 'Ücretli plan gerekiyorsa'], ['server', 'Altyapı ve servis sağlayıcılarına', 'Sunucu, yedekleme, API veya mesaj kullanımı', 'Sağlayıcının tarifesine göre']];
  return <Scene title="Hangi gider kime ödenir?" note="Tutarlar bu sayfada gösterilmez; kalemler teklifte ayrı ayrı yazılır.">
    <div className="grid gap-3 @2xl:grid-cols-3">{g.map(([ic, t, s, w], i) => <S key={t} i={i}><div className="h-full rounded-xl border border-heritage-sand bg-white p-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E6F2F2] text-[#095D5C]"><WIco name={ic} /></span><p className="mt-2 text-sm font-semibold text-[#101828]">{t}</p><p className="mt-1 text-xs text-gray-700">{s}</p><p className="mt-2 border-t border-heritage-sand pt-2 text-xs text-gray-600">{w}</p></div></S>)}</div>
  </Scene>;
}

export function WorkModelsScene() {
  const m: [string, string, string][] = [['Danışmanlık', 'Süreci inceler, bağlantı ve test planını önerir', 'Kurulumu ve günlük takibi siz üstlenirsiniz'], ['Uygulama', 'Akışı kurar, test eder, kullanımını gösterir', 'Test sonuçlarını onaylar, teslimden sonra yönetirsiniz'], ['Uygulama ve süreklilik', 'Anlaşılan kapsamda akışı izler ve günceller', 'İş kurallarındaki değişiklikleri bildirirsiniz']];
  return <Scene title="Üç çalışma modeli, üç farklı sorumluluk dağılımı" note="Kapsam; sabit ücret, başlangıç fiyatı veya ücretsiz destek süresi içermez.">
    <div className="grid gap-3 @2xl:grid-cols-3">{m.map(([n, a, b], i) => <S key={n} i={i}><div className="h-full rounded-xl border border-heritage-sand bg-white p-3"><p className="text-sm font-semibold text-[#095D5C]">{n}</p><p className="mt-2 text-xs text-gray-700"><span className="font-semibold">PakSoft: </span>{a}</p><p className="mt-2 text-xs text-gray-700"><span className="font-semibold">Ekibiniz: </span>{b}</p></div></S>)}</div>
  </Scene>;
}

/* ================================================================ faq */

export function HubScene() {
  return <Scene title="Mağaza, kargo ve CRM tek akışta buluşur" note="Hangi sistemle hangi yönde veri alışverişi yapılabileceği, uygulamanın sunduğu bağlantılara bağlıdır.">
    <div className="grid items-center gap-3 @2xl:grid-cols-[1fr_auto_1fr]">
      <div className="space-y-2"><S i={0}><Node icon="order" title="Mağaza" sub="ikas, Shopify, WooCommerce" /></S><S i={1}><Node icon="user" title="CRM" sub="Müşteri ve teklif kayıtları" /></S></div>
      <S i={2} className="flex justify-center"><div className="rounded-2xl border border-[#0F7C7B] bg-[#095D5C] px-4 py-5 text-center text-white"><WIco name="webhook" className="mx-auto h-7 w-7" /><p className="mt-1 text-sm font-semibold">İş akışı</p><p className="text-[11px] text-white/80">Kurallar · onay · kayıt</p></div></S>
      <div className="space-y-2"><S i={3}><Node icon="truck" title="Kargo firması" sub="Etiket ve takip" /></S><S i={4}><Node icon="bell" title="Bildirim" sub="E-posta veya mesajlaşma" /></S></div>
    </div>
  </Scene>;
}

export function DuplicateScene() {
  return <Scene title="Aynı sipariş iki kez bildirilirse" note="Aynı siparişin tekrar eden bildirimi ikinci bir işlem başlatmaz.">
    <Flow nodes={[
      <Node key="1" icon="order" title="Bildirim 1" sub="Sipariş #10482" />,
      <Node key="2" icon="shield" title="Önce kayıt kontrolü" sub="Bu sipariş için etiket var mı?" tone="ok" />,
      <Node key="3" icon="truck" title="Tek kargo etiketi" sub="İlk bildirimde oluşur" tone="ok" />,
      <Node key="4" icon="stop" title="Bildirim 2 yok sayılır" sub="Aynı sipariş numarası" tone="stop" />,
    ]} />
  </Scene>;
}
