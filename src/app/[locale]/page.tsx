// src/app/[locale]/page.tsx
import { Metadata } from 'next'
import { Locale, locales, defaultLocale } from '@/lib/i18n'
import { createTranslator } from '@/lib/server-i18n'
import { generateAlternateLinks } from '@/lib/seo'
import Hero from '@/components/Hero'
import FeaturedServices from '@/components/FeaturedServices'
import SocialProofBanner from '@/components/SocialProofBanner'
import ServicesSection from '@/components/ServicesSection'
import ServicesListTranslations from '@/components/ServicesListTranslations'
import ProjectDetailSection from '@/components/ProjectDetailSection'
import DemoSection from '@/components/DemoSection'
import BusinessSolutionsSection from '@/components/BusinessSolutionsSection'
import MarketingJourneySection from '@/components/MarketingJourneySection'
import AutomationUseCasesSection from '@/components/AutomationUseCasesSection'
import ClientJourneyRoadmap from '@/components/ClientJourneyRoadmap'
import TestimonialsSection from '@/components/TestimonialsSection'
import OngoingSupportSection from '@/components/OngoingSupportSection'
import FAQSection from '@/components/FAQSection'
import ContactSection from '@/components/ContactSection'
import { HomeNeeds, HomeProjects, HomeWhy, HomeHow } from '@/components/home/HomeNew'
import { PatternDivider } from '@/components/heritage'
import { HomeReels } from '@/components/reels/ReelsSections'
import { getLatestReels } from '@/lib/reels'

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

  return (
    <>
      <Hero />
      <HomeNeeds locale={validLocale} />
      <FeaturedServices locale={validLocale} />
      <ServicesListTranslations locale={validLocale}>
        <ServicesSection heading={t('footer.servicesSection.heading')} />
      </ServicesListTranslations>
      <SocialProofBanner variant="stats" />
      <PatternDivider className="py-8" />
      <DemoSection />
      <HomeReels reels={getLatestReels(4)} locale={validLocale} />
      <BusinessSolutionsSection locale={validLocale} />
      <MarketingJourneySection locale={validLocale} />
      <AutomationUseCasesSection locale={validLocale} />
      <HomeProjects locale={validLocale} />
      <ProjectDetailSection />
      <HomeWhy locale={validLocale} />
      <HomeHow locale={validLocale} />
      <ClientJourneyRoadmap />
      <TestimonialsSection />
      <OngoingSupportSection locale={validLocale} />
      <PatternDivider className="py-8" />
      <FAQSection />
      <ContactSection />
    </>
  )
}
