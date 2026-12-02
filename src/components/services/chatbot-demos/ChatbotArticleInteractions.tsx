'use client';

import { useState } from 'react';

const examples = [
  { id: 'variant', label: 'Eksik varyant', result: 'Ürünü netleştir' },
  { id: 'connection', label: 'Bağlantı yok', result: 'Sorgu tamamlanamadı; alternatif yol sun' },
  { id: 'agent', label: 'Temsilci isteği', result: 'Aktarım veya kayıt sonucunu kontrol et' },
] as const;

function Panel({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return <aside className="my-8 rounded-2xl border border-heritage-sand bg-heritage-ivory p-5 sm:p-6" aria-label={title}>
    <p className="text-xs font-semibold uppercase tracking-wide text-heritage-turquoise-deep">Temsili kontrol</p>
    <h3 className="mt-2 text-lg font-semibold text-gray-950">{title}</h3>
    {children}
    <p className="mt-4 text-sm leading-6 text-gray-600">{note}</p>
  </aside>;
}

/** Small local illustration of routing choices; it never calls a chatbot or API. */
export function ChatbotFlowExample() {
  const [selected, setSelected] = useState<(typeof examples)[number]['id']>('variant');
  const current = examples.find((item) => item.id === selected)!;
  return <Panel title="Soruya göre kontrol adımını seçin" note="Bu örnek bir arayüz gösterimidir; gerçek sohbet, sipariş sorgusu veya destek kaydı oluşturmaz.">
    <div role="group" aria-label="Örnek chatbot durumu" className="mt-4 flex flex-col gap-2 sm:flex-row">
      {examples.map((item) => <button key={item.id} type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)} className={`min-h-11 rounded-lg border px-3 py-2 text-left text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-turquoise focus-visible:ring-offset-2 ${selected === item.id ? 'border-heritage-turquoise-deep bg-heritage-turquoise-deep text-white' : 'border-heritage-sand bg-white text-gray-800 hover:border-heritage-turquoise'}`}>{item.label}</button>)}
    </div>
    <p aria-live="polite" className="mt-4 rounded-lg border border-heritage-sand bg-white p-4 text-sm leading-6 text-gray-800">Seçilen örnek: <strong>{current.result}</strong></p>
    <ul className="mt-4 grid gap-2 text-sm text-gray-700 sm:grid-cols-3" aria-label="Tüm örnek kontrol sonuçları">
      {examples.map((item) => <li key={item.id} className="rounded-lg bg-white px-3 py-2"><span className="font-semibold">{item.label}:</span> {item.result}</li>)}
    </ul>
  </Panel>;
}

export function ChatbotAcceptanceExample() {
  const [selected, setSelected] = useState<(typeof examples)[number]['id']>('variant');
  const current = examples.find((item) => item.id === selected)!;
  return <Panel title="Bir kabul durumunu inceleyin" note="Gösterim test senaryosu taslağıdır. Herhangi bir mağaza, sipariş veya canlı bağlantı kullanmaz.">
    <div role="group" aria-label="Kabul testi durumu" className="mt-4 flex flex-col gap-2 sm:flex-row">
      {examples.map((item) => <button key={item.id} type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)} className={`min-h-11 rounded-lg border px-3 py-2 text-left text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-turquoise focus-visible:ring-offset-2 ${selected === item.id ? 'border-heritage-turquoise-deep bg-heritage-turquoise-deep text-white' : 'border-heritage-sand bg-white text-gray-800 hover:border-heritage-turquoise'}`}>{item.label}</button>)}
    </div>
    <p aria-live="polite" className="mt-4 rounded-lg border border-heritage-sand bg-white p-4 text-sm leading-6 text-gray-800">Beklenen kontrol: <strong>{current.result}</strong></p>
    <ul className="mt-4 grid gap-2 text-sm text-gray-700 sm:grid-cols-3" aria-label="Kabul testi örnekleri">
      {examples.map((item) => <li key={item.id} className="rounded-lg bg-white px-3 py-2"><span className="font-semibold">{item.label}:</span> {item.result}</li>)}
    </ul>
  </Panel>;
}
