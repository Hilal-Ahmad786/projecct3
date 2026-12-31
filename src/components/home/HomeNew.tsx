import Image from 'next/image'
import Link from '@/components/IntentLink'
import { ArrowRightIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'
import { Locale, isRTL } from '@/lib/i18n'
import { getTranslations } from '@/lib/server-i18n'
import { localizeFullPath } from '@/lib/routes'

// Calm, thin-border sections that follow the updated design (Dec 2026).
// All copy lives in locales/*.json under "homeNew".

type NeedItem = { title: string; description: string; links: string[] }
type Copy = {
  needs: { title: string; all: string; items: NeedItem[] }
  projects: { title: string; all: string; kind: Record<string, string>; items: Record<string, [string, string]> }
  why: { title: string; items: [string, string][] }
  how: { title: string; step: string; items: [string, string][] }
}

// Service slugs for the three needs, in the same order as the "links" copy.
const NEED_LINKS: string[][] = [
  ['corporate-website-design', 'e-commerce', 'web-development'],
  ['seo', 'google-ads', 'meta-ads'],
  ['ai-workflow-automation', 'chatbot-development', 'whatsapp-business-api'],
]

// Real projects with a screenshot already in /public. kind: client | own | demo
// The first HOME_PROJECT_COUNT entries are shown on the homepage; the rest live on /projects.
const PROJECTS: { id: string; name: string; image: string; kind: 'client' | 'own' | 'demo' }[] = [
  { id: 'canceviz-hurma', name: 'Canceviz Hurma', image: '/images/portfolio/home/canceviz-hurma.webp', kind: 'client' },
  { id: 'termopazar', name: 'Termopazar', image: '/images/portfolio/home/termopazar.webp', kind: 'client' },
  { id: 'sun-container', name: 'Sun Container', image: '/images/portfolio/home/sun-container.webp', kind: 'client' },
  { id: 'asmega', name: 'ASMEGA', image: '/images/portfolio/home/asmega.webp', kind: 'client' },
  { id: 'primetaxi', name: 'PrimeTaxi', image: '/images/portfolio/home/primetaxi.webp', kind: 'client' },
  { id: 'keyfi-kapida', name: 'Keyfi Kapıda', image: '/images/portfolio/home/keyfi-kapida.webp', kind: 'client' },
  { id: 'sivtechmakina', name: 'SivTech Makina', image: '/images/portfolio/home/sivtechmakina.webp', kind: 'client' },
  { id: 'lamees', name: 'Lamees', image: '/images/portfolio/home/lamees.webp', kind: 'client' },
  { id: 'psikologlar', name: 'psikologlar.online', image: '/images/portfolio/home/psikologlar.webp', kind: 'client' },
  { id: 'opencartkur', name: 'OpenCartKUR', image: '/images/portfolio/home/opencartkur.webp', kind: 'client' },
  { id: 'menuqr-lab', name: 'MenuQR Lab', image: '/images/portfolio/home/menuqr-lab.webp', kind: 'own' },
  { id: 'otograde', name: 'Oto Grade', image: '/images/portfolio/home/otograde.webp', kind: 'own' },
]
const HOME_PROJECT_COUNT = 6

const eyebrow = 'text-[13px] font-medium tracking-wide text-[#0F7C7B]'
const h2 = 'text-[32px] md:text-[44px] leading-[1.14] tracking-[-0.035em] font-medium text-[#101828]'

function useCopy(locale: Locale) {
  const copy = getTranslations(locale).homeNew as Copy
  const rtl = isRTL(locale)
  const Arrow = rtl ? ArrowLeftIcon : ArrowRightIcon
  const href = (p: string) => `/${locale}${localizeFullPath(p, locale)}`
  return { copy, Arrow, href }
}

export function HomeNeeds({ locale }: { locale: Locale }) {
  const { copy, Arrow, href } = useCopy(locale)
  return (
    <section className="bg-[#F9FAFB] border-y border-[#EAECF0] py-16 md:py-24">
      <div className="mx-auto max-w-[1248px] px-5 md:px-6">
        <div className="flex items-end justify-between gap-6 mb-10">
          <h2 className={h2}>{copy.needs.title}</h2>
          <Link href={href('/services')} className="shrink-0 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0F7C7B] hover:text-[#095D5C]">
            {copy.needs.all} <Arrow className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-0 md:grid-cols-3">
          {copy.needs.items.map((n, i) => (
            <div key={i} className="py-6 md:py-2 md:px-8 md:first:ps-0 md:last:pe-0 border-t md:border-t-0 md:border-s border-[#EAECF0] first:border-t-0 md:first:border-s-0">
              <h3 className="text-[22px] md:text-[26px] leading-[1.24] tracking-[-0.02em] font-medium text-[#101828]">{n.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#4A5565]">{n.description}</p>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                {n.links.map((label, j) => (
                  <li key={j}>
                    <Link href={href(`/services/${NEED_LINKS[i][j]}`)} className="text-[14px] font-medium text-[#0F7C7B] hover:text-[#095D5C] underline-offset-4 hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeProjects({ locale }: { locale: Locale }) {
  const { copy, Arrow, href } = useCopy(locale)
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-[1248px] px-5 md:px-6">
        <div className="flex items-end justify-between gap-6 mb-10">
          <h2 className={h2}>{copy.projects.title}</h2>
          <Link href={href('/projects')} className="shrink-0 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0F7C7B] hover:text-[#095D5C]">
            {copy.projects.all} <Arrow className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.slice(0, HOME_PROJECT_COUNT).map((p) => {
            const [category, description] = copy.projects.items[p.id]
            return (
              <Link key={p.id} href={href('/projects')} className="group block rounded-xl border border-[#EAECF0] bg-white overflow-hidden transition-colors hover:border-[#0F7C7B]">
                <div className="relative aspect-[2/1] bg-[#F9FAFB] border-b border-[#EAECF0] overflow-hidden">
                  <Image src={p.image} alt={description} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[13px] font-medium text-[#0F7C7B]">{category}</span>
                    <span className="text-[12px] text-[#596579] border border-[#EAECF0] rounded px-2 py-0.5">{copy.projects.kind[p.kind]}</span>
                  </div>
                  <h3 className="mt-2 text-[20px] font-medium tracking-[-0.02em] text-[#101828]">{p.name}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#4A5565]">{description}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function HomeWhy({ locale }: { locale: Locale }) {
  const { copy } = useCopy(locale)
  return (
    <section className="bg-[#F9FAFB] border-y border-[#EAECF0] py-16 md:py-24">
      <div className="mx-auto max-w-[1248px] px-5 md:px-6 grid gap-10 md:grid-cols-[1fr_2fr]">
        <h2 className={h2}>{copy.why.title}</h2>
        <dl className="divide-y divide-[#EAECF0] border-y border-[#EAECF0]">
          {copy.why.items.map(([t, d], i) => (
            <div key={i} className="grid gap-1 md:grid-cols-[200px_1fr] md:gap-6 py-5">
              <dt className="text-[15px] font-semibold text-[#101828]">{t}</dt>
              <dd className="text-[16px] leading-[1.6] text-[#4A5565]">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function HomeHow({ locale }: { locale: Locale }) {
  const { copy } = useCopy(locale)
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1248px] px-5 md:px-6">
        <h2 className={`${h2} mb-10`}>{copy.how.title}</h2>
        <ol className="grid gap-8 md:grid-cols-3 border-t border-[#EAECF0] pt-8">
          {copy.how.items.map(([t, d], i) => (
            <li key={i}>
              <div className="font-mono text-[13px] font-medium text-[#0F7C7B]">{String(i + 1).padStart(2, '0')}</div>
              <h3 className="mt-2 text-[22px] font-medium tracking-[-0.02em] text-[#101828]">{t}</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-[#4A5565]">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
