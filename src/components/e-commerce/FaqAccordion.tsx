'use client';

import { useEffect, useState, type ReactNode } from 'react';

/** FAQ list where answers are open in the server HTML (readable without JS) and collapse after hydration. */
export default function FaqAccordion({ items, idPrefix }: { items: { title: string; body: ReactNode }[]; idPrefix: string }) {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState<Record<number, boolean>>({});
  useEffect(() => setReady(true), []);
  return <div className="mt-6 max-w-4xl divide-y divide-heritage-sand border-y border-heritage-sand">
    {items.map((it, i) => {
      const isOpen = !ready || !!open[i];
      return <div key={it.title} className="py-2">
        <h3 className="text-base font-semibold text-gray-900">
          <button type="button" aria-expanded={isOpen} aria-controls={`${idPrefix}-${i}`} id={`${idPrefix}-q-${i}`} onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
            className="flex min-h-11 w-full items-start justify-between gap-4 rounded-md py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-turquoise">
            <span>{it.title}</span>
            <span aria-hidden="true" className="mt-0.5 text-heritage-turquoise-deep">{isOpen ? '−' : '+'}</span>
          </button>
        </h3>
        <div id={`${idPrefix}-${i}`} role="region" aria-labelledby={`${idPrefix}-q-${i}`} hidden={!isOpen} className="cb-fade pb-3 [&_p]:text-sm [&_p]:leading-6">{it.body}</div>
      </div>;
    })}
  </div>;
}
