'use client';

import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { useInViewOnce } from '../chatbot-demos/ChatbotDemos';
import { Chat, Msg, Ico, Chip, Typing, type IconName } from './wa-ui';

// Scroll-in explanatory scenes for the WhatsApp Bot pages. They play once when scrolled into view, are not
// interactive and use representative wording only (no numbers, clients or live data). Without JS or with
// reduced motion every step is simply visible.

function Scene({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  const [ref, seen] = useInViewOnce<HTMLElement>();
  useEffect(() => { ref.current?.setAttribute('data-js', '1'); }, [ref]);
  return <figure ref={ref} data-in={seen ? '1' : '0'} className="wa-scene not-prose my-8 rounded-2xl border border-heritage-sand bg-heritage-ivory p-4 @lg:p-5">
    <figcaption className="mb-4 flex flex-wrap items-center gap-2"><span className="rounded-full border border-[#0E7C7B]/40 bg-white px-3 py-1 text-xs font-semibold text-[#095D5C]">Temsili akış</span><span className="text-sm font-semibold text-gray-900">{title}</span></figcaption>
    {children}
    <p className="mt-4 text-xs text-gray-600">{note}</p>
  </figure>;
}
const st = (i: number): CSSProperties => ({ ['--i' as string]: i }) as CSSProperties;
const S = ({ i, children, className = '' }: { i: number; children: ReactNode; className?: string }) => <div className={`wa-s ${className}`} style={st(i)}>{children}</div>;
const Card = ({ icon, title, sub, tone = 'n' }: { icon: IconName; title: string; sub?: string; tone?: 'n' | 'ok' | 'lock' | 'no' }) => {
  const c = tone === 'ok' ? 'border-[#0E7C7B]/50 bg-white' : tone === 'no' ? 'border-dashed border-heritage-sand bg-white/60' : 'border-heritage-sand bg-white';
  return <div className={`flex items-center gap-3 rounded-xl border px-3 py-3 ${c}`}><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F2F2] text-[#095D5C]"><Ico name={icon} /></span><span className="leading-tight"><span className="block text-sm font-semibold text-gray-900">{title}</span>{sub && <span className="block text-xs text-gray-600">{sub}</span>}</span></div>;
};
const Down = () => <div aria-hidden="true" className="mx-auto h-4 w-px bg-[#0E7C7B]/50" />;

/* ---- overview ---- */
export function LayersScene() {
  return <Scene title="Mesaj, konuşma mantığı ve mağaza kaynağı ayrı katmanlardır" note="Üç katmanın görevi ayrıdır; hangisinin hangi işi üstleneceği kurulumda belirlenir.">
    <div className="mx-auto flex max-w-md flex-col">
      <S i={0}><Card icon="link" title="Mesaj bağlantısı" sub="Mesajı alır, yanıtı gönderir" /></S><Down />
      <S i={1}><Card icon="flag" title="Konuşma mantığı" sub="Ne sorulacağına ve ne zaman aktarılacağına karar verir" tone="ok" /></S><Down />
      <S i={2}><Card icon="box" title="Mağaza ve bilgi kaynağı" sub="Yanıtın dayandığı kayıt" /></S>
    </div>
  </Scene>;
}
export function PermissionsScene() {
  return <Scene title="Okumak, göstermek ve değiştirmek ayrı yetkilerdir" note="Mağazanızın sunduğu erişime göre belirlenir; her platformda aynı olmayabilir.">
    <div className="grid gap-2 @lg:grid-cols-3">
      <S i={0}><Card icon="book" title="Ürün bilgisini oku" sub="Ayrı erişim ister" tone="ok" /></S>
      <S i={1}><Card icon="lock" title="Siparişi göster" sub="Müşteri doğrulaması ister" tone="lock" /></S>
      <S i={2}><Card icon="cross" title="Kaydı değiştir" sub="Ekip onayı olmadan yapılmaz" tone="no" /></S>
    </div>
  </Scene>;
}
export function HandoffStory() {
  return <Scene title="Aktarımda müşteri ne görür, ekip ne alır?" note="Aktarılan bilgiler başlangıçta birlikte belirlenir.">
    <div className="grid items-start gap-3 @lg:grid-cols-2">
      <Chat sub="Müşteri tarafı">
        <S i={0}><Msg side="out" ticks>Bir kişiyle görüşmek istiyorum.</Msg></S>
        <S i={1}><Msg side="in" icon="user">Sizi destek ekibine aktarıyorum.</Msg></S>
        <S i={2}><Typing /></S>
      </Chat>
      <S i={3}><div className="rounded-2xl border border-[#0E7C7B]/50 bg-white p-4"><p className="text-sm font-semibold text-gray-900">Ekibe giden görüşme özeti</p>
        <ul className="mt-2 space-y-1.5 text-sm text-gray-800">{['Seçilen konu', 'Tamamlanan adımlar', 'Müşterinin son mesajı'].map((t, k) => <li key={t} className="wa-s flex items-center gap-2" style={st(4 + k)}><span className="text-[#0E7C7B]"><Ico name="check" className="h-4 w-4" /></span>{t}</li>)}</ul></div></S>
    </div>
  </Scene>;
}
export function ChecklistScene() {
  return <Scene title="Kurulumda birlikte netleşen çıktılar" note="Liste sırayla belirlenir; her kalem onayınızla kesinleşir.">
    <ul className="mx-auto grid max-w-xl gap-2 @lg:grid-cols-2">{['Öncelikli konuşma senaryoları', 'Kullanılacak kaynaklar', 'Sistem bağlantıları', 'Temsilciye aktarım düzeni'].map((t, k) => <li key={t}><S i={k}><div className="flex items-center gap-2 rounded-xl border border-heritage-sand bg-white px-3 py-2.5 text-sm font-medium text-gray-900"><span className="text-[#0E7C7B]"><Ico name="check" className="h-4 w-4" /></span>{t}</div></S></li>)}</ul>
  </Scene>;
}
export function CostFactorsScene() {
  return <Scene title="Geliştirme bedelini etkileyen kalemler" note="Tutar göstermez; kalemlerin kapsamı teklifte ayrı ayrı yazılır.">
    <div className="flex flex-wrap justify-center gap-2">{[['flag', 'Konuşma kapsamı'], ['book', 'Bilgi hazırlığı'], ['link', 'Sistem bağlantıları'], ['clock', 'Bakım ihtiyacı']].map(([ic, t], k) => <S key={t} i={k}><Chip icon={ic as IconName}>{t}</Chip></S>)}</div>
    <S i={4} className="mt-3 text-center text-xs text-gray-600">Harici servis ve kullanım giderleri ayrıca açıklanır.</S>
  </Scene>;
}

/* ---- features ---- */
export function VerifyOrderScene() {
  return <Scene title="Sipariş numarası tek başına yetmez" note="Doğrulama yöntemi mağazanızın kayıtlarına göre seçilir.">
    <Chat title="Sipariş sorgusu">
      <S i={0}><Msg side="out" ticks>Sipariş numaram 12345, durumu nedir?</Msg></S>
      <S i={1}><Msg side="in" icon="lock">Siparişi göstermeden önce sizi doğrulamam gerekiyor.</Msg></S>
      <S i={2}><Msg side="out" ticks>Doğrulama bilgimi gönderdim.</Msg></S>
      <S i={3}><Msg side="in" icon="check">Kayıt eşleşti. Siparişinizin durumunu paylaşıyorum.</Msg></S>
    </Chat>
  </Scene>;
}
export function RoutingScene() {
  return <Scene title="Konuya göre doğru ekibe" note="Konular ve ekipler işletmenize göre belirlenir.">
    <div className="grid items-center gap-3 @lg:grid-cols-[1fr_auto_1fr]">
      <S i={0}><Msg side="out">Siparişim hasarlı geldi.</Msg></S>
      <S i={1} className="hidden text-[#0E7C7B] @lg:block"><Ico name="link" className="h-6 w-6" /></S>
      <div className="grid gap-2">{[['tag', 'Ürün sorusu', 'n'], ['truck', 'Teslimat sorunu', 'ok'], ['box', 'Değişim talebi', 'n']].map(([ic, t, tone], k) => <S key={t} i={2 + k}><Card icon={ic as IconName} title={t} tone={tone as 'n' | 'ok'} /></S>)}</div>
    </div>
  </Scene>;
}
export function ClarifyScene() {
  return <Scene title="Tahmin etmek yerine sormak" note="Netleştirme sayısı ve destek seçeneği önceden belirlenir.">
    <Chat title="Mağaza asistanı">
      <S i={0}><Msg side="out" ticks>Diğeri olur mu?</Msg></S>
      <S i={1}><Msg side="in" icon="tag">Hangi ürünün diğer seçeneğini soruyorsunuz?</Msg></S>
      <S i={2}><div className="flex gap-2"><Chip>Ürünü seç</Chip><Chip icon="user">Ekibe aktar</Chip></div></S>
    </Chat>
  </Scene>;
}
export function MeasureScene() {
  const rows = ['Soru geldi', 'Doğrulama başladı', 'Sorgu tamamlandı', 'Müşteri işini bitirdi'];
  return <Scene title="Yanıt verilmesi ile işin tamamlanması ayrı ölçülür" note="Örnek bir adım dizisidir; rakam içermez. Gerçek ölçüler görev bazında belirlenir.">
    <ol className="mx-auto max-w-lg space-y-2">{rows.map((r, k) => <li key={r}><S i={k}><div className="flex items-center gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#095D5C] text-xs font-bold text-white">{k + 1}</span><span className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium text-gray-900 ${k === 3 ? 'border-[#0E7C7B] bg-[#E6F2F2]' : 'border-heritage-sand bg-white'}`}>{r}</span></div></S></li>)}</ol>
  </Scene>;
}

/* ---- technologies ---- */
export function SplitLogicScene() {
  return <Scene title="Bağlantı mesajı taşır, mantık kararı verir" note="İkisi birbirinden ayrı tasarlanır ve ayrı test edilir.">
    <div className="grid gap-3 @lg:grid-cols-2">
      <S i={0}><Card icon="link" title="Bağlantı katmanı" sub="Mesajı alır · yanıtı gönderir" /></S>
      <S i={1}><Card icon="flag" title="Konuşma mantığı" sub="Ne istenir · hangi kaynak · ne zaman ekibe" tone="ok" /></S>
    </div>
  </Scene>;
}
export function OutageScene() {
  return <Scene title="Sistem yanıt vermezse bot başarı bildirmez" note="Zaman aşımı, başarısız sorgu ve bulunamayan kayıt için ayrı davranışlar tasarlanır.">
    <Chat title="Mağaza asistanı">
      <S i={0}><Msg side="out" ticks>Siparişim nerede?</Msg></S>
      <S i={1}><Typing /></S>
      <S i={2}><Msg side="in" icon="clock">Şu anda kaydı kontrol edemiyorum. Tekrar deneyebilir veya ekibe aktarılmak isteyebilirsiniz.</Msg></S>
      <S i={3}><div className="flex gap-2"><Chip>Tekrar dene</Chip><Chip icon="user">Ekibe aktar</Chip></div></S>
    </Chat>
  </Scene>;
}
export function SourcesScene() {
  return <Scene title="Çelişen açıklamalar yerine tek onaylı kaynak" note="Hangi kaynağın esas alınacağını ve kimin güncelleyeceğini birlikte belirleriz.">
    <div className="grid items-center gap-3 @lg:grid-cols-[1fr_auto_1fr]">
      <div className="grid gap-2">{['Ürün açıklaması', 'Kullanım bilgisi', 'Destek yanıtı'].map((t, k) => <S key={t} i={k}><Card icon="book" title={t} /></S>)}</div>
      <S i={3} className="hidden text-[#0E7C7B] @lg:block"><Ico name="link" className="h-6 w-6" /></S>
      <S i={4}><Card icon="check" title="Botun esas aldığı kaynak" sub="Sahibi ve güncelleme düzeni belli" tone="ok" /></S>
    </div>
  </Scene>;
}

/* ---- process ---- */
export function ProcessRailScene() {
  const steps = ['İlk soru', 'Sınır', 'Hesap ve bağlantı', 'Ekiple test', 'Sınırlı yayın'];
  return <Scene title="Beş adımda ilk sürüm" note="Süre ve sıra işletmenize göre değişir.">
    <ol className="grid gap-2 @lg:grid-cols-5">{steps.map((t, k) => <li key={t}><S i={k}><div className="rounded-xl border border-heritage-sand bg-white p-3 text-center"><span className="mx-auto mb-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#095D5C] text-xs font-bold text-white">{k + 1}</span><span className="text-sm font-semibold text-gray-900">{t}</span></div></S></li>)}</ol>
  </Scene>;
}
export function LimitedLaunchScene() {
  return <Scene title="İlk gün hangi talepleri bot karşılar?" note="Örnek bir paylaşımdır; hangi talebin hangi tarafta kalacağı birlikte kararlaştırılır.">
    <div className="grid gap-3 @lg:grid-cols-2">
      <S i={0}><div className="rounded-xl border border-[#0E7C7B]/50 bg-white p-3"><p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#095D5C]">Botta</p><Chip icon="truck">Sipariş durumu</Chip></div></S>
      <S i={1}><div className="rounded-xl border border-heritage-sand bg-white p-3"><p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-600">Mevcut ekipte</p><div className="flex flex-wrap gap-2"><Chip icon="user">Adres değişikliği</Chip><Chip icon="user">İptal</Chip></div></div></S>
    </div>
  </Scene>;
}

/* ---- portfolio ---- */
export function MissingItemScene() {
  return <Scene title="Eksik ürün bildirimi depoya nasıl gider?" note="Temsili satış sonrası senaryosu; yeniden gönderim veya iade kararını mağaza ekibi verir.">
    <div className="grid items-start gap-3 @lg:grid-cols-2">
      <Chat title="Mağaza asistanı">
        <S i={0}><Msg side="out" ticks>Siparişimde bir kavanoz eksik.</Msg></S>
        <S i={1}><Msg side="in" icon="lock">Siparişinizi doğruladık. Hangi üründen kaç adet teslim aldınız?</Msg></S>
        <S i={2}><Msg side="out" ticks>Üç alacaktım, iki tane çıktı.</Msg></S>
      </Chat>
      <S i={3}><div className="rounded-2xl border border-[#0E7C7B]/50 bg-white p-4 text-sm text-gray-900"><p className="font-semibold">Depo ekibine giden özet</p><p className="mt-2 text-gray-800">Sipariş edilen 3 · Teslim aldığını belirttiği 2</p><p className="wa-s mt-3 flex items-center gap-2 text-xs text-gray-700" style={st(4)}><span className="text-[#0E7C7B]"><Ico name="check" className="h-4 w-4" /></span>Müşteri onayından sonra kayıt açılır.</p></div></S>
    </div>
  </Scene>;
}
export function TwoStageScene() {
  return <Scene title="Ekibe iletmek ile sorunu çözmek aynı şey değildir" note="Her görev için tamamlanma koşulu baştan yazılır.">
    <div className="grid items-center gap-2 @lg:grid-cols-[1fr_auto_1fr]">
      <S i={0}><Card icon="flag" title="Bildirim ekibe ulaştı" sub="Botun tamamlayabildiği aşama" tone="ok" /></S>
      <S i={1} className="text-center text-[#0E7C7B]"><Ico name="link" className="mx-auto h-6 w-6" /></S>
      <S i={2}><Card icon="check" title="Müşteri sonuca kavuştu" sub="Ekibin ve mağazanın kararına bağlı" /></S>
    </div>
  </Scene>;
}

/* ---- pricing ---- */
export function WorkModesScene() {
  return <Scene title="Çalışma biçimleri" note="Kapsam ve fiyat görüşmede, işinizin ihtiyacına göre netleşir.">
    <div className="grid gap-2 @lg:grid-cols-3">
      <S i={0}><Card icon="book" title="Danışmanlık" sub="Önce kapsamı birlikte çıkarırız" /></S>
      <S i={1}><Card icon="link" title="Uygulama" sub="Kapsamı kurup test ederiz" tone="ok" /></S>
      <S i={2}><Card icon="clock" title="Uygulama ve sürekli destek" sub="Yayın sonrası bakım dahil" /></S>
    </div>
  </Scene>;
}
