'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { usePlayer, Frame, Row, Tracker, btn, show, type Player } from '@/components/services/workflow-demos/WorkflowDemos';

// "Temsili örnek" demonstrations for the API Entegrasyonu pages (API-01..07). Local sample data only: no network
// calls, no analytics events. 01–05 play once when at least half visible, pause when hidden, can be paused,
// resumed and replayed, and keep their last frame. 06 and the FAQ visuals only react to the visitor. Without
// JavaScript or with reduced motion the completed state is shown as plain readable content.

const AMBER = 'bg-[#FFF3D6] text-[#7A4B00]';

function Controls({ p }: { p: Player }) {
  if (!p.armed) return null;
  return <div className="mt-3 flex flex-wrap gap-2">
    {!p.done && (p.userPaused || !p.running
      ? <button type="button" className={`${btn} min-h-11`} onClick={p.resume}>Devam et</button>
      : <button type="button" className={`${btn} min-h-11`} onClick={p.pause}>Duraklat</button>)}
    <button type="button" className={`${btn} min-h-11`} onClick={p.replay}>Tekrar oynat</button>
  </div>;
}

const Chip = ({ children, tone = 'mint' }: { children: ReactNode; tone?: 'mint' | 'amber' | 'plain' }) => (
  <span className={`wf-in inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone === 'amber' ? AMBER : tone === 'mint' ? 'bg-[#E6F5F3] text-[#095D5C]' : 'bg-gray-100 text-gray-700'}`}>{children}</span>
);

const Card = ({ title, children, tone }: { title: string; children: ReactNode; tone?: 'teal' }) => (
  <div className={`rounded-xl border bg-white p-3 text-sm ${tone === 'teal' ? 'border-[#0F7C7B]/40' : 'border-heritage-sand'}`}>
    <p className={`mb-2 text-xs font-semibold ${tone === 'teal' ? 'text-[#095D5C]' : 'text-gray-600'}`}>{title}</p>{children}
  </div>
);

/* ---------------------------------------------------------------- 01 · overview */

export function ApiOrderToErp() {
  const p = usePlayer([1600, 1900, 1900, 1800, 1800]);
  const s = p.step;
  const fixed = show(s, 2);
  const sent = show(s, 3);
  const dup = show(s, 4);
  const line = s < 1 ? 'ERP · Aktarım bekliyor' : s < 2 ? 'Aktarım durdu · Ürün kodu eksik' : s < 3 ? 'Depo ekibi kodu eşleştirdi' : s < 4 ? 'ERP kaydı oluştu' : 'Tekrar bildirim · Mevcut kayıt bulundu';
  return <Frame id="api-01" innerRef={p.ref} title="Bir sipariş ERP’ye aktarılırken" summary="Eksik ürün kodu düzeltildi. Aynı bildirim ikinci kez geldiğinde ERP’de yeni sipariş açılmadı." controls={<Controls p={p} />}
    tracker={<Tracker labels={['Sipariş', 'Kontrol', 'Düzeltme', 'ERP']} step={Math.min(s, 3)} />}>
    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
      <div className="flex-1 rounded-xl border border-heritage-sand bg-white p-3 text-sm">
        <p className="border-b border-heritage-sand pb-2 text-sm font-semibold">Mağaza · Sipariş 10482</p>
        <ul className="mt-2 space-y-1.5">
          <li className="flex items-center justify-between gap-2 rounded-md bg-[#F9FAFB] px-2 py-1.5"><span>2 kutu hurma</span>{show(s, 1) && <Chip>✓ Kod tamam</Chip>}</li>
          <li className="flex items-center justify-between gap-2 rounded-md bg-[#F9FAFB] px-2 py-1.5"><span>1 hediye kutusu</span>
            {show(s, 1) && (fixed ? <Chip>✓ Kod eşleşti</Chip> : <Chip tone="amber">! Ürün kodu eksik</Chip>)}</li>
        </ul>
      </div>
      <div aria-hidden="true" className="relative mx-auto h-6 w-0.5 shrink-0 bg-gray-200 sm:h-0.5 sm:w-10">
        <span className={`absolute inset-0 origin-top bg-[#0F7C7B] transition-transform duration-[600ms] ease-out motion-reduce:transition-none sm:origin-left ${sent ? 'scale-100' : 'scale-0'}`} />
      </div>
      <div className="flex-1 rounded-xl border border-[#0F7C7B]/40 bg-white p-3 text-sm">
        <p className="border-b border-heritage-sand pb-2 text-sm font-semibold text-[#095D5C]">{sent ? 'ERP · 10482' : 'ERP'}</p>
        {sent ? <div className="mt-2 space-y-1.5"><p className="wf-in">2 ürün kalemi</p><p className="wf-in font-semibold">1 sipariş kaydı</p></div> : <p className="mt-2 text-gray-600">Kayıt yok</p>}
      </div>
    </div>
    <p className="mt-3 min-h-11 rounded-lg bg-[#E6F5F3] px-3 py-2 text-sm font-medium text-[#095D5C]">
      <span className={dup ? 'text-[#101828]' : ''}>{line}</span>{!show(s, 1) ? null : !fixed ? <span className="ml-2 text-xs text-[#7A4B00]">· Kaydı insan düzeltir</span> : null}
    </p>
  </Frame>;
}

