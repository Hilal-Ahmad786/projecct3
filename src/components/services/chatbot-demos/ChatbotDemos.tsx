'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

// Representative, user-controlled explanations for the chatbot service pages. Nothing here calls a real service,
// shows live data or implies a result. All text is in the DOM from the start; motion is limited to short opacity
// changes and is disabled by prefers-reduced-motion (see .cb-* rules in globals.css).
const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-turquoise focus-visible:ring-offset-2';
const btn = (on: boolean) => `min-h-11 rounded-lg border px-4 py-2 text-left text-sm font-semibold transition-colors ${focus} ${on ? 'border-heritage-turquoise-deep bg-heritage-turquoise-deep text-white' : 'border-heritage-sand bg-white text-gray-800 hover:border-heritage-turquoise'}`;

export function Frame({ title, note, children, badge = 'Temsili akış' }: { title: string; note?: string; children: ReactNode; badge?: string }) {
  return <figure className="my-8 rounded-2xl border border-heritage-sand bg-heritage-ivory p-4 sm:p-6">
    <figcaption className="mb-4 flex flex-wrap items-center gap-2">
      <span className="rounded-full border border-heritage-turquoise/30 bg-white px-3 py-1 text-xs font-semibold text-heritage-turquoise-deep">{badge}</span>
      <span className="text-sm font-semibold text-gray-900">{title}</span>
    </figcaption>
    {children}
    {note && <p className="mt-4 text-xs leading-5 text-gray-600">{note}</p>}
  </figure>;
}

export function Choices<T extends string>({ label, options, value, onChange }: { label: string; options: readonly { id: T; label: string }[]; value: T; onChange: (id: T) => void }) {
  return <div role="group" aria-label={label} className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
    {options.map((o) => <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)} className={btn(value === o.id)}>{o.label}</button>)}
  </div>;
}

/** True once the element has been in view; stays true afterwards. */
export function useInViewOnce<T extends HTMLElement>(): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

const motionOk = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

