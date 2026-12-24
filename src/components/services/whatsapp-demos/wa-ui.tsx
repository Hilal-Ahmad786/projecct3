import type { ReactNode } from 'react';

// Shared WhatsApp-style chat pieces for the WhatsApp Bot service demos. Teal palette from the site's own tokens;
// no WhatsApp logo or brand green. Everything is representative: no real messages, orders or accounts.

export function Tick({ read = true }: { read?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 18 10" className="inline h-2.5 w-4" fill="none" stroke={read ? '#0E7C7B' : '#8aa6a3'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 5.5 4 8.5 9.5 1.5" /><path d="M7 7.6 8 8.5 13.5 1.5" /></svg>;
}

const ICONS = {
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  tag: <><path d="M3 12V4h8l9 9-8 8-9-9Z" /><circle cx="7.5" cy="8.5" r="1.2" /></>,
  flag: <><path d="M5 21V4" /><path d="M5 5h12l-2 4 2 4H5" /></>,
  box: <><path d="M3 8l9-4 9 4v9l-9 4-9-4V8Z" /><path d="M3 8l9 4 9-4M12 12v9" /></>,
  truck: <><path d="M2 6h11v10H2z" /><path d="M13 9h5l3 3v4h-8" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  cross: <path d="M6 6l12 12M18 6 6 18" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c1-4 4-6 7-6s6 2 7 6" /></>,
  book: <><path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Z" /><path d="M8 8h6M8 12h6" /></>,
  link: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1" /></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
} as const;
export type IconName = keyof typeof ICONS;
export function Ico({ name, className = 'h-4 w-4' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONS[name]}</svg>;
}

/** Phone-like chat window: teal header, soft chat field, bubbles inside. */
export function Chat({ title = 'Mağaza asistanı', sub = 'Temsili görüşme', children, className = '' }: { title?: string; sub?: string; children: ReactNode; className?: string }) {
  return <div className={`overflow-hidden rounded-2xl border border-heritage-sand bg-white shadow-sm ${className}`}>
    <div className="flex items-center gap-3 bg-[#095D5C] px-4 py-3 text-white">
      <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E6F2F2] text-[#095D5C]"><Ico name="user" className="h-4 w-4" /></span>
      <span className="leading-tight"><span className="block text-sm font-semibold">{title}</span><span className="block text-[11px] text-white/75">{sub}</span></span>
    </div>
    <div className="flex flex-col gap-2 bg-[#E6F2F2] bg-[radial-gradient(circle,rgba(14,124,123,0.10)_1px,transparent_1px)] [background-size:14px_14px] p-3 sm:p-4">{children}</div>
  </div>;
}

/** side="in": the business (left, white). side="out": the customer (right, light teal). */
export function Msg({ side, children, time, ticks, icon, className = '' }: { side: 'in' | 'out'; children: ReactNode; time?: string; ticks?: boolean; icon?: IconName; className?: string }) {
  const out = side === 'out';
  return <div className={`flex ${out ? 'justify-end' : 'justify-start'}`}>
    <div className={`relative max-w-[88%] rounded-xl px-3 py-2 text-sm leading-5 text-gray-900 shadow-[0_1px_1px_rgba(9,93,92,0.15)] ${out ? 'rounded-tr-none bg-[#C9E8E2]' : 'rounded-tl-none bg-white'} ${className}`}>
      <span aria-hidden="true" className={`absolute top-0 h-2 w-2 ${out ? '-right-1 bg-[#C9E8E2]' : '-left-1 bg-white'}`} style={{ clipPath: out ? 'polygon(0 0, 0 100%, 100% 0)' : 'polygon(100% 0, 100% 100%, 0 0)' }} />
      {icon && <span className="mr-1.5 inline-flex align-text-bottom text-[#0E7C7B]"><Ico name={icon} /></span>}
      {children}
      {(time || ticks) && <span className="ml-2 inline-flex items-center gap-1 align-bottom text-[10px] text-gray-500">{time}{ticks && <Tick />}</span>}
    </div>
  </div>;
}

export function Typing() {
  return <div className="flex justify-start" aria-hidden="true"><div className="wa-typing flex items-center gap-1 rounded-xl rounded-tl-none bg-white px-3 py-2.5 shadow-[0_1px_1px_rgba(9,93,92,0.15)]"><span className="h-1.5 w-1.5 rounded-full bg-[#0E7C7B]" /><span className="h-1.5 w-1.5 rounded-full bg-[#0E7C7B]" /><span className="h-1.5 w-1.5 rounded-full bg-[#0E7C7B]" /></div></div>;
}

/** Quick-reply style pill (visual only). */
export function Chip({ children, icon }: { children: ReactNode; icon?: IconName }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0E7C7B]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#095D5C]">{icon && <Ico name={icon} className="h-3.5 w-3.5" />}{children}</span>;
}

/** Small step card used in the flow demos. */
export function StepCard({ label, icon, on = true }: { label: string; icon?: IconName; on?: boolean }) {
  return <span className={`flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-center text-sm ${on ? 'border-[#0E7C7B] bg-[#E6F2F2] font-semibold text-[#095D5C]' : 'border-heritage-sand bg-white text-gray-700'}`}>{icon && <Ico name={icon} className="h-4 w-4 shrink-0" />}{label}</span>;
}
export function Arrow() {
  return <span aria-hidden="true" className="self-center text-[#0E7C7B]"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>;
}