/* ---------------------------------------------------------------- 02 · features */

function Carton({ state }: { state: 'free' | 'reserved' | 'open' }) {
  const stroke = state === 'reserved' ? '#B45309' : '#0F7C7B';
  const fill = state === 'open' ? '#E6F5F3' : state === 'reserved' ? '#FFF3D6' : '#FFFFFF';
  return <svg viewBox="0 0 32 32" aria-hidden="true" className="h-9 w-9 transition-colors duration-300 motion-reduce:transition-none">
    <path d="M5 10l11-5 11 5v13l-11 5-11-5z" fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M5 10l11 5 11-5M16 15v13" fill="none" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
    {state === 'reserved' && <g transform="translate(19 19)"><rect x="0" y="4" width="9" height="7" rx="1.5" fill="#B45309" /><path d="M2 4V2.5a2.5 2.5 0 015 0V4" fill="none" stroke="#B45309" strokeWidth="1.4" /></g>}
  </svg>;
}

export function ApiInventory() {
  const p = usePlayer([1500, 2000, 2000, 1500]);
  const s = p.step;
  const state = (i: number): 'free' | 'reserved' | 'open' => (show(s, 1) && i < 3 ? 'reserved' : show(s, 2) ? 'open' : 'free');
  const caption = s < 1 ? 'Depodaki toplam · 12 adet' : s < 2 ? 'Ayrılan · 3 adet' : s < 3 ? '12 − 3 = 9' : 'Mağazada satışa açık · 9 adet';
  return <Frame id="api-02" innerRef={p.ref} title="Mağazada kaç adet satışa açık?" summary="Depodaki 12 üründen 3’ü ayrıldı. Mağazada 9 adet satışa açık." controls={<Controls p={p} />}
    tracker={<Tracker labels={['Depo', 'Ayrılan', 'Kalan', 'Mağaza']} step={s} />}>
    <div className="rounded-xl border border-heritage-sand bg-white p-3">
      <p className="mb-2 text-xs font-semibold text-gray-600">Depo rafı · 12 koli</p>
      <div role="img" aria-label="Rafta 12 koli var. 3 tanesi ayrılmış, 9 tanesi satışa açık." className="grid grid-cols-6 justify-items-center gap-1">
        {Array.from({ length: 12 }, (_, i) => <Carton key={i} state={state(i)} />)}
      </div>
      <p className="mt-2 min-h-6 text-sm font-semibold text-[#095D5C]">{caption}</p>
    </div>
    <div className="mt-2 rounded-xl border border-[#0F7C7B]/40 bg-white p-3 text-sm">
      <p className="text-xs font-semibold text-[#095D5C]">Mağaza · Satış adedi</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{show(s, 2) ? '9' : '—'}</p>
      {show(s, 3) && <p className="wf-in mt-1 text-xs text-gray-700">Ayrılan miktar bir kez düşüldü.</p>}
    </div>
  </Frame>;
}