/** Highlights step 0..n-1 once (gap ms apart) when the demo first becomes visible, then stops at -1. */
function useIntroHighlight(seen: boolean, n: number, gap: number) {
  const [active, setActive] = useState(-1);
  useEffect(() => {
    if (!seen || !motionOk()) return;
    let timer: number | undefined;
    let next = 0;
    const advance = () => {
      if (document.visibilityState !== 'visible' || next >= n) return;
      setActive(next);
      next += 1;
      if (next < n) timer = window.setTimeout(advance, gap);
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible' && timer === undefined) advance();
      if (document.visibilityState !== 'visible' && timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    if (document.visibilityState === 'visible') advance();
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [seen, n, gap]);
  return active;
}

function Path({ steps, active = -1, marker }: { steps: readonly string[]; active?: number; marker?: boolean }) {
  return <div className="relative">
    {marker && <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-1/2 z-0 hidden h-0 sm:block"><span className="absolute inset-x-0 top-0 h-0.5 -translate-y-1/2 bg-heritage-turquoise/40" /></div>}
    {marker && <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-1/2 z-20 hidden h-0 sm:block"><span className="cb-travel absolute top-0 h-3 w-3 -translate-y-1/2 rounded-full bg-heritage-turquoise-deep ring-2 ring-white" /></div>}
  <ol className="relative z-10 flex flex-col gap-2 sm:flex-row sm:items-stretch">
    {steps.map((s, i) => <li key={s} className="flex flex-1 flex-col items-stretch gap-2 sm:flex-row sm:items-center">
      <span className={`flex min-h-11 flex-1 items-center justify-center rounded-lg border px-3 py-2 text-center text-sm transition-colors duration-200 ${active >= i ? 'border-heritage-turquoise-deep bg-heritage-turquoise-light font-semibold text-heritage-turquoise-deep' : 'border-heritage-sand bg-white text-gray-800'}`}>{s}</span>
      {i < steps.length - 1 && <span aria-hidden="true" className="self-center text-heritage-turquoise-deep"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>}
    </li>)}
  </ol>
  </div>;
}

/* ------------------------------------------------------------------ Genel Bakış */

const SOURCES = [
  { id: 'urun', label: 'Ürün sorusu', q: 'Bu rafın ölçüsü nedir?', steps: ['Bu rafın ölçüsü nedir?', 'Ürün açıklaması', 'Kaynağa göre yanıt'], text: 'Ürün sorusu onaylı ürün açıklamasına bakılarak yanıtlanır.' },
  { id: 'siparis', label: 'Sipariş sorusu', q: 'Siparişim nerede?', steps: ['Siparişim nerede?', 'Müşteri doğrulaması', 'Yetkili sorgulama'], text: 'Sipariş sorusu için önce müşteri doğrulanır, ardından yetkili bir sorgulama yapılır.' },
  { id: 'destek', label: 'Destek talebi', q: 'Bir parçayı bulamadım.', steps: ['Bir parçayı bulamadım.', 'Talebi anla', 'Ekibe aktar'], text: 'Destek talebi anlaşılır ve ekibe aktarılacak biçimde hazırlanır.' },
] as const;

export function SourceChooserDemo() {
  const [id, setId] = useState<(typeof SOURCES)[number]['id']>('urun');
  const [touched, setTouched] = useState(false);
  const [ref, seen] = useInViewOnce<HTMLDivElement>();
  const intro = useIntroHighlight(seen && !touched, 3, 600);
  const cur = SOURCES.find((s) => s.id === id)!;
  return <Frame title="Soruya göre kaynak seçimi" note="Etiketler örnek davranıştır; gerçek bir sipariş veya destek işlemi yapılmaz.">
    <div ref={ref}>
      <Choices label="Örnek soru türü" options={SOURCES} value={id} onChange={(v) => { setTouched(true); setId(v); }} />
      <div key={id} className="cb-fade mt-4"><Path steps={cur.steps} active={touched ? -1 : intro} /></div>
      <p className="mt-3 text-sm leading-6 text-gray-700" aria-live="polite">{cur.text}</p>
      <ul className="mt-4 grid gap-2 text-sm leading-6 text-gray-700 sm:grid-cols-3" aria-label="Tüm örnek soru yolları">
        {SOURCES.map((source) => <li key={source.id} className="rounded-lg border border-heritage-sand bg-white p-3"><span className="font-semibold text-gray-900">{source.label}:</span> {source.text}</li>)}
      </ul>
    </div>
  </Frame>;
}

export function MissingInfoDemo() {
  const [has, setHas] = useState<'var' | 'yok'>('var');
  const opts = [{ id: 'var', label: 'Kaynakta var' }, { id: 'yok', label: 'Kaynakta yok' }] as const;
  const steps = has === 'var' ? ['Ürün bilgisi bulundu', 'Yanıtı hazırla'] : ['Bilgi bulunamadı', 'Açıklama iste / destek yolu sun'];
  return <Frame title="Kaynakta bilgi olup olmadığına göre akış" note="Temsili kontrol akışı; doğruluk garantisi değildir.">
    <Choices label="Örnek durum" options={opts} value={has} onChange={setHas} />
    <div key={has} className="cb-fade mt-4"><Path steps={steps} /></div>
  </Frame>;
}

/* ------------------------------------------------------------------ Özellikler */

const AUTH = [
  { t: 'Bilgi oku', d: 'Mağazadaki açıklama ve ürün bağlantılarından yanıt vermek.', r: 'Onaylı ürün kaynağı' },
  { t: 'Sipariş sorgula', d: 'Müşterinin kendi sipariş bilgisine ulaşmak.', r: 'Müşteri doğrulaması ve erişim' },
  { t: 'Talep oluştur', d: 'Destek talebini ekibe iletilecek biçimde kaydetmek.', r: 'Kayıt bağlantısı ve sonuç kontrolü' },
] as const;

export function AuthorityCardsDemo() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return <Frame title="Kapsama göre seçenekler" badge="Temsili örnek" note="Bu görsel bir yetkilendirme sağlamaz; erişim kuralları proje kapsamında ayrıca tasarlanır. Kartlar birbirinden bağımsızdır.">
    <ul className="grid gap-3 md:grid-cols-3">
      {AUTH.map((a, i) => <li key={a.t} className="flex flex-col rounded-xl border border-heritage-sand bg-white p-4">
        <h4 className="font-semibold text-gray-900">{a.t}</h4>
        <p className="mt-1 text-sm leading-6 text-gray-700">{a.d}</p>
        <button type="button" aria-expanded={!!open[a.t]} aria-controls={`cb-auth-${i}`} onClick={() => setOpen((o) => ({ ...o, [a.t]: !o[a.t] }))} className={`mt-3 self-start ${btn(!!open[a.t])}`}>{open[a.t] ? 'Gereksinimi gizle' : 'Örnek gereksinimi göster'}</button>
        <p id={`cb-auth-${i}`} hidden={!open[a.t]} className="cb-fade mt-3 rounded-lg bg-heritage-turquoise-light/60 px-3 py-2 text-sm text-heritage-turquoise-deep"><span className="font-semibold">Örnek gereksinim:</span> {a.r}</p>
      </li>)}
    </ul>
  </Frame>;
}

const SUPPORT = [
  { id: 'on', label: 'Ekip çevrimiçi', steps: ['Aktarım isteği', 'Temsilciye yönlendirme'], text: 'Temsilci uygunsa konuşma, müşterinin talebi özetlenmiş biçimde ekibe yönlendirilir.' },
  { id: 'off', label: 'Ekip çevrimdışı', steps: ['Geri dönüş talebi', 'Kayıt sonucu kontrolü'], text: 'Ekip çevrimdışıysa geri dönüş talebi alınır ve kaydın açılıp açılmadığı kontrol edilir.' },
  { id: 'fail', label: 'Kayıt başarısız', steps: ['Kayıt açılamadı', 'Alternatif iletişim yolunu göster'], text: 'Kayıt açılamazsa müşteriye bağlantı kurulmuş gibi gösterilmez; işletmenin belirlediği alternatif iletişim yolu sunulur.' },
] as const;

export function SupportStateDemo() {
  const [id, setId] = useState<(typeof SUPPORT)[number]['id']>('on');
  const cur = SUPPORT.find((s) => s.id === id)!;
  return <Frame title="Canlı desteğe aktarım durumları" note="Gerçek bir çevrimiçi durum veya iletişim adresi göstermez; senaryolar örnek davranıştır.">
    <Choices label="Destek durumu" options={SUPPORT} value={id} onChange={setId} />
    <div key={id} className="cb-fade mt-4"><Path steps={cur.steps} /></div>
    <p className="mt-3 text-sm leading-6 text-gray-700" aria-live="polite">{cur.text}</p>
    <ul className="mt-4 grid gap-2 text-sm leading-6 text-gray-700 sm:grid-cols-3" aria-label="Tüm destek durumu örnekleri">
      {SUPPORT.map((state) => <li key={state.id} className="rounded-lg border border-heritage-sand bg-white p-3"><span className="font-semibold text-gray-900">{state.label}:</span> {state.text}</li>)}
    </ul>
  </Frame>;
}

/* ------------------------------------------------------------------ Teknolojiler */

const PATHS = {
  urun: { label: 'Ürün', steps: ['Ürün sorusu', 'İçerik kaynağı', 'Yanıt'], text: 'Ürün sorusu: içerik kaynağından bilgi alınır ve yanıt hazırlanır.' },
  siparis: { label: 'Sipariş', steps: ['Sipariş sorusu', 'Erişim kontrolü', 'Sipariş kaynağı', 'Yanıt'], text: 'Sipariş sorusu: önce erişim kontrolü yapılır, sonra sipariş kaynağından bilgi alınır.' },
} as const;

export function DataPathsDemo() {
  const [id, setId] = useState<'urun' | 'siparis'>('urun');
  return <Frame title="Örnek mimari" badge="Örnek mimari" note="Sipariş bilgisi için müşteriye uygun erişim kontrolü gerekir. Gösterim belirli bir sağlayıcı veya kurulmuş bir sistem anlamına gelmez.">
    <Choices label="Örnek yol" options={[{ id: 'urun', label: 'Ürün' }, { id: 'siparis', label: 'Sipariş' }] as const} value={id} onChange={setId} />
    <div className="mt-4 grid gap-3">
      {(Object.keys(PATHS) as (keyof typeof PATHS)[]).map((k) => {
        const p = PATHS[k]; const on = k === id;
        return <div key={k} className={`rounded-xl bg-white p-4 transition-colors duration-200 ${on ? 'border-[3px] border-heritage-turquoise-deep' : 'border border-heritage-sand'}`}>
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">{p.label} yolu{on && <span className="rounded-full bg-heritage-turquoise-deep px-2 py-0.5 text-xs font-semibold text-white">Seçili</span>}</p>
          <Path key={on ? id : 'off'} steps={p.steps} marker={on} />
          <p className="mt-3 text-sm leading-6 text-gray-700">{p.text}</p>
        </div>;
      })}
    </div>
  </Frame>;
}

const TESTS = [
  { t: 'Eksik soru', e: 'Beklenen davranış: eksik bilgiyi tahmin etmek yerine açıklama istemek.' },
  { t: 'Eski kaynak', e: 'Beklenen davranış: yanıt vermeden önce geçerli kaynağı kontrol etmek.' },
  { t: 'Erişim reddi', e: 'Beklenen davranış: yetkisiz bilgiyi göstermemek.' },
  { t: 'Bağlantı hatası', e: 'Beklenen davranış: alternatif destek yolu sunmak.' },
] as const;

export function TestReviewDemo() {
  const [i, setI] = useState(0);
  return <Frame title="Temsili test satırları" badge="İnceleme örneği" note="Bu bir gerçek test raporu değil, inceleme örneğidir; başarı oranı veya geçmiş sonuç içermez.">
    <ul className="grid gap-2 sm:grid-cols-2">
      {TESTS.map((r, k) => <li key={r.t} className={`rounded-xl border p-3 transition-colors duration-200 ${i === k ? 'border-heritage-turquoise-deep bg-heritage-turquoise-light/60' : 'border-heritage-sand bg-white'}`}>
        <button type="button" aria-pressed={i === k} aria-controls={`cb-test-${k}`} onClick={() => setI(k)} className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-lg text-left text-sm font-semibold text-gray-900 ${focus}`}>
          <span>{r.t}</span><span className="rounded-full border border-heritage-sand bg-white px-2 py-0.5 text-xs font-medium text-gray-600">Kontrol noktası</span>
        </button>
        <p id={`cb-test-${k}`} hidden={i !== k} className="cb-fade mt-2 text-sm leading-6 text-gray-700">{r.e}</p>
      </li>)}
    </ul>
  </Frame>;
}

/* ------------------------------------------------------------------ Süreç */

const STAGES = [
  { t: 'Kapsam', o: 'İlk görev', d: 'İlk sürümde ele alınacak görev ve ekipte kalacak talepler yazılı olarak belirlenir.' },
  { t: 'Hazırlık', o: 'Onaylı kaynaklar', d: 'Kullanılacak içerikler, geçerli sürümler ve içerik onayını verecek kişi belirlenir.' },
  { t: 'Geliştirme', o: 'İlk uygulama', d: 'Konuşma akışları ve kapsamdaki bağlantılar örnek sorularla çalışan ilk sürümde birleştirilir.' },
  { t: 'Test', o: 'Kabul bulguları', d: 'Örnek sorular ve hata durumlarıyla yapılan kontroller bulgular olarak kayda alınır.' },
  { t: 'Yayın', o: 'Ekip teslimi', d: 'Ekibin devralacağı erişimler, kurulum notları ve izleme sorumlulukları teslim edilir.' },
] as const;

export function ProcessStagesDemo() {
  const [i, setI] = useState(0);
  const [ref, seen] = useInViewOnce<HTMLDivElement>();
  const cur = STAGES[i];
  return <Frame title="Aşamalar ve çıktıları" badge="Temsili akış" note="Bu bir proje takip ekranı değildir; süre, ilerleme yüzdesi veya tamamlanma durumu göstermez.">
    <div ref={ref}>
      <div aria-hidden="true" className="mb-3 hidden h-0.5 bg-heritage-sand sm:block"><div className={`${seen ? 'cb-line' : ''} h-full w-full origin-left bg-heritage-turquoise`} /></div>
      <div role="group" aria-label="Proje aşaması" className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {STAGES.map((s, k) => <button key={s.t} type="button" aria-pressed={i === k} onClick={() => setI(k)} className={`${btn(i === k)} text-center`}>{s.t}</button>)}
      </div>
      <div key={i} className="cb-fade mt-4 rounded-xl border border-heritage-sand bg-white p-4" aria-live="polite">
        <p className="text-sm font-semibold text-heritage-turquoise-deep">Çıktı: {cur.o}</p>
        <p className="mt-1 text-sm leading-6 text-gray-700">{cur.d}</p>
      </div>
    </div>
  </Frame>;
}

export function ReleaseDecisionDemo() {
  const [id, setId] = useState<'crit' | 'ok'>('crit');
  const opts = [{ id: 'crit', label: 'Kritik bulgu' }, { id: 'ok', label: 'Kontroller tamam' }] as const;
  return <Frame title="Yayın kararı" note="Gösterim otomatik onay vermez.">
    <Choices label="Kontrol sonucu" options={opts} value={id} onChange={setId} />
    <div key={id} className="cb-fade mt-4 rounded-xl border border-heritage-sand bg-white p-4" aria-live="polite">
      {id === 'crit'
        ? <><p className="flex items-center gap-2 text-sm font-semibold text-gray-900"><span aria-hidden="true" className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-700">!</span>Kritik bulgu var — yayın bekletilir</p><div className="mt-3"><Path steps={['Düzeltme', 'Yeniden test']} /></div></>
        : <><p className="flex items-center gap-2 text-sm font-semibold text-gray-900"><span aria-hidden="true" className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">✓</span>Kontroller tamam</p><div className="mt-3"><Path steps={['Yayın kararı', 'Kontrollü başlangıç']} /></div><p className="mt-3 text-sm text-gray-700">Kararlaştırılan ölçütlerle birlikte değerlendirilir.</p></>}
    </div>
  </Frame>;
}

/* ------------------------------------------------------------------ Portföy */

type Bubble = { who: 'Müşteri' | 'Asistan' | 'Adım'; text: string };
const SCENARIOS: Record<'urun' | 'siparis' | 'parca', { title: string; bubbles: Bubble[]; check: string; result: string }> = {
  urun: { title: 'Ürün sorusu', bubbles: [{ who: 'Müşteri', text: 'Küçük raf sığar mı?' }, { who: 'Asistan', text: 'Hangi model ve alan ölçüsü?' }, { who: 'Adım', text: 'Bilgiyi netleştir' }], check: 'Eksik bilgi', result: 'Ölçü kaynağını kontrol et' },
  siparis: { title: 'Sipariş sorusu', bubbles: [{ who: 'Müşteri', text: 'Paketim nerede?' }, { who: 'Asistan', text: 'Müşteriyi doğrula' }, { who: 'Adım', text: 'Yetkili kayıt sorgusu' }], check: 'Bağlantı yok', result: 'Sorgu tamamlanamadı; destek yolunu göster' },
  parca: { title: 'Eksik parça', bubbles: [{ who: 'Müşteri', text: 'Bağlantı parçası eksik.' }, { who: 'Asistan', text: 'Gerekli bilgileri al' }, { who: 'Adım', text: 'Destek kaydı' }], check: 'Ekip çevrimdışı', result: 'Geri dönüş talebi' },
};

export function ScenarioChatDemo({ scenario }: { scenario: keyof typeof SCENARIOS }) {
  const s = SCENARIOS[scenario];
  const [run, setRun] = useState(0);
  const [on, setOn] = useState(false);
  const [ref, seen] = useInViewOnce<HTMLDivElement>();
  const [armed, setArmed] = useState(false);
  useEffect(() => { if (motionOk()) setArmed(true); }, []);
  const play = armed && seen;
  return <Frame title={s.title} badge="Temsili senaryo — gerçek müşteri sonucu değildir">
    <div ref={ref}>
      <ul key={run} className="flex max-w-md flex-col gap-2">
        {s.bubbles.map((b, i) => <li key={b.text} style={play ? { animationDelay: `${i * 450}ms` } : undefined} className={`${play ? 'cb-pop' : armed ? 'opacity-0' : ''} max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-6 ${b.who === 'Müşteri' ? 'self-start bg-white text-gray-800 ring-1 ring-heritage-sand' : b.who === 'Asistan' ? 'self-end bg-heritage-turquoise-deep text-white' : 'self-center border border-dashed border-heritage-turquoise bg-heritage-turquoise-light/60 text-heritage-turquoise-deep'}`}><span className="sr-only">{b.who}: </span>{b.text}</li>)}
      </ul>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <button type="button" aria-pressed={on} onClick={() => setOn((v) => !v)} className={btn(on)}>Kontrol: {s.check}</button>
        <button type="button" onClick={() => { setRun((r) => r + 1); setArmed(true); }} className={btn(false)}>Yeniden göster</button>
      </div>
      {on && <p className="cb-fade mt-3 rounded-lg border border-heritage-sand bg-white px-3 py-2 text-sm text-gray-800" aria-live="polite"><span className="font-semibold">{s.check}:</span> {s.result}</p>}
    </div>
  </Frame>;
}

/* ------------------------------------------------------------------ Fiyatlandırma */

const COSTS = [
  { t: 'İlk kurulum', d: 'Kapsam ve geliştirme çalışmaları.', m: 'Kapsam belirleme, bilgi hazırlığı, konuşma akışı ve kararlaştırılan bağlantıların geliştirilmesi.' },
  { t: 'Servis kullanımı', d: 'Seçilen harici hizmetler.', m: 'Seçilen model, barındırma ve harici servis kullanımı; sağlayıcı koşullarına göre ayrıca değerlendirilir.' },
  { t: 'Bakım', d: 'Kararlaştırılan destek işleri.', m: 'Kararlaştırılan içerik güncelleme, izleme ve düzeltme çalışmaları.' },
] as const;

export function CostItemsDemo() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [ref, seen] = useInViewOnce<HTMLDivElement>();
  const [armed, setArmed] = useState(false);
  useEffect(() => { if (motionOk()) setArmed(true); }, []);
  return <Frame title="Giderleri ayırma" badge="Bilgi kartları" note="Kartlar satış paketi değildir ve bir toplam fiyata bağlanmaz.">
    <div ref={ref}><ul className="grid gap-3 md:grid-cols-3">
      {COSTS.map((c, i) => <li key={c.t} style={seen ? { animationDelay: `${i * 100}ms` } : undefined} className={`${seen ? 'cb-rise' : armed ? 'opacity-0' : ''} flex flex-col rounded-xl border border-heritage-sand bg-white p-4`}>
        <h4 className="font-semibold text-gray-900">{c.t}</h4>
        <p className="mt-1 text-sm leading-6 text-gray-700">{c.d}</p>
        <button type="button" aria-expanded={!!open[c.t]} aria-controls={`cb-cost-${i}`} onClick={() => setOpen((o) => ({ ...o, [c.t]: !o[c.t] }))} className={`mt-3 self-start ${btn(!!open[c.t])}`}>{open[c.t] ? 'Kapsamı gizle' : 'Kapsamı göster'}</button>
        <p id={`cb-cost-${i}`} hidden={!open[c.t]} className="cb-fade mt-3 text-sm leading-6 text-gray-700">{c.m}</p>
      </li>)}
    </ul></div>
  </Frame>;
}

export function ScopeCompareDemo() {
  const [id, setId] = useState<'a' | 'b'>('a');
  const base = ['Bilgi hazırlığı', 'Yanıt akışı'];
  const extra = ['Yetkili sorgu', 'Bağlantı testi'];
  return <Frame title="İki kapsamın farkı" badge="Kapsam karşılaştırması" note="Kapsam karşılaştırmasıdır; fiyat teklifi değildir.">
    <Choices label="Kapsam seçeneği" options={[{ id: 'a', label: 'İçerik yanıtları' }, { id: 'b', label: 'İçerik + sipariş' }] as const} value={id} onChange={setId} />
    <ul className="mt-4 flex flex-wrap gap-2" aria-live="polite">
      {base.map((t) => <li key={t} className="rounded-full border border-heritage-sand bg-white px-3 py-1.5 text-sm text-gray-800">{t}</li>)}
      {id === 'b' && extra.map((t) => <li key={t} className="cb-fade rounded-full border border-heritage-turquoise bg-heritage-turquoise-light/60 px-3 py-1.5 text-sm font-medium text-heritage-turquoise-deep">{t}</li>)}
    </ul>
  </Frame>;
}
