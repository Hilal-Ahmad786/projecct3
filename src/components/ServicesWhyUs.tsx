'use client';

import { motion } from 'framer-motion';
import {
  ShieldCheckIcon,
  BoltIcon,
  StarIcon,
  ChatBubbleLeftRightIcon,
  TrophyIcon,
  UserGroupIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline';

type Copy = {
  eyebrow: string;
  title: string;
  accent: string;
  subtitle: string;
  items: { title: string; description: string }[];
};

// Plain statements about how we work. No invented figures, scores or guarantees.
const COPY: Record<'tr' | 'en' | 'de', Copy> = {
  en: {
    eyebrow: 'How we work',
    title: 'How We Work with',
    accent: 'PakSoft',
    subtitle: 'Eight working principles we apply on every project.',
    items: [
      { title: 'Clear Scope', description: 'We agree the scope, deliverables and stages together before the work starts.' },
      { title: 'Planned Delivery', description: 'Short sprints and regular deliveries keep progress visible at every stage.' },
      { title: 'Security in the Design', description: 'Authentication, authorisation and data protection are part of the design from the start; GDPR and local privacy requirements are discussed within the scope.' },
      { title: 'Open Communication', description: 'We share progress and open questions regularly, and you always know who to talk to and where.' },
      { title: 'Architecture That Fits', description: 'We choose the architecture for the growth you actually need and avoid adding complexity you will not use.' },
      { title: 'Support After Launch', description: 'Maintenance and support after launch are scoped separately and in writing.' },
      { title: 'Measurable Goals', description: 'We define what will be measured up front. We do not promise results; we agree how progress is judged.' },
      { title: 'One Team, Many Areas', description: 'Web, mobile, AI, DevOps and marketing in one team, so there are fewer handoffs and gaps.' },
    ],
  },
  tr: {
    eyebrow: 'Çalışma Şeklimiz',
    title: 'PakSoft ile',
    accent: 'Nasıl Çalışırız',
    subtitle: 'Her projede uyguladığımız sekiz çalışma ilkesi.',
    items: [
      { title: 'Net Kapsam', description: 'Kapsamı, teslimatları ve aşamaları işe başlamadan önce birlikte netleştiririz.' },
      { title: 'Planlı Teslimat', description: 'Kısa sprintler ve düzenli teslimlerle ilerleme her aşamada görünür kalır.' },
      { title: 'Tasarımda Güvenlik', description: 'Kimlik doğrulama, yetkilendirme ve veri koruma baştan tasarıma dahil edilir; KVKK ve GDPR gereksinimleri kapsam içinde konuşulur.' },
      { title: 'Açık İletişim', description: 'İlerlemeyi ve açık konuları düzenli paylaşırız; kiminle ve hangi kanaldan konuşacağınız bellidir.' },
      { title: 'İhtiyaca Uygun Mimari', description: 'Mimariyi gerçekten ihtiyaç duyacağınız büyümeye göre seçer, kullanmayacağınız karmaşıklığı eklemeyiz.' },
      { title: 'Yayın Sonrası Destek', description: 'Yayından sonraki bakım ve destek kapsamı ayrıca ve yazılı olarak belirlenir.' },
      { title: 'Ölçülebilir Hedefler', description: 'Neyin ölçüleceğini baştan tanımlarız. Sonuç garantisi vermeyiz; ilerlemenin nasıl değerlendirileceğini birlikte belirleriz.' },
      { title: 'Tek Ekip, Çok Alan', description: 'Web, mobil, yapay zeka, DevOps ve pazarlama aynı ekipte; el değiştirme ve kopukluk azalır.' },
    ],
  },
  de: {
    eyebrow: 'So arbeiten wir',
    title: 'So arbeiten wir mit',
    accent: 'PakSoft',
    subtitle: 'Acht Arbeitsprinzipien, die wir in jedem Projekt anwenden.',
    items: [
      { title: 'Klarer Umfang', description: 'Umfang, Liefergegenstände und Phasen klären wir gemeinsam, bevor die Arbeit beginnt.' },
      { title: 'Planbare Lieferung', description: 'Kurze Sprints und regelmäßige Lieferungen halten den Fortschritt in jeder Phase sichtbar.' },
      { title: 'Sicherheit im Design', description: 'Authentifizierung, Autorisierung und Datenschutz gehören von Anfang an zum Entwurf; DSGVO und lokale Datenschutzanforderungen werden im Umfang besprochen.' },
      { title: 'Offene Kommunikation', description: 'Wir teilen Fortschritt und offene Fragen regelmäßig, und Sie wissen immer, wer Ihr Ansprechpartner ist.' },
      { title: 'Passende Architektur', description: 'Wir wählen die Architektur für das Wachstum, das Sie wirklich brauchen, und vermeiden unnötige Komplexität.' },
      { title: 'Support nach dem Launch', description: 'Wartung und Support nach dem Launch werden separat und schriftlich vereinbart.' },
      { title: 'Messbare Ziele', description: 'Wir legen vorab fest, was gemessen wird. Wir versprechen keine Ergebnisse, sondern vereinbaren, wie Fortschritt beurteilt wird.' },
      { title: 'Ein Team, viele Bereiche', description: 'Web, Mobile, KI, DevOps und Marketing in einem Team, mit weniger Übergaben und Lücken.' },
    ],
  },
};

const ICONS = [TrophyIcon, BoltIcon, ShieldCheckIcon, ChatBubbleLeftRightIcon, ArrowTrendingUpIcon, ClockIcon, StarIcon, UserGroupIcon];

export default function ServicesWhyUs({ locale = 'en' }: { locale?: string }) {
  const copy = COPY[(locale === 'tr' || locale === 'de') ? locale : 'en'];
  return (
    <section className="py-24 bg-gray-950 text-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-gray-600" />
            <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">{copy.eyebrow}</span>
            <div className="w-8 h-0.5 bg-gray-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white mb-4">
            {copy.title}{' '}
            <span className="font-semibold text-accent-emerald">{copy.accent}</span>
          </h2>
          <p className="text-gray-400 text-lg font-light leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {copy.items.map(({ title, description }, i) => {
            const Icon = ICONS[i];
            return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="bg-gray-900/70 border border-gray-800/60 rounded-2xl p-6 hover:border-gray-700 hover:bg-gray-900 transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-gray-800 group-hover:bg-accent-emerald flex items-center justify-center mb-4 transition-colors duration-300">
                <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-sm font-semibold text-white mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
