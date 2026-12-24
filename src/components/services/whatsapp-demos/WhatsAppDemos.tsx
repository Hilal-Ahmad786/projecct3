'use client';

import { useState } from 'react';
import { Frame, Choices } from '../chatbot-demos/ChatbotDemos';
import { Arrow, Chat, Chip, Ico, Msg, StepCard, Typing, type IconName } from './wa-ui';

// Representative, user-controlled explanations for the WhatsApp Bot service pages. Nothing here sends a message,
// reads an order or books anything. The default state of each demo is rendered on the server, so the text is
// readable without JavaScript; motion is limited to short transitions (see .wa-* in globals.css).
const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-turquoise focus-visible:ring-offset-2';
const pill = (on: boolean) => `min-h-11 rounded-lg border px-4 py-2 text-left text-sm font-semibold transition-colors ${focus} ${on ? 'border-[#095D5C] bg-[#095D5C] text-white' : 'border-heritage-sand bg-white text-gray-800 hover:border-heritage-turquoise'}`;
const live = 'mt-3 text-sm leading-6 text-gray-700';

/* ------------------------------------------------------------------ WA-01 · Genel Bakış */

const FIRST = [
  { id: 'buyuk', label: 'Bunun büyüğü var mı?', a: 'Hangi ürünü inceliyorsunuz?', icon: 'tag', note: 'Ürün belli değil; önce hangi ürünün kastedildiği netleştirilir.' },
  { id: 'siparis', label: 'Siparişim çıktı mı?', a: 'Önce siparişinizi doğrulayalım.', icon: 'lock', note: 'Sipariş bilgisi, doğrulama tamamlanmadan gösterilmez.' },
  { id: 'yanlis', label: 'Yanlış ürün geldi.', a: 'Sorunu destek ekibine iletmek için ürün bilgisini netleştirelim.', icon: 'flag', note: 'Talep, destek ekibine iletilecek biçimde hazırlanır.' },
] as const satisfies readonly { id: string; label: string; a: string; icon: IconName; note: string }[];

export function FirstStepDemo() {
  const [id, setId] = useState<(typeof FIRST)[number]['id']>('buyuk');
  const cur = FIRST.find((f) => f.id === id)!;
  return <Frame title="Müşteriniz ne sordu?" badge="Temsili örnek" note="Örnek davranıştır; gerçek mesaj, sipariş veya destek kaydı oluşmaz.">
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div>
        <Choices label="Müşteri mesajı seçin" options={FIRST} value={id} onChange={setId} />
        <p className={live} aria-live="polite">{cur.note}</p>
      </div>
      <Chat>
        <div key={`q-${id}`} className="wa-pop"><Msg side="out" ticks time="şimdi" className="-translate-y-1">{cur.label}</Msg></div>
        <div key={`a-${id}`} className="wa-pop"><Msg side="in" icon={cur.icon}>{cur.a}</Msg></div>
      </Chat>
    </div>
  </Frame>;
}

/* ------------------------------------------------------------------ WA-02 · Genel Bakış */

