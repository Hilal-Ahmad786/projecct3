import type { ReactNode } from 'react';
import { WIco, type WIconName } from './WfScenes';

// Sub-page hero illustrations for the İş Akışı Otomasyonu pages: small flow diagrams whose steps appear one by one.
// Pure CSS (no client JS); motion is off with prefers-reduced-motion. Representative wording only.
type Tone = 'n' | 'ok' | 'warn' | 'human';
const tone: Record<Tone, string> = { n: 'border-heritage-sand bg-white', ok: 'border-[#0F7C7B]/60 bg-white', warn: 'border-[#E0A93B]/70 bg-[#FFFBF0]', human: 'border-[#0F7C7B]/60 bg-[#E6F2F2]' };
const ic: Record<Tone, string> = { n: 'bg-[#E6F2F2] text-[#095D5C]', ok: 'bg-[#0F7C7B] text-white', warn: 'bg-[#FFF3D6] text-[#7A4B00]', human: 'bg-white text-[#095D5C]' };
const delay = (i: number) => ({ animationDelay: `${0.35 + i * 0.55}s` });

function Mini({ i, icon, title, sub, t = 'n' }: { i: number; icon: WIconName; title: string; sub?: string; t?: Tone }) {
  return <div className={`wa-hero-in flex items-center gap-2 rounded-lg border px-2.5 py-2 ${tone[t]}`} style={delay(i)}>
    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${ic[t]}`}><WIco name={icon} className="h-4 w-4" /></span>
    <span className="min-w-0 leading-tight"><span className="block text-[11px] font-semibold text-[#101828]">{title}</span>{sub && <span className="block text-[10px] text-gray-600">{sub}</span>}</span>
  </div>;
}
const Down = ({ i }: { i: number }) => <div aria-hidden="true" className="wa-hero-in mx-auto h-3 w-px bg-[#0F7C7B]/50" style={delay(i)} />;
const Panel = ({ title, children }: { title: string; children: ReactNode }) => <div className="overflow-hidden rounded-xl border border-heritage-sand bg-[#F9FAFB]">
  <div className="flex items-center gap-2 bg-[#095D5C] px-3 py-1.5 text-white"><span className="text-[11px] font-semibold">{title}</span><span className="ml-auto rounded-full bg-white/15 px-2 py-0.5 text-[9px]">Temsili</span></div>
  <div className="p-2.5">{children}</div>
</div>;

export const wfHero = {
  features: () => <Panel title="Kurallar ve istisnalar"><div className="grid grid-cols-2 gap-1.5">
    <Mini i={0} icon="user" title="Satış talebi" sub="CRM’e düşer" />
    <Mini i={1} icon="box" title="Sipariş" sub="Stok eşleşir" />
    <Mini i={2} icon="truck" title="Kargo" sub="Paket başına takip" />
    <Mini i={3} icon="shield" title="Onay" sub="Yetkili kişiye gider" t="human" />
  </div><div className="mt-1.5"><Mini i={4} icon="flag" title="Karar gerekirse ekibe" sub="Neden incelendiği görünür" t="warn" /></div></Panel>,
  technologies: () => <Panel title="Olaydan kayda"><div className="mx-auto max-w-[15rem]">
    <Mini i={0} icon="order" title="Mağazada olay" sub="İade talebi" />
    <Down i={1} /><Mini i={2} icon="webhook" title="Webhook" sub="İade numarası gelir" t="ok" />
    <Down i={3} /><Mini i={4} icon="api" title="API sorgusu" sub="Ürün ve tutar okunur" t="ok" />
    <Down i={5} /><Mini i={6} icon="check" title="Kayıt güncellenir" />
  </div></Panel>,
  process: () => <Panel title="Beş adımlı süreç"><div className="space-y-1.5">
    <Mini i={0} icon="search" title="Akışı birlikte çıkarırız" />
    <Mini i={1} icon="flag" title="İlk sürümün sınırı yazılır" />
    <Mini i={2} icon="link" title="Bağlantılar örnek veriyle denenir" />
    <Mini i={3} icon="check" title="Kabul testi" t="ok" />
    <Mini i={4} icon="server" title="Sınırlı kullanım ve devir" t="human" />
  </div></Panel>,
  portfolio: () => <Panel title="Etiket var, taşıyıcı kaydı yok"><div className="grid grid-cols-2 gap-1.5">
    <div className="space-y-1.5"><p className="text-[10px] font-semibold text-gray-600">Depo</p><Mini i={0} icon="tag" title="Etiket basıldı" t="ok" /><Mini i={2} icon="clock" title="Alım saati geçti" sub="Kontrol istendi" t="warn" /></div>
    <div className="space-y-1.5"><p className="text-[10px] font-semibold text-gray-600">Taşıyıcı</p><Mini i={1} icon="stop" title="Teslim alma kaydı yok" /><Mini i={3} icon="truck" title="Teslim aldı" t="ok" /></div>
  </div><div className="mt-1.5"><Mini i={4} icon="bell" title="Müşteriye bildirim" sub="Yalnızca taşıyıcı kaydından sonra" t="human" /></div></Panel>,
  pricing: () => <Panel title="Giderler kime ödenir?"><div className="grid grid-cols-3 gap-1.5">
    <div className="space-y-1.5"><Mini i={0} icon="user" title="PakSoft" sub="Kurulum, test" /></div>
    <div className="space-y-1.5"><Mini i={1} icon="layers" title="Platform" sub="Abonelik" /></div>
    <div className="space-y-1.5"><Mini i={2} icon="server" title="Altyapı" sub="Sunucu, API" /></div>
  </div><div className="mt-1.5"><Mini i={3} icon="doc" title="Kalemler teklifte ayrı yazılır" t="human" /></div></Panel>,
  faq: () => <Panel title="Sık sorulan sorular"><div className="space-y-1.5">
    <Mini i={0} icon="search" title="İş akışı otomasyonu nedir?" />
    <Mini i={1} icon="check" title="Kurallara uyan işlem otomatik ilerler" sub="Karar gerekirse ekibe gelir" t="ok" />
    <Mini i={2} icon="search" title="Bağlantı kesilirse ne olur?" />
    <Mini i={3} icon="retry" title="Yalnızca eksik adım yeniden denenir" t="human" />
  </div></Panel>,
} as const;
