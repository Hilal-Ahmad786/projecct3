import type { ReactNode } from 'react';
import { Ico, Tick, type IconName } from './wa-ui';

// Sub-page hero illustrations for the WhatsApp Bot pages: small chat scenes that appear message by message.
// Pure CSS (no client JS); motion is off with prefers-reduced-motion. Representative text only: no brand marks,
// numbers or live data.
type Line = { side: 'in' | 'out'; text: string; icon?: IconName; read?: boolean };

function Bubble({ line, i }: { line: Line; i: number }) {
  const out = line.side === 'out';
  return <div className={`wa-hero-in flex ${out ? 'justify-end' : 'justify-start'}`} style={{ animationDelay: `${0.5 + i * 0.7}s` }}>
    <div className={`max-w-[90%] rounded-lg px-2.5 py-1.5 text-[11px] leading-4 text-gray-900 shadow-[0_1px_1px_rgba(9,93,92,0.18)] ${out ? 'rounded-tr-none bg-[#C9E8E2]' : 'rounded-tl-none bg-white'}`}>
      {line.icon && <span className="mr-1 inline-flex align-text-bottom text-[#0E7C7B]"><Ico name={line.icon} className="h-3 w-3" /></span>}
      {line.text}
      {line.read && <span className="ml-1.5 align-bottom"><Tick /></span>}
    </div>
  </div>;
}

export function WaChatArt({ title, lines, chips, typing = true }: { title: string; lines: Line[]; chips?: string[]; typing?: boolean }): ReactNode {
  return <div className="overflow-hidden rounded-xl border border-heritage-sand bg-white">
    <div className="flex items-center gap-2 bg-[#095D5C] px-3 py-2 text-white">
      <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E6F2F2] text-[#095D5C]"><Ico name="user" className="h-3.5 w-3.5" /></span>
      <span className="text-[11px] font-semibold">{title}</span>
      <span className="ml-auto rounded-full bg-white/15 px-2 py-0.5 text-[9px]">Temsili</span>
    </div>
    <div className="flex min-h-[9.5rem] flex-col gap-1.5 bg-[#E6F2F2] bg-[radial-gradient(circle,rgba(14,124,123,0.10)_1px,transparent_1px)] [background-size:12px_12px] p-2.5">
      {lines.map((l, i) => <Bubble key={l.text} line={l} i={i} />)}
      {chips && <div className="wa-hero-in flex flex-wrap gap-1.5" style={{ animationDelay: `${0.5 + lines.length * 0.7}s` }}>{chips.map((c) => <span key={c} className="rounded-full border border-[#0E7C7B]/40 bg-white px-2 py-0.5 text-[10px] font-semibold text-[#095D5C]">{c}</span>)}</div>}
      {typing && <div className="wa-hero-dots flex w-9 items-center gap-1 rounded-lg rounded-tl-none bg-white px-2 py-1.5" aria-hidden="true"><span className="h-1 w-1 rounded-full bg-[#0E7C7B]" /><span className="h-1 w-1 rounded-full bg-[#0E7C7B]" /><span className="h-1 w-1 rounded-full bg-[#0E7C7B]" /></div>}
    </div>
  </div>;
}

export const waHero = {
  features: () => <WaChatArt title="Mağaza asistanı" lines={[{ side: 'out', text: 'Bunun büyüğü var mı?', read: true }, { side: 'in', text: 'Hangi ürünü inceliyorsunuz?', icon: 'tag' }]} chips={['Ürünü seç', 'Ekibe sor']} />,
  technologies: () => <WaChatArt title="Sipariş sorgusu" lines={[{ side: 'out', text: 'Siparişim nerede?', read: true }, { side: 'in', text: 'Önce siparişinizi doğrulayalım.', icon: 'lock' }, { side: 'in', text: 'Sorgu sonucu kontrol ediliyor.', icon: 'link' }]} />,
  process: () => <WaChatArt title="Kargo durumu" lines={[{ side: 'out', text: 'Paketim yola çıktı mı?', read: true }, { side: 'in', text: 'Kargo kaydını kontrol ediyorum.', icon: 'box' }, { side: 'in', text: 'Yanıt, kayda göre değişir.', icon: 'check' }]} />,
  portfolio: () => <WaChatArt title="İki paketli sipariş" lines={[{ side: 'out', text: 'Nevresim geldi, yastıklar yok.', read: true }, { side: 'in', text: 'Paketleri ayrı ayrı kontrol edebilmem için siparişinizi doğrulayalım.', icon: 'lock' }, { side: 'in', text: 'Paket 2 henüz dağıtıma çıkmadı.', icon: 'clock' }]} />,
  pricing: () => <WaChatArt title="Kapsam kalemleri" lines={[{ side: 'out', text: 'Sipariş durumunu sorabilir miyim?', read: true }, { side: 'in', text: 'Bu görev için iki kalem gerekir.', icon: 'check' }]} chips={['Müşteri doğrulaması', 'Mağaza sorgusu']} typing={false} />,
  faq: () => <WaChatArt title="Sık sorulan sorular" lines={[{ side: 'out', text: 'Mevcut numaramı kullanabilir miyim?', read: true }, { side: 'in', text: 'Hesabınızı ve kullanım şeklini birlikte inceleriz.', icon: 'book' }]} />,
} as const;