export function AnswerSourceDemo() {
  const [has, setHas] = useState<'var' | 'yok'>('var');
  const opts = [{ id: 'var', label: 'Kaynakta bilgi var' }, { id: 'yok', label: 'Bilgi eksik' }] as const;
  const reply = has === 'var' ? 'Hafif yağmura dayanıklı. Tamamen su geçirmez olduğu belirtilmiyor.' : 'Ürün açıklamasında bu bilgi yok. Ekibe sormak ister misiniz?';
  return <Frame title="Yanıt hangi kaynaktan gelir?" badge="Temsili ürün" note="Temsili ürün kartıdır; gerçek bir ürün veya destek talebi oluşturulmaz.">
    <Choices label="Kaynak durumu" options={opts} value={has} onChange={setHas} />
    <div className="mt-4 grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1.1fr)]">
      <div className="rounded-xl border border-heritage-sand bg-white p-4 text-sm">
        <p className="flex items-center gap-2 font-semibold text-gray-900"><Ico name="book" className="h-4 w-4 text-[#0E7C7B]" />Günlük sırt çantası</p>
        <ul className="mt-2 space-y-1.5 text-gray-700">
          <li className="rounded-md px-2 py-1">Geri dönüştürülmüş kumaş</li>
          <li className={`rounded-md px-2 py-1 transition-colors ${has === 'var' ? 'bg-[#E6F2F2] font-semibold text-[#095D5C]' : ''}`}>{has === 'var' ? '✓ ' : ''}Hafif yağmura dayanıklı</li>
          <li className="rounded-md px-2 py-1">Dizüstü bölmesi</li>
        </ul>
      </div>
      <div aria-hidden="true" className="flex h-6 items-center justify-center sm:h-auto">
        {has === 'var' ? <span key="line" className="wa-line block h-0.5 w-full bg-[#0E7C7B] max-sm:hidden" /> : <span className="block h-0.5 w-full border-t-2 border-dashed border-gray-300 max-sm:hidden" />}
        <span className="sm:hidden text-[#0E7C7B]">↓</span>
      </div>
      <Chat>
        <Msg side="out" ticks time="şimdi">Bu çanta su geçirir mi?</Msg>
        <div key={has} className="wa-pop"><Msg side="in" icon={has === 'var' ? 'check' : 'cross'}>{reply}</Msg></div>
        {has === 'yok' && <div key="chips" className="wa-pop flex gap-2"><Chip>Ekibe sor</Chip><Chip>Vazgeç</Chip></div>}
      </Chat>
    </div>
    <p className={live} aria-live="polite">{has === 'var' ? 'Yanıt, kaynaktaki satıra dayanır; kaynakta olmayan özellik eklenmez.' : 'Kaynakta bilgi olmadığında ürün özelliği tahmin edilmez; ekibe sorma seçeneği sunulur.'}</p>
  </Frame>;
}

/* ------------------------------------------------------------------ WA-03 · Özellikler */

const TASKS = [
  { id: 'malzeme', label: 'Ürün malzemesi', q: 'Bu ürün hangi malzemeden yapıldı?', r: 'Onaylı açıklamayı kontrol et', icon: 'book' },
  { id: 'stok', label: 'Güncel stok', q: 'Elinizde var mı?', r: 'Güncel veri bağlantısını sorgula', icon: 'link' },
  { id: 'belirsiz', label: 'Belirsiz ürün', q: 'Büyüğünü istiyorum.', r: 'Ürünü netleştiren soru sor', icon: 'tag' },
] as const satisfies readonly { id: string; label: string; q: string; r: string; icon: IconName }[];

export function TaskPickerDemo() {
  const [id, setId] = useState<(typeof TASKS)[number]['id']>('malzeme');
  const cur = TASKS.find((t) => t.id === id)!;
  return <Frame title="Ürün sorusu hangi göreve dönüşür?" badge="Temsili örnek" note="Açıklamalar temsilidir; gerçek müşteri verisi veya API isteği kullanılmaz.">
    <Choices label="Mesaj türü" options={TASKS} value={id} onChange={setId} />
    <div className="mt-4 grid gap-3 md:grid-cols-2">
      <Chat><div key={id} className="wa-pop"><Msg side="out" ticks time="şimdi">{cur.q}</Msg></div></Chat>
      <div key={`r-${id}`} className="wa-pop flex flex-col justify-center rounded-xl border border-[#0E7C7B]/40 bg-white p-4" aria-live="polite">
        <span className="text-xs font-semibold uppercase tracking-wide text-[#095D5C]">Botun görevi</span>
        <span className="mt-1 flex items-center gap-2 text-base font-semibold text-gray-900"><Ico name={cur.icon} className="h-5 w-5 text-[#0E7C7B]" />{cur.r}</span>
      </div>
    </div>
    <ul className="mt-4 grid gap-2 text-sm leading-6 text-gray-700 sm:grid-cols-3" aria-label="Üç görev yolu">
      {TASKS.map((t) => <li key={t.id} className="rounded-lg border border-heritage-sand bg-white p-3"><span className="font-semibold text-gray-900">{t.label}:</span> {t.r}</li>)}
    </ul>
  </Frame>;
}

