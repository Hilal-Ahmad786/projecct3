import type { Reel } from '@/lib/reels';
import ReelPlayer from './ReelPlayer';

const T: Record<string, { eyebrow: string; heading: string; sub: string; play: string; ig: string; demo: string }> = {
  tr: { eyebrow: 'Kısa videolar', heading: 'Instagram’da paylaştığımız kısa videolar', sub: 'Hizmetlerimizi birkaç saniyede gösteren kısa anlatımlar. Oynat tuşuna basana kadar video yüklenmez.', play: 'Videoyu oynat', ig: 'Instagram’da izle', demo: 'Temsili demo' },
  en: { eyebrow: 'Short videos', heading: 'Short videos from our Instagram', sub: 'Quick walkthroughs of our services. The video loads only when you press play.', play: 'Play video', ig: 'Watch on Instagram', demo: 'Representative demo' },
  de: { eyebrow: 'Kurzvideos', heading: 'Kurzvideos von unserem Instagram', sub: 'Kurze Einblicke in unsere Leistungen. Das Video wird erst beim Abspielen geladen.', play: 'Video abspielen', ig: 'Auf Instagram ansehen', demo: 'Beispiel-Demo' },
  ar: { eyebrow: 'فيديوهات قصيرة', heading: 'فيديوهات قصيرة من حسابنا على إنستغرام', sub: 'شروحات سريعة لخدماتنا. لا يتم تحميل الفيديو إلا عند الضغط على التشغيل.', play: 'تشغيل الفيديو', ig: 'شاهد على إنستغرام', demo: 'عرض توضيحي' },
  ur: { eyebrow: 'مختصر ویڈیوز', heading: 'ہمارے انسٹاگرام کی مختصر ویڈیوز', sub: 'ہماری خدمات کی فوری جھلکیاں۔ ویڈیو صرف پلے دبانے پر لوڈ ہوتی ہے۔', play: 'ویڈیو چلائیں', ig: 'انسٹاگرام پر دیکھیں', demo: 'نمونہ ڈیمو' },
};
const tx = (l: string) => T[l] ?? T.en;
const IgLink = ({ reel, label }: { reel: Reel; label: string }) => reel.instagram ? <a href={reel.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#095D5C] underline-offset-4 hover:underline">{label}<span aria-hidden="true">↗</span></a> : null;

/** Homepage: the newest reels in a row (swipeable on mobile). Renders nothing when there are none. */
export function HomeReels({ reels, locale }: { reels: Reel[]; locale: string }) {
  if (!reels.length) return null;
  const t = tx(locale);
  return (
    <section aria-labelledby="home-reels" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#0E7C7B]">{t.eyebrow}</p>
        <h2 id="home-reels" className="mt-2 text-2xl font-bold text-heritage-ink sm:text-3xl">{t.heading}</h2>
        <p className="mt-2 max-w-2xl text-gray-700">{t.sub}</p>
        <ul className="mt-8 flex snap-x gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-4">
          {reels.map((r) => (
            <li key={r.id} className="w-56 shrink-0 snap-start sm:w-auto">
              <ReelPlayer reel={r} playLabel={t.play} />
              <p className="mt-3 text-sm font-semibold text-heritage-ink">{r.title}</p>
              <IgLink reel={r} label={t.ig} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Service page: the newest reel for this service next to a short caption. */
export function ServiceReel({ reel, locale = 'tr' }: { reel?: Reel; locale?: string }) {
  if (!reel) return null;
  const t = tx(locale);
  return (
    <figure className="not-prose my-8 grid items-center gap-5 rounded-2xl border border-heritage-sand bg-heritage-ivory p-4 sm:grid-cols-[220px_1fr] sm:p-5">
      <ReelPlayer reel={reel} playLabel={t.play} className="mx-auto max-w-[220px]" />
      <figcaption>
        <span className="rounded-full border border-[#0E7C7B]/40 bg-white px-3 py-1 text-xs font-semibold text-[#095D5C]">{t.demo}</span>
        <p className="mt-3 text-lg font-bold text-heritage-ink">{reel.title}</p>
        <p className="mt-2 text-sm text-gray-700">{t.sub}</p>
        <div className="mt-3"><IgLink reel={reel} label={t.ig} /></div>
      </figcaption>
    </figure>
  );
}