/* ---------------------------------------------------------------- 03 · technologies */

export function ApiWebhookRecovery() {
  const p = usePlayer([2000, 2000, 2500, 1500]);
  const s = p.step;
  const storeNow = show(s, 3) ? 'Yolda' : 'Etiket oluşturuldu';
  return <Frame id="api-03" innerRef={p.ref} title="Ulaşmayan kargo bildirimini tamamlamak" summary="Mağaza, ulaşmayan kargo bildirimini taşıyıcının sisteminden sorgulayarak tamamladı." controls={<Controls p={p} />}
    tracker={<Tracker labels={['Kayıt', 'Webhook', 'Sorgu', 'Doğrulama']} step={s} />}>
    <p className="mb-2 text-xs font-semibold text-gray-600">Gönderi TEST-102</p>
    <div className="grid gap-2 sm:grid-cols-2">
      <Card title="Kargo firması">
        <ul className="space-y-1.5">
          <li><Row s="done">Etiket oluşturuldu</Row></li>
          <li><Row s="done">Paket teslim alındı</Row></li>
          {show(s, 2) && <li><Row s="done">Yolda</Row></li>}
        </ul>
      </Card>
      <Card title="Mağaza" tone="teal">
        <Row s="done">{storeNow}</Row>
        {show(s, 3) && <p className="wf-in mt-2 text-xs text-gray-700">Paket teslim alındı bilgisi de işlendi.</p>}
      </Card>
    </div>
    <div className="mt-2 space-y-1.5 text-sm">
      {show(s, 1) && <div className="wf-in flex flex-wrap items-center gap-2"><Chip tone="amber">Webhook</Chip><span className="text-xs">→ yarıda kaldı · Bildirim ulaşmadı</span></div>}
      {show(s, 2) && <div className="wf-in flex flex-wrap items-center gap-2"><Chip>REST API ile sorgu</Chip><span className="text-xs">← Yanıt: Yolda</span></div>}
      {show(s, 3) && <p className="wf-in font-semibold text-[#095D5C]">Eksik hareket doğrulandı <span className="font-normal text-gray-700">· Müşteriye teslim edildi anlamına gelmez.</span></p>}
    </div>
  </Frame>;
}

/* ---------------------------------------------------------------- 04 · process */

export function ApiAcceptance() {
  const p = usePlayer([1000, 1800, 1800, 1800, 0]);
  const s = p.step;
  return <Frame id="api-04" innerRef={p.ref} title="Kabul testi · 10482" summary="İki bildirim sonucunda tek ERP siparişi ve tek hazırlama fişi oluştu." controls={<Controls p={p} />}
    tracker={<Tracker labels={['İlk', 'Tekrar', 'Depo', 'Sonuç']} step={Math.max(s - 1, 0)} />}>
    <div className="mb-2 flex items-center justify-between gap-2">
      <Chip tone="plain">Test ortamı</Chip>
      <p className="text-sm">ERP kayıt sayısı · <span className="text-lg font-semibold tabular-nums">{show(s, 1) ? 1 : 0}</span></p>
    </div>
    <div className="space-y-1.5">
      <Row s={show(s, 1) ? 'done' : 'idle'} sub={show(s, 1) ? 'Sipariş açıldı' : undefined}>İlk bildirim</Row>
      <Row s={show(s, 2) ? 'done' : 'idle'} sub={show(s, 2) ? 'Mevcut kayıt bulundu' : undefined}>Aynı bildirim tekrar geldi</Row>
      <Row s={show(s, 3) ? 'done' : 'idle'} sub={show(s, 3) ? '1 hazırlama fişi' : undefined}>Depo kontrolü</Row>
    </div>
    {show(s, 4) && <div className="wf-in mt-3 rounded-lg bg-[#E6F5F3] px-3 py-2 text-sm"><p className="font-semibold tabular-nums text-[#095D5C]">Beklenen 1 · Gerçekleşen 1</p><p>Test sonucu uygun <span className="text-xs text-gray-700">· Simüle edilmiş test</span></p></div>}
  </Frame>;
}

/* ---------------------------------------------------------------- 05 · portfolio */