/* ------------------------------------------------------------------ WA-04 · Özellikler */

export function HandoffStateDemo() {
  const [on, setOn] = useState<'musait' | 'cevrimdisi'>('musait');
  const opts = [{ id: 'musait', label: 'Ekip müsait' }, { id: 'cevrimdisi', label: 'Ekip çevrimdışı' }] as const;
  const steps = on === 'musait' ? ['Aktarım isteği', 'Temsilcinin katılımını doğrula'] : ['Geri dönüş talebi', 'Kayıt sonucunu doğrula'];
  return <Frame title="Temsilciye aktarımda sonuç kontrolü" badge="Temsili kontrol" note="Temsili kontrol adımlarıdır; gerçek bir temsilci katılmaz ve gerçek bir kayıt açılmaz.">
    <Choices label="Ekip durumu" options={opts} value={on} onChange={setOn} />
    <div className="mt-4 grid gap-3 md:grid-cols-2">
      <Chat sub={on === 'musait' ? 'Ekip müsait · temsili' : 'Ekip çevrimdışı · temsili'}>
        <Msg side="out" ticks time="şimdi">Bir temsilciyle görüşmek istiyorum.</Msg>
        <div key={on} className="wa-pop"><Msg side="in" icon="user">{on === 'musait' ? 'Talebinizi ekibe iletiyorum. Katılım doğrulanınca size haber verilecek.' : 'Ekip şu an çevrimdışı. Geri dönüş talebiniz kaydedilirse size bildirilecek.'}</Msg></div>
        {on === 'musait' && <Typing />}
      </Chat>
      <div className="rounded-xl border border-heritage-sand bg-white p-4" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#095D5C]">Kontrol adımları</p>
        <ol key={on} className="wa-pop mt-3 flex flex-col gap-2 sm:flex-row sm:items-stretch">
          <StepCard label={steps[0]} /><Arrow /><StepCard label={steps[1]} />
        </ol>
        <p className="mt-4 flex items-start gap-2 rounded-lg bg-[#E6F2F2] p-3 text-sm leading-6 text-[#095D5C]"><Ico name="clock" className="mt-0.5 h-4 w-4 shrink-0" />Sonuç doğrulanmadan “tamamlandı” mesajı gösterilmez.</p>
      </div>
    </div>
  </Frame>;
}

/* ------------------------------------------------------------------ WA-05 · Teknolojiler */

export function ConnectionPathDemo() {
  const [id, setId] = useState<'urun' | 'siparis'>('urun');
  const opts = [{ id: 'urun', label: 'Ürün açıklaması' }, { id: 'siparis', label: 'Sipariş durumu' }] as const;
  const steps = id === 'urun' ? [['Mesaj', 'user'], ['Konuşma akışı', 'link'], ['Onaylı içerik', 'book']] as const : [['Mesaj', 'user'], ['Doğrulama', 'lock'], ['Yetkili mağaza sorgusu', 'box']] as const;
  return <Frame title="Göreve göre kullanılan bağlantı" badge="Temsili sistem akışı" note="Temsili akıştır; gerçek müşteri veya sipariş verisi, canlı bağlantı ya da sağlayıcı kullanılmaz.">
    <Choices label="Görev" options={opts} value={id} onChange={setId} />
    <ol key={id} className="wa-pop mt-4 flex flex-col gap-2 sm:flex-row sm:items-stretch">
      {steps.map(([s, ic], i) => <li key={s} className="flex flex-1 flex-col gap-2 sm:flex-row"><StepCard label={s} icon={ic} />{i < steps.length - 1 && <Arrow />}</li>)}
    </ol>
    <p className={live} aria-live="polite">{id === 'urun' ? 'Kaynak bilgisiyle yanıt hazırlanır.' : 'Doğrulama ve sorgu sonucu kontrol edilir. Doğrulama, mağaza sorgusundan önce gelir.'}</p>
  </Frame>;
}

