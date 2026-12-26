'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

// Seven small "Temsili örnek" demonstrations for the İş Akışı Otomasyonu pages (WF-01..07).
// Local sample data only: no network calls, no forms, no analytics events. 01–05 play once when at least half
// visible, pause when hidden, offer pause/resume/replay and keep their last frame. 06 and 07 only react to the
// visitor. Without JavaScript or with reduced motion the final state is shown as plain readable content.

const TEAL = 'text-[#095D5C]';

/* ---------------------------------------------------------------- player */

export function usePlayer(durations: number[]) {
  const last = durations.length - 1;
  const [step, setStep] = useState(last); // server + no-JS: final state
  const [armed, setArmed] = useState(false); // client, motion allowed
  const [visible, setVisible] = useState(false);
  const [tabOn, setTabOn] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setArmed(true);
    setStep(0);
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el || !armed || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting && e.intersectionRatio >= 0.5), { threshold: [0, 0.5, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, [armed]);
  useEffect(() => {
    const on = () => setTabOn(!document.hidden);
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, []);
  useEffect(() => { if (armed && visible) setStarted(true); }, [armed, visible]);

  const done = step >= last;
  const running = armed && started && visible && tabOn && !userPaused && !done;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setStep((s) => Math.min(s + 1, last)), durations[step]);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, step]);

  const replay = useCallback(() => { setUserPaused(false); setStarted(true); setStep(0); }, []);
  return { ref, step, armed, running, done, userPaused, pause: () => setUserPaused(true), resume: () => setUserPaused(false), replay };
}
export type Player = ReturnType<typeof usePlayer>;

export const btn = 'inline-flex min-h-9 items-center rounded-md border border-heritage-sand bg-white px-3 text-xs font-semibold text-gray-800 hover:border-[#0E7C7B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7C7B]';

function Controls({ p }: { p: Player }) {
  if (!p.armed) return null;
  return <div className="mt-3 flex flex-wrap gap-2">
    {!p.done && (p.userPaused || !p.running
      ? <button type="button" className={btn} onClick={p.resume} aria-label="Gösterimi sürdür">Devam et</button>
      : <button type="button" className={btn} onClick={p.pause} aria-label="Gösterimi duraklat">Duraklat</button>)}
    <button type="button" className={btn} onClick={p.replay} aria-label="Gösterimi baştan oynat">Yeniden oynat</button>
  </div>;
}

