import Image from 'next/image'
import Link from '@/components/IntentLink'
import { ArrowRightIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'
import { Locale, isRTL } from '@/lib/i18n'
import { getTranslations } from '@/lib/server-i18n'
import { localizeFullPath } from '@/lib/routes'
import ProjectsExpand from './ProjectsExpand'

// Calm, thin-border sections that follow the updated design (Dec 2026).
// All copy lives in locales/*.json under "homeNew".

type NeedItem = { title: string; description: string; links: string[] }
type Copy = {
  needs: { title: string; all: string; items: NeedItem[] }
  projects: { title: string; all: string; more: string; kind: Record<string, string>; items: Record<string, [string, string]> }
  why: { title: string; items: [string, string][] }
  how: { title: string; step: string; items: [string, string][] }
  solutions: {
    title: string; intro: string; cta: string; items: [string, string][]
    demo: { label: string; title: string; steps: [string, string][] }
  }
}

// Service slugs for the three needs, in the same order as the "links" copy.
const NEED_LINKS: string[][] = [
  ['corporate-website-design', 'e-commerce', 'web-development'],
  ['seo', 'google-ads', 'meta-ads'],
  ['ai-workflow-automation', 'chatbot-development', 'whatsapp-business-api'],
]

// Real projects with a screenshot already in /public. kind: client | own | demo
// The first HOME_PROJECT_COUNT entries are shown on the homepage; the rest live on /projects.
// kind: client | own | none. "none" shows no label (not confirmed by the owner yet).
// href is the live site, or the portfolio page where the live domain is not confirmed.
const PROJECTS: { id: string; name: string; image: string; kind: 'client' | 'own' | 'none'; url?: string; path?: string }[] = [
  { id: 'canceviz-hurma', name: 'Canceviz Hurma', image: '/images/portfolio/home/canceviz-hurma.webp', kind: 'client', url: 'https://cancevizhurma.com/' },
  { id: 'termopazar', name: 'Termopazar', image: '/images/portfolio/home/termopazar.webp', kind: 'client', url: 'https://www.termopazar.com/' },
  { id: 'sun-container', name: 'Sun Container', image: '/images/portfolio/home/sun-container.webp', kind: 'client', url: 'https://suncontainer.de/' },
  { id: 'asmega', name: 'ASMEGA', image: '/images/portfolio/home/asmega.webp', kind: 'client', url: 'https://asmegakalip.com.tr/' },
  { id: 'primetaxi', name: 'PrimeTaxi', image: '/images/portfolio/home/primetaxi.webp', kind: 'client', url: 'https://primetaxi.is/' },
  { id: 'keyfi-kapida', name: 'Keyfi Kapıda', image: '/images/portfolio/home/keyfi-kapida.webp', kind: 'client', url: 'https://yeni.keyfikapida.com/' },
  { id: 'sivtechmakina', name: 'SivTech Makina', image: '/images/portfolio/home/sivtechmakina.webp', kind: 'none', url: 'https://sivtechmakina.com/' },
  { id: 'lamees', name: 'Lamees', image: '/images/portfolio/home/lamees.webp', kind: 'client', path: '/projects/shop-lamees' },
  { id: 'psikologlar', name: 'psikologlar.online', image: '/images/portfolio/home/psikologlar.webp', kind: 'client', url: 'https://psikologlar.online/' },
  { id: 'opencartkur', name: 'OpenCartKUR', image: '/images/portfolio/home/opencartkur.webp', kind: 'own', url: 'https://www.opencartkur.com/' },
  { id: 'menuqr-lab', name: 'MenuQR Lab', image: '/images/portfolio/home/menuqr-lab.webp', kind: 'none', url: 'https://menuqrlab.com/' },
  { id: 'otograde', name: 'Oto Grade', image: '/images/portfolio/home/otograde.webp', kind: 'own', url: 'https://otograde.com/' },
]
const HOME_PROJECT_COUNT = 6
const PHONE_PROJECT_COUNT = 3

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
        <ProjectsExpand moreLabel={copy.projects.more}>
          {PROJECTS.slice(0, HOME_PROJECT_COUNT).map((p, idx) => {
            const [category, description] = copy.projects.items[p.id]
            const card = (
              <>
                <div className="relative aspect-[2/1] bg-[#F9FAFB] border-b border-[#EAECF0] overflow-hidden">
                  <Image src={p.image} alt={description} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[13px] font-medium text-[#0F7C7B]">{category}</span>
                    {p.kind !== 'none' && (
                      <span className="text-[12px] text-[#596579] border border-[#EAECF0] rounded px-2 py-0.5">{copy.projects.kind[p.kind]}</span>
                    )}
                  </div>
                  <h3 className="mt-2 text-[20px] font-medium tracking-[-0.02em] text-[#101828]">{p.name}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#4A5565]">{description}</p>
                </div>
              </>
            )
            const cls = 'group block rounded-xl border border-[#EAECF0] bg-white overflow-hidden transition-colors hover:border-[#0F7C7B]'
            const extra = idx >= PHONE_PROJECT_COUNT ? { 'data-extra': '' } : {}
            return p.url ? (
              <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" className={cls} {...extra}>{card}</a>
            ) : (
              <Link key={p.id} href={href(p.path ?? '/projects')} className={cls} {...extra}>{card}</Link>
            )
          })}
        </ProjectsExpand>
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

const SOLUTION_SLUGS = ['corporate-website-design', 'google-ads', 'seo', 'chatbot-development', 'ai-workflow-automation']

export function HomeSolutions({ locale }: { locale: Locale }) {
  const { copy, Arrow, href } = useCopy(locale)
  const sol = copy.solutions
  return (
    <section className="bg-[#F9FAFB] border-y border-[#EAECF0] py-16 md:py-24">
      <div className="mx-auto max-w-[1248px] px-5 md:px-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 items-start">
        <div>
          <h2 className={h2}>{sol.title}</h2>
          <p className="mt-4 max-w-xl text-[17px] leading-[1.6] text-[#4A5565]">{sol.intro}</p>
          <ul className="mt-8 divide-y divide-[#EAECF0] border-y border-[#EAECF0]">
            {sol.items.map(([title, description], i) => (
              <li key={i}>
                <Link href={href(`/services/${SOLUTION_SLUGS[i]}`)} className="group grid gap-1 py-5 md:grid-cols-[220px_1fr_auto] md:items-center md:gap-6">
                  <span className="text-[17px] font-semibold text-[#101828] group-hover:text-[#0F7C7B]">{title}</span>
                  <span className="text-[15px] leading-[1.55] text-[#4A5565]">{description}</span>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0F7C7B]">{sol.cta} <Arrow className="h-4 w-4" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-[#EAECF0] bg-white p-6 md:p-8" aria-label={sol.demo.title}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[#101828]">{sol.demo.title}</h3>
            <span className="text-[12px] text-[#596579] border border-[#EAECF0] rounded px-2 py-0.5">{sol.demo.label}</span>
          </div>
          <ol className="mt-6">
            {sol.demo.steps.map(([title, text], i) => (
              <li key={i} className="relative ps-10 pb-6 last:pb-0">
                {i < sol.demo.steps.length - 1 && <span aria-hidden className="absolute start-[13px] top-7 bottom-0 w-px bg-[#EAECF0]" />}
                <span className="absolute start-0 top-0 flex h-7 w-7 items-center justify-center rounded-full border border-[#0F7C7B] bg-white font-mono text-[12px] font-medium text-[#0F7C7B]">{i + 1}</span>
                <div className="text-[15px] font-semibold text-[#101828]">{title}</div>
                <div className="mt-0.5 text-[14px] leading-[1.5] text-[#4A5565]">{text}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
