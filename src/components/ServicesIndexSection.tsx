// Services index (Phase 1): main services in 4 groups with one sentence each,
// then a plain text directory of every other live service. Server component,
// so every link is in the server-rendered HTML. No URL is changed or removed.
import Link from 'next/link';
import { getServicesIndex } from '@/lib/database/public-queries';
import { localizeFullPath } from '@/lib/routes';
import {
  MENU_GROUP_ORDER,
  MENU_GROUP_NAMES,
  PRIORITY_PAGES,
  SERVICE_MENU_GROUP,
  type Localized,
  type MenuLocale,
} from '@/data/mainMenu';

const MAIN_TITLE: Localized = {
  tr: 'Ana hizmetler', en: 'Main services', de: 'Hauptleistungen', ar: 'الخدمات الرئيسية', ur: 'اہم خدمات',
};
const ALL_TITLE: Localized = {
  tr: 'Tüm hizmetler', en: 'All services', de: 'Alle Leistungen', ar: 'جميع الخدمات', ur: 'تمام خدمات',
};

type Row = { slug: string; name: string; shortDescription: string | null };

export default async function ServicesIndexSection({ locale }: { locale: MenuLocale }) {
  const rows = (await getServicesIndex(locale)) as Row[];
  const bySlug = new Map(rows.map(r => [r.slug, r]));
  const href = (slug: string) => `/${locale}${localizeFullPath(`/services/${slug}`, locale)}`;
  const priority = new Set(Object.values(PRIORITY_PAGES).flat());
  const nameOf = (slug: string) => bySlug.get(slug)?.name ?? slug.replace(/-/g, ' ');

  // Every live service that is not a priority page, grouped by menu group.
  const others = MENU_GROUP_ORDER.map(g => ({
    key: g,
    slugs: Object.keys(SERVICE_MENU_GROUP)
      .filter(s => SERVICE_MENU_GROUP[s] === g && !priority.has(s) && bySlug.has(s))
      .sort((a, b) => nameOf(a).localeCompare(nameOf(b), locale)),
  }));

  const rtl = locale === 'ar' || locale === 'ur';
  return (
    <section className="py-16 bg-[#F9FAFB]" dir={rtl ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-2xl md:text-3xl font-medium text-[#101828] mb-10">{MAIN_TITLE[locale]}</h2>
        <div className="grid gap-10">
          {MENU_GROUP_ORDER.map(g => (
            <div key={g}>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0F7C7B] mb-4">
                {MENU_GROUP_NAMES[g][locale]}
              </h3>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {PRIORITY_PAGES[g].filter(s => bySlug.has(s)).map(slug => (
                  <li key={slug} className="bg-white border border-[#EAECF0] rounded-lg p-5">
                    <Link href={href(slug)} prefetch={false} className="font-medium text-[#101828] hover:text-[#0F7C7B]">
                      {nameOf(slug)}
                    </Link>
                    {bySlug.get(slug)?.shortDescription && (
                      <p className="mt-2 text-sm text-[#4A5565] leading-relaxed line-clamp-3">
                        {bySlug.get(slug)!.shortDescription}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="text-xl md:text-2xl font-medium text-[#101828] mt-16 mb-6">{ALL_TITLE[locale]}</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {others.map(group => (
            <div key={group.key}>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0F7C7B] mb-3">
                {MENU_GROUP_NAMES[group.key][locale]}
              </h3>
              <ul className="text-sm leading-6">
                {group.slugs.map(slug => (
                  <li key={slug}>
                    <Link href={href(slug)} prefetch={false} className="text-[#4A5565] hover:text-[#0F7C7B]">
                      {nameOf(slug)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