export function ApiSplitShipment() {
  const p = usePlayer([2000, 2000, 2000, 3000]);
  const s = p.step;
  return <Frame id="api-05" innerRef={p.ref} title="Sipariş 10482 · İki paket" summary="İstanbul paketi teslim edildi. Ankara paketi taşıyıcıyı beklediği için sipariş açık." controls={<Controls p={p} />}
    tracker={<Tracker labels={['Sipariş', 'P1', 'P2', 'Sonuç']} step={s} />}>
    <Card title="Sipariş ürünleri">
      <ul className="space-y-1.5">
        <li className="flex items-center justify-between gap-2 rounded-md bg-[#F9FAFB] px-2 py-1.5"><span>2 kutu hurma</span>{show(s, 1) && <Chip>→ P1</Chip>}</li>
        <li className="flex items-center justify-between gap-2 rounded-md bg-[#F9FAFB] px-2 py-1.5"><span>1 hediye kutusu</span>
          {show(s, 2) ? <Chip>→ P2</Chip> : show(s, 1) ? <Chip tone="amber">! Pakete atanmadı</Chip> : null}</li>
      </ul>
      {show(s, 1) && !show(s, 2) && <p className="wf-in mt-2 text-xs font-semibold text-[#7A4B00]">Sipariş açık</p>}
    </Card>
    <div className="mt-2 grid gap-2 sm:grid-cols-2">
      {show(s, 1) && <Card title="P1 · İstanbul · TEST-101"><div className="wf-in"><Row s="done">Teslim edildi</Row></div></Card>}
      {show(s, 2) && <Card title="P2 · Ankara · TEST-102"><div className="wf-in"><Row s="wait">Etiket oluşturuldu</Row></div></Card>}
    </div>
    {show(s, 3) && <div className="wf-in mt-3 rounded-lg bg-[#E6F5F3] px-3 py-2 text-sm"><p className="font-semibold text-[#095D5C]">2 paketten 1’i teslim edildi</p><p>İkinci paket kargoya teslim edilmeyi bekliyor.</p></div>}
  </Frame>;
}

/* ---------------------------------------------------------------- 06 · pricing (user driven) */

type Lane = { key: string; dir: string; label: string };
const SCOPES: { id: string; label: string; lanes: Lane[]; note: string }[] = [
  { id: 'a', label: 'Kargo takibi', lanes: [{ key: 'track', dir: 'ERP → Mağaza', label: 'Takip numarası' }], note: 'Yalnızca yeni gönderiler' },
  { id: 'b', label: 'Sipariş, stok ve iade', lanes: [{ key: 'order', dir: 'Mağaza → ERP', label: 'Sipariş ve iade talebi' }, { key: 'stock', dir: 'ERP → Mağaza', label: 'Stok ve gönderi bilgisi' }], note: 'Açık siparişler de kontrol edilir' },
];

export function ApiScopeChoice() {
  const [mounted, setMounted] = useState(false);
  const [pick, setPick] = useState('a');
  useEffect(() => setMounted(true), []);
  const summary = 'Takip numarası tek yönde aktarılır. Sipariş, stok ve iade işlemlerinde iki yönlü bağlantı gerekir.';
  const laneRows = (lanes: Lane[], note: string) => <>
    {lanes.map((l) => <div key={l.key} className="wf-in flex flex-wrap items-center gap-2 rounded-lg border border-heritage-sand bg-white px-3 py-2 text-sm"><span className="font-semibold text-[#095D5C]">{l.dir}</span><span>{l.label}</span></div>)}
    <p key={note} className="wf-in text-xs text-gray-700">{note}</p>
  </>;
  if (!mounted) {
    return <Frame id="api-06" title="Örnek kapsam" summary={summary}>
      <div className="grid gap-3 sm:grid-cols-2">{SCOPES.map((c) => <div key={c.id} className="space-y-2"><p className="text-sm font-semibold">{c.label}</p>{laneRows(c.lanes, c.note)}</div>)}</div>
    </Frame>;
  }
  const cur = SCOPES.find((c) => c.id === pick) ?? SCOPES[0];
  return <Frame id="api-06" title="Kapsamı değiştiren seçim" summary={summary}>
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">Örnek kapsam</legend>
      <div className="flex flex-col gap-2 sm:flex-row">
        {SCOPES.map((c) => <label key={c.id} htmlFor={`api-scope-${c.id}`} className={`flex min-h-11 flex-1 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors duration-200 motion-reduce:transition-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#0F7C7B] ${pick === c.id ? 'border-[#0F7C7B] bg-[#E6F5F3]' : 'border-heritage-sand bg-white'}`}>
          <input id={`api-scope-${c.id}`} type="radio" name="api-scope" value={c.id} checked={pick === c.id} onChange={() => setPick(c.id)} className="h-4 w-4 accent-[#0F7C7B]" />{c.label}
        </label>)}
      </div>
    </fieldset>
    <div className="mt-3 flex items-center justify-between gap-2 text-xs font-semibold text-gray-600"><span>Mağaza</span><span>ERP</span></div>
    <div className="mt-1 space-y-2" aria-live="polite">{laneRows(cur.lanes, cur.note)}</div>
  </Frame>;
}

