// src/app/[locale]/page.tsx
import { Metadata } from 'next'
import { Locale, locales, defaultLocale } from '@/lib/i18n'
import { createTranslator } from '@/lib/server-i18n'
import { generateAlternateLinks } from '@/lib/seo'
import Hero from '@/components/Hero'
import FeaturedServices from '@/components/FeaturedServices'
import FAQSection from '@/components/FAQSection'
import ContactSection from '@/components/ContactSection'
import { HomeNeeds, HomeProjects, HomeSolutions, HomeWhy, HomeHow } from '@/components/home/HomeNew'

import { SITE_URL as baseUrl } from '@/config/site';

const ogLocaleMap: Record<Locale, string> = {
  en: 'en_US',
  tr: 'tr_TR',
  de: 'de_DE',
  ur: 'ur_PK',
  ar: 'ar_SA',
}

interface PageProps {
  params: Promise<{ locale: Locale }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  const validLocale = locales.includes(locale) ? locale : defaultLocale
  const t = createTranslator(validLocale)

  const title = t('metadata.defaultTitle')
  const description = t('metadata.defaultDescription')

  return {
    title,
    description,
    alternates: {
      canonical: `${baseUrl}/${validLocale}`,
      languages: generateAlternateLinks(''),
    },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/${validLocale}`,
      siteName: 'PakSoft',
      locale: ogLocaleMap[validLocale],
      alternateLocale: locales.filter(l => l !== validLocale).map(l => ogLocaleMap[l]),
      type: 'website',
      images: [
        {
          url: `/images/og/og-${validLocale}.jpg`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`/images/og/og-${validLocale}.jpg`],
    },
  }
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params
  const validLocale = locales.includes(locale) ? locale : defaultLocale
  const t = createTranslator(validLocale)

  // Nine sections (Dec 2026 compact homepage). The other section components are kept in the
  // codebase, unused here, so they can come back without being rebuilt.
  return (
    <>
      <Hero />
      <div className="home-calm">
        <HomeNeeds locale={validLocale} />
        <HomeProjects locale={validLocale} />
        <FeaturedServices locale={validLocale} />
        <HomeSolutions locale={validLocale} />
        <HomeWhy locale={validLocale} />
        <HomeHow locale={validLocale} />
        <FAQSection limit={4} />
        <ContactSection />
      </div>
    </>
  )
}
