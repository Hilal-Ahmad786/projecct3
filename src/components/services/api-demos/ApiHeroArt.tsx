import type { ReactNode } from 'react';
import { WIco, type WIconName } from '../workflow-demos/WfScenes';

// Sub-page hero illustrations for the API Entegrasyonu pages: small diagrams whose steps appear one by one.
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

export const apiHero = {
  features: () => <Panel title="Sistemler arası aktarım"><div className="grid grid-cols-2 gap-1.5">
    <Mini i={0} icon="order" title="Sipariş" sub="Mağazadan ERP’ye" />
    <Mini i={1} icon="box" title="Stok" sub="Depodan mağazaya" />
    <Mini i={2} icon="user" title="CRM kaydı" sub="Müşteri ve teklif eşleşir" />
    <Mini i={3} icon="truck" title="Kargo ve fatura" sub="Durum mağazaya yazılır" />
  </div><div className="mt-1.5"><Mini i={4} icon="flag" title="Belirsiz kayıt incelemeye ayrılır" sub="Ekip doğru kaydı seçer" t="warn" /></div></Panel>,
  technologies: () => <Panel title="Veri nasıl taşınır?"><div className="mx-auto max-w-[15rem]">
    <Mini i={0} icon="search" title="Erişim kontrolü" sub="Sistem hangi verileri veriyor?" />
    <Down i={1} /><Mini i={2} icon="api" title="REST API / dosya" sub="Uygun yöntem seçilir" t="ok" />
    <Down i={3} /><Mini i={4} icon="webhook" title="Webhook ya da sorgu" sub="Anında mı, düzenli mi?" t="ok" />
    <Down i={5} /><Mini i={6} icon="check" title="Bağlantı izlenir" />
  </div></Panel>,
  process: () => <Panel title="Beş adımlı süreç"><div className="space-y-1.5">
    <Mini i={0} icon="lock" title="Erişim ve örnek kayıtlar" />
    <Mini i={1} icon="link" title="Alan eşleştirme" />
    <Mini i={2} icon="check" title="Kabul testleri" t="ok" />
    <Mini i={3} icon="retry" title="Canlıya geçiş ve geri dönüş planı" />
    <Mini i={4} icon="user" title="Takip ve bakım devri" t="human" />
  </div></Panel>,
  portfolio: () => <Panel title="Bir sipariş, iki paket"><div className="grid grid-cols-2 gap-1.5">
    <div className="space-y-1.5"><p className="text-[10px] font-semibold text-gray-600">Depo A</p><Mini i={0} icon="box" title="Paket 1" sub="Kendi takip numarası" t="ok" /></div>
    <div className="space-y-1.5"><p className="text-[10px] font-semibold text-gray-600">Depo B</p><Mini i={1} icon="box" title="Paket 2" sub="Kendi takip numarası" t="ok" /></div>
  </div><div className="mt-1.5"><Mini i={2} icon="bell" title="Müşteri iki takibi ayrı görür" sub="Hangi ürün hangi pakette belli" t="human" /></div></Panel>,
  pricing: () => <Panel title="Giderler kime ödenir?"><div className="grid grid-cols-3 gap-1.5">
    <div className="space-y-1.5"><Mini i={0} icon="user" title="PakSoft" sub="Geliştirme, test" /></div>
    <div className="space-y-1.5"><Mini i={1} icon="layers" title="Sağlayıcı" sub="API modülü, limit" /></div>
    <div className="space-y-1.5"><Mini i={2} icon="server" title="Sunucu" sub="Gerekirse barındırma" /></div>
  </div><div className="mt-1.5"><Mini i={3} icon="doc" title="Kalemler teklifte ayrı yazılır" t="human" /></div></Panel>,
  faq: () => <Panel title="Sık sorulan sorular"><div className="space-y-1.5">
    <Mini i={0} icon="search" title="API erişimim yoksa?" />
    <Mini i={1} icon="check" title="Dosya aktarımı gibi seçenekler incelenir" t="ok" />
    <Mini i={2} icon="search" title="Aynı sipariş iki kez gelirse?" />
    <Mini i={3} icon="shield" title="Sipariş kodu kontrol edilir, ikinci kayıt açılmaz" t="human" />
  </div></Panel>,
} as const;