/* ---------------------------------------------------------------- 07 · FAQ visuals (inside an answer) */

function Mini({ caption, children }: { caption: string; children: ReactNode }) {
  return <figure aria-label={caption} className="wf-in not-prose my-4 rounded-xl border border-heritage-sand bg-[#F9FAFB] p-3 text-[#101828]">
    <figcaption className="mb-2 flex flex-wrap items-center gap-2"><span className="rounded-full border border-[#0F7C7B]/40 bg-white px-2.5 py-0.5 text-xs font-semibold text-[#095D5C]">Temsili örnek</span></figcaption>
    {children}
    <p className="mt-2 text-sm font-medium">{caption}</p>
  </figure>;
}

export function ApiFaqAccess() {
  return <Mini caption="Uygunluk, gereken güncelleme sıklığına bağlıdır.">
    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
      <span className="rounded-lg border border-heritage-sand bg-white px-3 py-2 text-sm">Sağlayıcıdan erişim talebi</span>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="mx-auto h-5 w-5 shrink-0 rotate-90 text-[#0F7C7B] sm:rotate-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 12h15m-5-5l5 5-5 5" /></svg>
      <span className="rounded-lg border border-[#0F7C7B]/40 bg-[#E6F5F3] px-3 py-2 text-sm font-medium text-[#095D5C]">Alternatif · Dosya aktarımı</span>
    </div>
  </Mini>;
}

export function ApiFaqDuplicate() {
  return <Mini caption="Önce mevcut kayıt kontrol edilir.">
    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
      <div className="flex flex-1 flex-row gap-2 sm:flex-col"><span className="flex-1 rounded-lg border border-heritage-sand bg-white px-3 py-1.5 text-sm tabular-nums">Bildirim · 10482</span><span className="flex-1 rounded-lg border border-heritage-sand bg-white px-3 py-1.5 text-sm tabular-nums">Bildirim · 10482</span></div>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="mx-auto h-5 w-5 shrink-0 rotate-90 text-[#0F7C7B] sm:rotate-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 12h15m-5-5l5 5-5 5" /></svg>
      <span className="rounded-lg border border-[#0F7C7B]/40 bg-[#E6F5F3] px-3 py-2 text-sm font-semibold text-[#095D5C]">1 sipariş kaydı</span>
    </div>
  </Mini>;
}

export function ApiFaqCutover() {
  return <Mini caption="Geçiş noktası önceden belirlenir.">
    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-stretch">
      <span className="flex-1 rounded-lg border border-heritage-sand bg-white px-3 py-2 text-sm">Son elle işlenen sipariş</span>
      <span aria-hidden="true" className="mx-auto h-0.5 w-10 shrink-0 self-center bg-[#B45309] sm:h-10 sm:w-0.5" />
      <span className="flex-1 rounded-lg border border-[#0F7C7B]/40 bg-[#E6F5F3] px-3 py-2 text-sm font-medium text-[#095D5C]">İlk otomatik sipariş</span>
    </div>
  </Mini>;
}
