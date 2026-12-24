'use client';

import { useState, type ReactNode } from 'react';
import { Chat, Ico, Msg } from './wa-ui';

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-turquoise focus-visible:ring-offset-2';
const pill = (on: boolean, off = false) => `min-h-11 rounded-lg border px-3 py-2 text-left text-sm font-semibold ${focus} ${off ? 'cursor-not-allowed border-gray-200 bg-gray-50 text-gray-400' : on ? 'border-[#095D5C] bg-[#095D5C] text-white' : 'border-heritage-sand bg-white text-gray-800 hover:border-heritage-turquoise'}`;

function Panel({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return <aside className="my-8 rounded-2xl border border-heritage-sand bg-heritage-ivory p-5 sm:p-6" aria-label={title}>
    <p className="text-xs font-semibold uppercase tracking-wide text-heritage-turquoise-deep">Temsili örnek</p>
    <h3 className="mt-2 text-lg font-semibold text-gray-950">{title}</h3>
    {children}
    <p className="mt-4 text-sm leading-6 text-gray-600">{note}</p>
  </aside>;
}

const WINDOW = [
  { id: 'a', label: 'Salı 16.00', hours: '23 saat geçti', result: 'Şablonsuz yanıt verilebilir', pos: 91.6 },
  { id: 'b', label: 'Salı 18.00', hours: '25 saat geçti', result: 'Onaylı şablon gerekir', pos: 99.5 },
  { id: 'c', label: 'Salı 18.05’te müşteri yazdı', hours: 'Yeni mesaj geldi', result: '24 saatlik süre yeniden başladı', pos: 100 },
] as const;

/** 24-hour customer service window: Monday 17:00 is fixed as the last customer message; each choice is independent. */
export function WhatsAppWindowExample() {
  const [id, setId] = useState<(typeof WINDOW)[number]['id']>('a');
  const cur = WINDOW.find((w) => w.id === id)!;
  return <Panel title="Temsili zaman çizelgesi" note="Zaman çizelgesi bir örnektir; gerçek zamanlı sayaç değildir ve hiçbir mesaj göndermez.">
    <div role="group" aria-label="Örnek zaman" className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
      {WINDOW.map((w) => <button key={w.id} type="button" aria-pressed={id === w.id} onClick={() => setId(w.id)} className={pill(id === w.id)}>{w.label}</button>)}
    </div>
    <div className="mt-5" aria-hidden="true">
      <div className="relative h-3 rounded-full bg-gray-200">
        <span className="absolute left-0 top-0 h-3 rounded-full bg-[#BFE3DC]" style={{ width: '95.6%' }} />
        <span className="absolute -top-1 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-white bg-[#095D5C] shadow wa-slide" style={{ left: `${cur.pos}%` }} />
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-gray-600"><span>Pazartesi 17.00 · son müşteri mesajı</span><span>24 saat</span></div>
    </div>
    <p aria-live="polite" className="mt-4 rounded-lg border border-heritage-sand bg-white p-4 text-sm leading-6 text-gray-800"><strong>{cur.hours}</strong> · {cur.result}</p>
    <ul className="mt-4 grid gap-2 text-sm text-gray-700 sm:grid-cols-3" aria-label="Tüm örnek sonuçlar">
      {WINDOW.map((w) => <li key={w.id} className="rounded-lg bg-white px-3 py-2"><span className="font-semibold">{w.label}:</span> {w.hours} · {w.result}</li>)}
    </ul>
  </Panel>;
}

type Move = 'ilk' | 'dagitim' | 'tekrar' | 'eski';

/** Duplicate delivery of one parcel record must not raise the notification count; an old record must not replace a newer status. */
export function WhatsAppMovementsExample() {
  const [st, setSt] = useState<Move>('ilk');
  const started = st !== 'ilk';
  const moved = st === 'dagitim' || st === 'tekrar' || st === 'eski';
  const status = moved ? '13.00 · Dağıtıma çıktı' : '11.20 · Aktarma merkezinde';
  const count = moved ? 1 : 0;
  const note = st === 'tekrar' ? 'Aynı kayıt tekrar geldi; bildirim sayısı artmadı.' : st === 'eski' ? '11.20 hareketi geç ulaştı; güncel durum 13.00 olarak kaldı.' : st === 'dagitim' ? 'Yeni hareket işlendi; müşteriye bir bildirim hazırlandı.' : 'Henüz yeni bir hareket yok.';
  return <Panel title="Temsili kargo hareketleri" note="Yerel örnek veridir; gerçek bir mesaj göndermez ve kargo kaydı okumaz.">
    <div className="mt-4 grid gap-3 md:grid-cols-2">
      <div className="flex flex-col gap-2">
        <button type="button" aria-pressed={st === 'dagitim'} onClick={() => setSt('dagitim')} className={pill(st === 'dagitim')}>Dağıtıma çıktı</button>
        <button type="button" aria-pressed={st === 'tekrar'} disabled={!started} onClick={() => setSt('tekrar')} className={pill(st === 'tekrar', !started)}>Aynı kaydı tekrar al</button>
        <button type="button" aria-pressed={st === 'eski'} disabled={!started} onClick={() => setSt('eski')} className={pill(st === 'eski', !started)}>Eski kayıt geldi</button>
        <button type="button" onClick={() => setSt('ilk')} className={pill(false)}>Başa dön</button>
      </div>
      <Chat sub="Kargo bildirimi · temsili">
        <Msg side="in" icon="truck">{status}</Msg>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#095D5C]"><Ico name="check" className="h-3.5 w-3.5" />{count} bildirim</div>
      </Chat>
    </div>
    <p aria-live="polite" className="mt-4 rounded-lg border border-heritage-sand bg-white p-4 text-sm leading-6 text-gray-800">{note}</p>
  </Panel>;
}
