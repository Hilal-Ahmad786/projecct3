// src/components/OurStoryTimeline.tsx
'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
import { useTranslations, useSectionTranslations } from '@/hooks/useTranslations';
import { COMPANY_STATS } from '@/config/companyStats';
import {
  RocketLaunchIcon,
  BuildingOffice2Icon,
  GlobeAltIcon,
  CalendarDaysIcon,
} from '@heroicons/react/24/outline';

export default function OurStoryTimeline() {
  const { dir, isLoading } = useTranslations();
  const t = useSectionTranslations('about.timeline');

  // Show loading state if translations are not ready
  if (isLoading) {
    return (
      <section className="section bg-white relative overflow-hidden">
        <div className="container mx-auto text-center py-24">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading timeline...</p>
        </div>
      </section>
    );
  }

  // Milestones come from the locale files (about.timeline.milestones).
  const getMilestones = () => {
    const milestonesData = t('milestones');
    if (!milestonesData || typeof milestonesData !== 'object') return [];
    return Object.entries(milestonesData)
      .map(([year, data]: [string, any]) => ({
        year,
        label: (data.label || '') as string,
        description: (data.description || '') as string,
        Icon: getIconForYear(year),
      }))
      .sort((a, b) => parseInt(a.year) - parseInt(b.year));
  };

  type TimelineIcon = React.ComponentType<{ className?: string }>;
  const yearIconMap: { [key: string]: TimelineIcon } = {
    '2020': RocketLaunchIcon,
    '2025': BuildingOffice2Icon,
    '2026': GlobeAltIcon,
  };

  const getIconForYear = (year: string): TimelineIcon => yearIconMap[year] || CalendarDaysIcon;

  // Stats: figures from COMPANY_STATS, labels from the locale files.
  const statsLabels = (t('stats') || {}) as Record<string, string>;
  const stats = [
    { value: COMPANY_STATS.years, label: statsLabels.yearsJourney },
    { value: COMPANY_STATS.projects, label: statsLabels.projectsDelivered },
    { value: COMPANY_STATS.languages, label: statsLabels.languages },
  ];

  const milestones = getMilestones();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
    }
  };

  return (
    <section className="section bg-white relative overflow-hidden" dir={dir}>
      {/* Swiss Grid Background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px'
          }}
        />
      </div>

      {/* Proper Crescent Elements */}
      <div className={`absolute top-20 w-28 h-28 ${dir === 'rtl' ? 'right-16' : 'left-16'}`}>
        <div className={`crescent ${dir === 'rtl' ? 'crescent-right' : 'crescent-left'} crescent-subtle text-gray-900`} />
      </div>

      <div className="container mx-auto">
        <SectionHeader
          eyebrow={t('eyebrow')}
          title={t('title')}
          subtitle={t('subtitle')}
          className="mb-16"
        />

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Desktop: Horizontal Timeline Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gray-200 transform -translate-y-1/2" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`grid grid-cols-1 ${milestones.length === 3 ? 'lg:grid-cols-3' : milestones.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'} gap-8 lg:gap-0`}
          >
            {milestones.map((milestone, index) => {
              const MilestoneIcon = milestone.Icon;
              return (
              <motion.div
                key={milestone.year}
                variants={itemVariants}
                className="relative lg:text-center"
              >
                {/* Mobile Timeline Connector */}
                <div className={`lg:hidden flex items-center gap-4 mb-4 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 bg-gray-50 border border-gray-200 rounded-sm flex items-center justify-center">
                    <MilestoneIcon className="w-5 h-5 text-gray-700" />
                  </div>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>

                {/* Desktop Timeline Node */}
                <div className="hidden lg:flex items-center justify-center relative z-10 mb-6">
                  <div className="w-16 h-16 bg-white border-4 border-gray-200 rounded-sm flex items-center justify-center relative group hover:border-gray-900 hover:bg-gray-900 transition-colors duration-300">
                    <MilestoneIcon className="w-7 h-7 text-gray-700 group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>

                {/* Content Card */}
                <div className="card lg:mt-6">
                  <div className="space-y-3">
                    {/* Year Badge */}
                    <div className="inline-flex px-3 py-1 bg-gray-100 border border-gray-200 rounded-sm">
                      <span className="text-sm font-medium text-gray-900">
                        {milestone.year}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-title text-gray-900">
                      {milestone.label}
                    </h3>

                    {/* Description */}
                    <p className="text-body text-gray-600 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-gray-200"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label || index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-3xl font-light text-gray-900 mb-2">
                {stat.value}
              </div>
              <div className="text-caption text-gray-500">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}