export function Tracker({ labels, step }: { labels: string[]; step: number }) {
  return <ol aria-hidden="true" className="mb-3 flex items-center">
    {labels.map((l, i) => <li key={l} className="flex min-w-0 flex-1 items-center last:flex-none">
      <span className="flex flex-col items-center gap-1">
        <span className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-semibold transition-colors duration-300 motion-reduce:transition-none ${i <= step ? 'border-[#0F7C7B] bg-[#0F7C7B] text-white' : 'border-gray-300 bg-white text-gray-500'}`}>{i + 1}</span>
        <span className={`max-w-[4.5rem] truncate text-[10px] ${i <= step ? 'font-semibold text-[#095D5C]' : 'text-gray-500'}`}>{l}</span>
      </span>
      {i < labels.length - 1 && <span className={`mx-1 mb-4 h-0.5 flex-1 rounded transition-colors duration-300 motion-reduce:transition-none ${i < step ? 'bg-[#0F7C7B]' : 'bg-gray-200'}`} />}
    </li>)}
  </ol>;
}

export function Frame({ id, title, summary, children, controls, innerRef, tracker }: { id: string; title: string; summary: string; children: ReactNode; controls?: ReactNode; innerRef?: React.Ref<HTMLElement>; tracker?: ReactNode }) {
  return <figure ref={innerRef} data-wf-demo={id} className="not-prose mx-auto my-8 w-full max-w-[560px] rounded-2xl border border-heritage-sand bg-[#F9FAFB] p-4 text-[#101828] sm:p-5">
    <figcaption className="mb-3 flex flex-wrap items-center gap-2"><span className="rounded-full border border-[#0F7C7B]/40 bg-white px-3 py-1 text-xs font-semibold text-[#095D5C]">Temsili örnek</span><span className="text-sm font-semibold">{title}</span></figcaption>
    {tracker}
    <div className="min-h-[220px] sm:min-h-[260px]">{children}</div>
    {controls}
    <p className="mt-3 border-t border-heritage-sand pt-3 text-xs leading-5 text-gray-700"><span className="font-semibold">Özet: </span>{summary}</p>
  </figure>;
}

/* ---------------------------------------------------------------- bits */

type RowState = 'done' | 'wait' | 'idle' | 'stop';
const Mark = ({ s }: { s: RowState }) => {
  const c = s === 'done' ? 'text-[#0F7C7B]' : s === 'stop' ? 'text-[#B42318]' : 'text-gray-500';
  return <svg aria-hidden="true" viewBox="0 0 20 20" className={`mt-0.5 h-5 w-5 shrink-0 ${c}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {s === 'done' && <><circle cx="10" cy="10" r="8" /><path d="M6.5 10.2l2.4 2.4 4.6-5" /></>}
    {s === 'wait' && <><circle cx="10" cy="10" r="8" /><path d="M10 5.5V10l3 2" /></>}
    {s === 'stop' && <><circle cx="10" cy="10" r="8" /><path d="M7 7l6 6M13 7l-6 6" /></>}
    {s === 'idle' && <circle cx="10" cy="10" r="8" strokeDasharray="2 3" />}
  </svg>;
};
const sr = (s: RowState) => (s === 'done' ? 'Tamamlandı: ' : s === 'wait' ? 'Bekliyor: ' : s === 'stop' ? 'Kapalı: ' : '');
export function Row({ s, children, sub }: { s: RowState; children: ReactNode; sub?: ReactNode }) {
  return <div className="wf-in flex items-start gap-2 rounded-lg border border-heritage-sand bg-white px-3 py-2 text-sm"><Mark s={s} /><span className="leading-snug"><span className="sr-only">{sr(s)}</span><span className="font-medium">{children}</span>{sub && <span className="block text-xs text-gray-600">{sub}</span>}</span></div>;
}
export const show = (step: number, at: number) => step >= at;

/* ---------------------------------------------------------------- 01 */

export function WfOrderReceipt() {
  const p = usePlayer([2000, 2000, 2000, 3000]);
  const s = p.step;
  return <Frame id="01" innerRef={p.ref} tracker={<Tracker labels={['Ödeme','Adres','Takip no','Bildirim']} step={s} />} title="Siparişten takip bağlantısına" summary="Ödeme ve adres kontrolünden sonra takip numarası mağazaya kaydedildi ve bağlantı müşteriye iletildi." controls={<Controls p={p} />}>
    <div className="rounded-xl border border-heritage-sand bg-white p-3">
      <p className="border-b border-heritage-sand pb-2 text-sm font-semibold">Sipariş #10482</p>
      <div className="mt-3 space-y-2 border-l-2 border-[#0F7C7B]/40 pl-3">
        <Row s="done">Ödeme alındı</Row>
        {s < 1 ? <Row s="wait">Adres kontrol ediliyor</Row> : <Row s="done">Adres doğrulandı</Row>}
        {show(s, 1) && <Row s="done">Kargo kaydı oluşturuldu</Row>}
      </div>
      <div className="mt-3 rounded-lg bg-[#F9FAFB] px-3 py-2 text-sm"><span className="text-xs text-gray-600">Mağaza kaydı</span><br /><span>Takip no · </span>{show(s, 2) ? <span className="wf-in font-semibold">TR10482</span> : <span className="text-gray-500">—</span>}</div>
      {show(s, 3) && <div className="mt-3"><Row s="done">Takip bağlantısı müşteriye iletildi</Row></div>}
    </div>
  </Frame>;
}

/* ---------------------------------------------------------------- 02 */

export function WfRecordMatch() {
  const p = usePlayer([2000, 2000, 3000]);
  const s = p.step;
  const ul = (on: boolean) => on ? 'underline decoration-[#0F7C7B] decoration-2 underline-offset-4' : '';
  return <Frame id="02" innerRef={p.ref} tracker={<Tracker labels={['Talep','Eşleşme','Yönlendirme']} step={s} />} title="İki kayıt eşleşmediğinde" summary="Telefon ve e-posta farklı kayıtlarla eşleşti. Kayıtlar birleştirilmeden satış ekibine yönlendirildi." controls={<Controls p={p} />}>
    <p className="mb-2 text-sm font-semibold">Yeni teklif talebi</p>
    <div className="grid gap-2 sm:grid-cols-2">
      <div className="rounded-xl border border-heritage-sand bg-white p-3 text-sm"><span className="text-xs text-gray-600">Telefon eşleşmesi</span><br /><span className={`font-semibold ${ul(show(s, 1))}`}>M-17</span>{show(s, 2) && <p className="wf-in mt-2 text-xs text-gray-700">Ayrı kart olarak korunuyor.</p>}</div>
      <div className="rounded-xl border border-heritage-sand bg-white p-3 text-sm"><span className="text-xs text-gray-600">E-posta eşleşmesi</span><br /><span className={`font-semibold ${ul(show(s, 1))}`}>M-42</span>{show(s, 2) && <p className="wf-in mt-2 text-xs text-gray-700">Ayrı kart olarak korunuyor.</p>}</div>
    </div>
    <div className="mt-3 space-y-2">
      {show(s, 1) && <Row s="wait">İki farklı müşteri kaydı bulundu</Row>}
      {show(s, 2) && <><Row s="done">Satış ekibine görev atandı</Row><Row s="wait" sub="Sistem kendiliğinden seçim yapmaz.">Doğru müşteri kartını seçin</Row></>}
    </div>
  </Frame>;
}

/* ---------------------------------------------------------------- 03 */

export function WfPartialReturn() {
  const p = usePlayer([2000, 2000, 2000, 3000]);
  const s = p.step;
  return <Frame id="03" innerRef={p.ref} tracker={<Tracker labels={['İade','Webhook','API','Kayıt']} step={s} />} title="n8n ile kısmi iade" summary="Üç üründen yalnızca defterin stok kaydı değişti. İade tutarı muhasebe onayını bekliyor." controls={<Controls p={p} />}>
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl border border-heritage-sand bg-white p-3 text-sm">
        <p className="mb-2 font-semibold">Sipariş #10483</p>
        <ul className="space-y-1.5">
          {['Kupa', 'Defter', 'Kalem'].map((n) => <li key={n} className="flex items-center justify-between rounded-md bg-[#F9FAFB] px-2 py-1.5"><span>{n}</span>{n === 'Defter' && show(s, 0) && <span className="wf-in rounded-full bg-[#FFF3D6] px-2 py-0.5 text-xs font-semibold text-[#7A4B00]">İade talebi</span>}</li>)}
        </ul>
      </div>
      <div className="rounded-xl border border-[#0F7C7B]/40 bg-white p-3 text-sm">
        <p className={`mb-2 font-semibold ${TEAL}`}>n8n · İade kontrolü</p>
        <div className="space-y-1.5">
          {show(s, 1) && <Row s="done" sub="İade #R-3301">Webhook · Talep alındı</Row>}
          {show(s, 2) && <Row s="done" sub="Yeniden satışa uygun">API · Ürün doğrulandı</Row>}
          {show(s, 3) && <><Row s="done">Defter · Stok güncellendi</Row><Row s="wait">Tutar muhasebe onayında</Row></>}
          {!show(s, 1) && <p className="text-xs text-gray-600">Talep bekleniyor…</p>}
        </div>
      </div>
    </div>
  </Frame>;
}

/* ---------------------------------------------------------------- 04 */

export function WfVersionApproval() {
  const p = usePlayer([2000, 3000, 2000, 3000]);
  const s = p.step;
  const v1Closed = show(s, 1);
  return <Frame id="04" innerRef={p.ref} tracker={<Tracker labels={['Sürüm 1','Sürüm 2','Onay bekler','Onaylandı']} step={s} />} title="Teklif değişince eski onay geçersiz kalır" summary="500 adetlik sürüm kapatıldı. Yönetici 750 adetlik yeni sürümü onayladı." controls={<Controls p={p} />}>
    <div className="space-y-2">
      <div className={`rounded-xl border bg-white p-3 text-sm ${v1Closed ? 'border-dashed border-heritage-sand opacity-80' : 'border-[#0F7C7B]/50'}`}>
        <p className="font-semibold">T-2048 · Sürüm 1 · 500 adet</p>
        <p className="mt-1 text-xs text-gray-700">{v1Closed ? 'Eski sürüm · Gönderime kapalı' : 'Onaylandı'}</p>
      </div>
      {show(s, 1) && <div className="wf-in rounded-xl border border-heritage-sand bg-white p-3 text-sm">
        <p className="font-semibold">T-2048 · Sürüm 2 · 750 adet</p>
        <p className="mt-1 text-xs text-gray-700">{show(s, 3) ? 'Gönderime hazır' : 'Henüz gönderilemez'}</p>
      </div>}
      {show(s, 2) && !show(s, 3) && <Row s="wait">Yönetici onayı bekleniyor</Row>}
      {show(s, 3) && <Row s="done">Yönetici 2. sürümü onayladı</Row>}
    </div>
  </Frame>;
}

/* ---------------------------------------------------------------- 05 */

export function WfCarrierCheck() {
  const p = usePlayer([3000, 3000, 2000, 3000]);
  const s = p.step;
  return <Frame id="05" innerRef={p.ref} tracker={<Tracker labels={['Etiket','Kontrol','Taşıyıcı','Bildirim']} step={s} />} title="Etiketi var, taşıyıcı kaydı yok" summary="Müşteriye yalnızca taşıyıcının teslim alma kaydı geldikten sonra haber verildi." controls={<Controls p={p} />}>
    <div className="grid gap-2 sm:grid-cols-2">
      <div className="rounded-xl border border-heritage-sand bg-white p-3 text-sm">
        <p className="mb-2 text-xs font-semibold text-gray-600">14.10 · Depo</p>
        <Row s="done">Etiket basıldı</Row>
        {show(s, 1) && <div className="mt-2 space-y-2 wf-in"><p className="text-xs font-semibold text-gray-600">17.00 · Planlanan alım saati geçti</p><Row s="wait">Depo kontrolü istendi</Row></div>}
      </div>
      <div className="rounded-xl border border-heritage-sand bg-white p-3 text-sm">
        <p className="mb-2 text-xs font-semibold text-gray-600">Taşıyıcı</p>
        {!show(s, 2) ? <Row s="stop">Teslim alma kaydı yok</Row> : <div className="wf-in space-y-2"><p className="text-xs font-semibold text-gray-600">17.15</p><Row s="done">Taşıyıcı teslim aldı</Row></div>}
      </div>
    </div>
    <div className="mt-2 rounded-xl border border-heritage-sand bg-white p-3 text-sm">
      <p className="mb-1 text-xs font-semibold text-gray-600">Müşteri bildirimi</p>
      {show(s, 3) ? <Row s="done">Paketiniz yola çıktı</Row> : <Row s="idle">Henüz gönderilmedi</Row>}
    </div>
  </Frame>;
}

/* ---------------------------------------------------------------- 06 (user driven) */

const BASE_ROWS = ['Sipariş eşleştirme', 'Takip numarası aktarımı'];
const EXTRA_ROWS = ['Ürünleri depolara ayırma', 'Paket bazında takip', 'Kısmi teslimat testi'];

export function WfScopeChoice() {
  const [mounted, setMounted] = useState(false);
  const [two, setTwo] = useState(false);
  useEffect(() => setMounted(true), []);
  const list = (rows: string[], extra = false) => <ul className="space-y-1.5">{rows.map((r) => <li key={r} className="wf-in"><Row s={extra ? 'wait' : 'done'}>{r}</Row></li>)}</ul>;
  const summary = 'İki depo örneğinde ürün dağılımı, paket takibi ve kısmi teslimat için ek kontroller gerekir.';
  if (!mounted) {
    return <Frame id="06" title="Gönderim düzeniniz" summary={summary}>
      <div className="grid gap-3 sm:grid-cols-2"><div><p className="mb-2 text-sm font-semibold">Tek depo</p>{list(BASE_ROWS)}</div><div><p className="mb-2 text-sm font-semibold">İki depo</p>{list([...BASE_ROWS, ...EXTRA_ROWS])}</div></div>
      <p className="mt-3 text-xs text-gray-600">Örnek kapsam · Tutar içermez</p>
    </Frame>;
  }
  const opt = (value: boolean, label: string, id: string) => <label htmlFor={id} className={`flex min-h-11 flex-1 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors duration-200 motion-reduce:transition-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#0F7C7B] ${two === value ? 'border-[#0F7C7B] bg-white' : 'border-heritage-sand bg-[#F9FAFB]'}`}>
    <input id={id} type="radio" name="wf-depo" value={label} checked={two === value} onChange={() => setTwo(value)} className="h-4 w-4 accent-[#0F7C7B]" />{label}
  </label>;
  return <Frame id="06" title="Kapsamı değiştiren seçim" summary={summary}>
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">Gönderim düzeniniz</legend>
      <div className="flex flex-col gap-2 sm:flex-row">{opt(false, 'Tek depo', 'wf-depo-1')}{opt(true, 'İki depo', 'wf-depo-2')}</div>
    </fieldset>
    <div className="mt-3" aria-live="polite">
      {list(BASE_ROWS)}
      {two && <div className="mt-1.5">{list(EXTRA_ROWS, true)}</div>}
    </div>
    <p className="mt-3 text-xs text-gray-600">Örnek kapsam · Tutar içermez</p>
  </Frame>;
}

/* ---------------------------------------------------------------- 07 (user driven, inside an FAQ answer) */

export function WfRetryDemo() {
  const [created, setCreated] = useState(false);
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0); // 0 failed task, 1 record found, 2 assigning, 3 assigned
  const timers = useRef<number[]>([]);
  const wrap = useRef<HTMLElement | null>(null);
  const clear = useCallback(() => { timers.current.forEach(window.clearTimeout); timers.current = []; }, []);
  useEffect(() => {
    const el = wrap.current;
    let io: IntersectionObserver | undefined;
    if (el && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(([e]) => { if (!e?.isIntersecting) { clear(); setPhase((p) => (p === 3 ? 3 : 0)); } });
      io.observe(el);
    }
    return () => { io?.disconnect(); clear(); };
  }, [clear]);
  const run = () => {
    clear();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setPhase(3); setCreated(true); return; }
    setPhase(1);
    timers.current = [window.setTimeout(() => setPhase(2), 1000), window.setTimeout(() => { setPhase(3); setCreated(true); }, 2000)];
  };
  const busy = phase === 1 || phase === 2;
  return <Frame id="07" innerRef={wrap} title="Bağlantı kesildiğinde nereden devam edilir?" summary="Mevcut CRM kaydı korundu. Yalnızca eksik görev yeniden denendi.">
    <div className="space-y-2">
      <Row s="done" sub={phase >= 1 ? 'Mevcut kayıt bulundu · M-17' : undefined}>CRM kaydı oluşturuldu</Row>
      {phase === 0 && <Row s="stop">Görev atanamadı</Row>}
      {phase === 1 && <Row s="wait">Mevcut kayıt kontrol ediliyor</Row>}
      {phase === 2 && <Row s="wait">Görev atanıyor</Row>}
      {phase === 3 && <Row s="done">Görev atandı</Row>}
    </div>
    <p className="mt-3 text-sm" aria-live="polite">Sonuç: <span className="font-semibold">1 müşteri kaydı · {created ? '1 görev' : '0 görev'}</span></p>
    <button type="button" onClick={run} disabled={busy} className={`${btn} mt-3 disabled:opacity-60`}>{phase === 3 ? 'Yeniden denemeyi tekrar göster' : 'Yeniden denemeyi göster'}</button>
  </Frame>;
}