/* ------------------------------------------------------------------ WA-06 · Teknolojiler */

export function AuthorityScopeDemo() {
  const [id, setId] = useState<'oku' | 'islem'>('oku');
  const opts = [{ id: 'oku', label: 'Bilgi okuma' }, { id: 'islem', label: 'İşlem yapma' }] as const;
  const cards: [string, IconName][] = [['Gerekli kaynağa erişim', 'book'], ['Müşteriye özel veride doğrulama', 'lock']];
  if (id === 'islem') cards.push(['İşlem onayı', 'check'], ['Sonuç kontrolü', 'clock']);
  return <Frame title="Okumak ile işlem yapmak aynı yetki değildir" badge="Temsili açıklama" note="Bu bileşen gerçek bir izin ayarı değildir; yetki vermez ve veri toplamaz.">
    <Choices label="Yetki türü" options={opts} value={id} onChange={setId} />
    <ul key={id} className="mt-4 grid gap-3 sm:grid-cols-2">
      {cards.map(([c, ic]) => <li key={c} className="wa-pop flex min-h-11 items-center gap-3 rounded-xl border border-heritage-sand bg-white p-3 text-sm font-semibold text-gray-900"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E6F2F2] text-[#0E7C7B]"><Ico name={ic} /></span>{c}</li>)}
    </ul>
    <p className={live} aria-live="polite">Kapsam, mevcut sistem erişimleri incelenerek belirlenir.</p>
  </Frame>;
}

/* ------------------------------------------------------------------ WA-07 · Süreç */

const SHIP = [
  { id: 'etiket', label: 'Etiket hazır', text: 'Kargo etiketiniz hazır. Paketin taşıyıcıya teslim edildiğine dair henüz bir kayıt görünmüyor.', status: 'Paket henüz mağazada' },
  { id: 'teslim', label: 'Taşıyıcı teslim aldı', text: 'Paketiniz taşıyıcıya teslim edildi.', status: 'Paket taşıyıcıda' },
  { id: 'yok', label: 'Bağlantı yok', text: 'Kargo durumunu şu anda kontrol edemiyorum. Tekrar deneyebilir veya destek isteyebilirsiniz.', status: 'Durum okunamadı' },
] as const;

export function ShipmentStateDemo() {
  const [id, setId] = useState<(typeof SHIP)[number]['id']>('etiket');
  const cur = SHIP.find((s) => s.id === id)!;
  return <Frame title="Kargo kaydı değişince yanıt nasıl değişir?" badge="Temsili örnek" note="Temsili kayıtlardır; gerçek bir takip numarası, adres veya teslim tarihi kullanılmaz.">
    <Choices label="Kargo kaydı" options={SHIP} value={id} onChange={setId} />
    <div className="mt-4 grid gap-3 md:grid-cols-2">
      <div className="rounded-xl border border-heritage-sand bg-white p-4">
        <div className="relative flex items-center justify-between" aria-hidden="true">
          <span className="z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F2F2] text-[#095D5C]"><Ico name="box" className="h-5 w-5" /></span>
          <span className={`absolute inset-x-6 top-1/2 h-0.5 -translate-y-1/2 ${id === 'yok' ? 'border-t-2 border-dashed border-gray-300' : 'bg-[#0E7C7B]/40'}`} />
          <span className={`wa-slide absolute top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#095D5C] text-white ${id === 'etiket' ? 'left-6' : id === 'teslim' ? 'left-[calc(100%-4rem)]' : 'left-6 opacity-40'}`}><Ico name="box" className="h-4 w-4" /></span>
          <span className="z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F2F2] text-[#095D5C]"><Ico name="truck" className="h-5 w-5" /></span>
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-gray-900"><Ico name={id === 'yok' ? 'cross' : id === 'teslim' ? 'check' : 'clock'} className="h-4 w-4 text-[#0E7C7B]" />{cur.status}</p>
      </div>
      <Chat>
        <Msg side="out" ticks time="şimdi">Paketim yola çıktı mı?</Msg>
        <div key={id} className="wa-pop" aria-live="polite"><Msg side="in" icon="box">{cur.text}</Msg></div>
      </Chat>
    </div>
  </Frame>;
}

/* ------------------------------------------------------------------ WA-08 · Süreç */

export function HandoffTestDemo() {
  const [step, setStep] = useState<'istendi' | 'devraldi'>('istendi');
  const opts = [{ id: 'istendi', label: 'Aktarım istendi' }, { id: 'devraldi', label: 'Temsilci devraldı' }] as const;
  const done = step === 'devraldi';
  return <Frame title="Yayın öncesi aktarım testi" badge="Temsili test" note="Gerçek bir talep açılmaz; iki ekranın aynı aşamayı göstermesi test edilir.">
    <Choices label="Aktarım aşaması" options={opts} value={step} onChange={setStep} />
    <div className="mt-4 grid items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)]">
      <div className="rounded-xl border border-heritage-sand bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#095D5C]">Müşterinin gördüğü</p>
        <div key={step} className="wa-pop mt-3"><Msg side="in" icon="user">{done ? 'Görüşmeyi destek ekibi sürdürüyor.' : 'Temsilci talebiniz bekliyor.'}</Msg></div>
      </div>
      <div aria-hidden="true" className="flex items-center justify-center py-1 md:py-0">
        <span className={`block h-6 w-0.5 md:h-0.5 md:w-full ${done ? 'bg-[#0E7C7B]' : 'bg-gray-200'}`} />
      </div>
      <div className="rounded-xl border border-heritage-sand bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#095D5C]">Ekibin gördüğü</p>
        <div key={`e-${step}`} className="wa-pop mt-3 rounded-lg bg-[#E6F2F2] p-3 text-sm leading-6 text-gray-900" aria-live="polite">{done ? <><span className="font-semibold">Sipariş takibi</span> · Otomatik yanıtlar durdu</> : 'Devralmayı bekleyen görüşme'}</div>
      </div>
    </div>
  </Frame>;
}

/* ------------------------------------------------------------------ WA-09 · Portföy */

export function SeparatePackagesDemo() {
  const [id, setId] = useState<'nevresim' | 'yastik'>('nevresim');
  const items = [
    { id: 'nevresim', label: 'Nevresim takımı', pack: 'Paket 1', status: 'Teslim edildi', icon: 'check' },
    { id: 'yastik', label: 'Yastıklar', pack: 'Paket 2', status: 'Henüz dağıtıma çıkmadı', icon: 'clock' },
  ] as const;
  const cur = items.find((i) => i.id === id)!;
  return <Frame title="Ayrı paketler, ayrı durumlar" badge="Temsili örnek" note="Temsili örnektir; takip numarası, adres veya tahmini teslim süresi içermez.">
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((it) => {
        const on = it.id === id;
        return <div key={it.id} className="flex flex-col items-stretch gap-0">
          <button type="button" aria-pressed={on} onClick={() => setId(it.id)} className={pill(on)}>{it.label}</button>
          <div aria-hidden="true" className="flex justify-center">{on ? <span key={`l-${id}`} className="wa-line-v block h-6 w-0.5 bg-[#0E7C7B]" /> : <span className="block h-6 w-0.5 border-l-2 border-dashed border-gray-300" />}</div>
          <div className={`flex items-center gap-3 rounded-xl border bg-white p-4 transition-colors duration-150 ${on ? 'border-[#0E7C7B] ring-2 ring-[#0E7C7B]/20' : 'border-heritage-sand'}`}>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F2F2] text-[#095D5C]"><Ico name="box" className="h-5 w-5" /></span>
            <span className="text-sm font-semibold text-gray-900">{it.pack}</span>
          </div>
        </div>;
      })}
    </div>
    <p key={id} className="wa-pop mt-4 flex items-center gap-2 rounded-lg border border-heritage-sand bg-white p-3 text-sm font-semibold text-gray-900" aria-live="polite"><Ico name={cur.icon} className="h-4 w-4 text-[#0E7C7B]" />{cur.pack} · {cur.status}</p>
  </Frame>;
}

/* ------------------------------------------------------------------ WA-10 · Portföy */

type Slot = 'basla' | 'dolu' | 'bekle' | 'onay' | 'yok';

export function AppointmentDemo() {
  const [s, setS] = useState<Slot>('basla');
  const msg: Record<Slot, string> = {
    basla: 'Cumartesi için iki saat görünüyor.',
    dolu: 'Bu saat doldu.',
    bekle: 'Takvim yanıtı bekleniyor.',
    onay: '16.00 için kayıt doğrulandı.',
    yok: 'Randevu henüz kesinleşmedi.',
  };
  return <Frame title="Randevu seçimi ve takvim onayı" badge="Temsili örnek" note="Temsili örnektir; gerçek bir takvim veya randevu sistemi kullanılmaz.">
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-heritage-sand bg-white p-4">
        <p className="flex items-center gap-2 text-sm font-semibold text-gray-900"><Ico name="calendar" className="h-4 w-4 text-[#0E7C7B]" />Cumartesi</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <span className={`flex min-h-11 items-center justify-center gap-1.5 rounded-lg border text-sm font-semibold ${s === 'dolu' ? 'border-gray-200 bg-gray-100 text-gray-500 line-through' : 'border-heritage-sand bg-white text-gray-800'}`}>{s === 'dolu' && <Ico name="cross" className="h-3.5 w-3.5 no-underline" />}14.00</span>
          <span className={`flex min-h-11 items-center justify-center gap-1.5 rounded-lg border text-sm font-semibold ${s === 'onay' ? 'border-[#0E7C7B] bg-[#E6F2F2] text-[#095D5C]' : s === 'bekle' ? 'border-[#0E7C7B] bg-white text-[#095D5C]' : 'border-heritage-sand bg-white text-gray-800'}`}>{s === 'onay' && <Ico name="check" className="h-3.5 w-3.5" />}{s === 'bekle' && <Ico name="clock" className="h-3.5 w-3.5" />}16.00</span>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          {(s === 'basla' || s === 'dolu') && <>
            <button type="button" className={pill(s === 'dolu')} onClick={() => setS('dolu')}>14.00’ü dene</button>
            <button type="button" className={pill(false)} onClick={() => setS('bekle')}>16.00 için dene</button>
          </>}
          {s === 'bekle' && <>
            <button type="button" className={pill(false)} onClick={() => setS('onay')}>Onay geldi</button>
            <button type="button" className={pill(false)} onClick={() => setS('yok')}>Yanıt gelmedi</button>
          </>}
          {(s === 'onay' || s === 'yok') && <button type="button" className={pill(false)} onClick={() => setS('basla')}>Başa dön</button>}
        </div>
      </div>
      <Chat sub="Randevu · temsili">
        <Msg side="out" ticks time="şimdi">Cumartesi için randevu alabilir miyim?</Msg>
        <div key={s} className="wa-pop" aria-live="polite"><Msg side="in" icon={s === 'onay' ? 'check' : s === 'dolu' || s === 'yok' ? 'cross' : s === 'bekle' ? 'clock' : 'calendar'}>{msg[s]}</Msg></div>
      </Chat>
    </div>
  </Frame>;
}

/* ------------------------------------------------------------------ WA-11 · Fiyatlandırma */

const SCOPES = [
  { id: 'sure', label: 'Gönderim süresi', cards: ['Onaylı içerik'] },
  { id: 'durum', label: 'Sipariş durumu', cards: ['Müşteri doğrulaması', 'Mağaza sorgusu'] },
  { id: 'eksik', label: 'Eksik paket', cards: ['Müşteri doğrulaması', 'Mağaza sorgusu', 'Paket eşleştirme', 'Destek kaydı'] },
] as const;

export function ScopeCompareDemo() {
  const [id, setId] = useState<(typeof SCOPES)[number]['id']>('sure');
  const cur = SCOPES.find((s) => s.id === id)!;
  return <Frame title="Aynı kargo sorusu, üç farklı kapsam" badge="Temsili kapsam" note="Kapsam açıklamasıdır; fiyat, tutar veya ödeme içermez. Gerçek kapsam, sistemleriniz incelendikten sonra belirlenir.">
    <Choices label="Müşteri sorusu" options={SCOPES} value={id} onChange={setId} />
    <ul key={id} className="mt-4 grid gap-3 sm:grid-cols-2">
      {cur.cards.map((c) => <li key={c} className="wa-pop flex min-h-11 items-center gap-3 rounded-xl border border-heritage-sand bg-white p-3 text-sm font-semibold text-gray-900"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E6F2F2] text-[#0E7C7B]"><Ico name="check" /></span>{c}</li>)}
    </ul>
    <p className={live} aria-live="polite">{cur.label} için {cur.cards.length === 1 ? 'yalnızca onaylı içerik kullanılır.' : `${cur.cards.length} hazırlık kalemi gerekir.`}</p>
  </Frame>;
}

/* ------------------------------------------------------------------ WA-12 · Fiyatlandırma */

export function ExpensePlanDemo() {
  const [maint, setMaint] = useState(false);
  const months = ['1. ay', '2. ay', '3. ay'];
  return <Frame title="Örnek gider planı" badge="Örnek gider planı" note="Fiyat değil, gider türlerinin zamanlamasını gösteren temsili bir plandır. Bu örnekte kurulum ilk ayda ödenir; bakım sabit giderlere dahil değildir.">
    <label className={`inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-heritage-sand bg-white px-4 py-2 text-sm font-semibold text-gray-800 ${focus}`}>
      <input type="checkbox" checked={maint} onChange={(e) => setMaint(e.target.checked)} className="h-5 w-5 accent-[#0E7C7B]" />
      Aylık bakımı ekle
    </label>
    <div className="mt-4 grid gap-3 sm:grid-cols-3">
      {months.map((m, i) => <div key={m} className="rounded-xl border border-heritage-sand bg-white p-4">
        <p className="text-sm font-semibold text-[#095D5C]">{m}</p>
        <ul className="mt-3 space-y-2 text-sm text-gray-800">
          {i === 0 && <li className="flex items-center gap-2"><Ico name="check" className="h-4 w-4 text-[#0E7C7B]" />Kurulum</li>}
          <li className="flex items-center gap-2"><Ico name="check" className="h-4 w-4 text-[#0E7C7B]" />Sabit giderler</li>
          <li className="flex items-center gap-2"><Ico name="check" className="h-4 w-4 text-[#0E7C7B]" />Tahmini kullanım</li>
          {maint && <li key="m" className="wa-pop flex items-center gap-2 rounded-md bg-[#E6F2F2] px-2 py-1 font-semibold text-[#095D5C]"><Ico name="check" className="h-4 w-4" />Bakım</li>}
        </ul>
      </div>)}
    </div>
    <p className={live} aria-live="polite">{maint ? 'Bakım, üç aya da ayrı bir satır olarak eklendi.' : 'Bakım bu örnekte sabit giderlere dahil değildir.'}</p>
  </Frame>;
}
