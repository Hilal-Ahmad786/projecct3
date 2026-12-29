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
const COPY: Record<'tr' | 'en' | 'de' | 'ar' | 'ur', Copy> = {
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
  ar: {
    eyebrow: 'كيف نعمل',
    title: 'كيف نعمل مع',
    accent: 'PakSoft',
    subtitle: 'ثمانية مبادئ عمل نطبقها في كل مشروع.',
    items: [
      { title: 'نطاق واضح', description: 'نتفق معًا على النطاق والمخرجات والمراحل قبل بدء العمل.' },
      { title: 'تسليم مخطط', description: 'دورات عمل قصيرة وتسليمات منتظمة تُبقي التقدم ظاهرًا في كل مرحلة.' },
      { title: 'الأمان في التصميم', description: 'المصادقة والتفويض وحماية البيانات جزء من التصميم منذ البداية، ويُناقش الالتزام باللائحة الأوروبية لحماية البيانات (GDPR) ومتطلبات حماية البيانات المحلية ضمن النطاق.' },
      { title: 'تواصل مفتوح', description: 'نشارككم التقدم والأسئلة المفتوحة بانتظام، وتعرفون دائمًا مع من تتحدثون وعبر أي قناة.' },
      { title: 'بنية تقنية مناسبة', description: 'نختار البنية التقنية بحسب النمو الذي تحتاجونه فعلًا، ونتجنب إضافة تعقيد لن تستخدموه.' },
      { title: 'دعم بعد الإطلاق', description: 'يُحدَّد نطاق الصيانة والدعم بعد الإطلاق بشكل منفصل وكتابيًا.' },
      { title: 'أهداف قابلة للقياس', description: 'نحدد مسبقًا ما الذي سيُقاس. لا نعد بنتائج، بل نتفق معًا على كيفية تقييم التقدم.' },
      { title: 'فريق واحد ومجالات متعددة', description: 'الويب والجوال والذكاء الاصطناعي وDevOps والتسويق في فريق واحد، مما يقلل التسليمات المتبادلة والفجوات.' },
    ],
  },
  ur: {
    eyebrow: 'ہم کیسے کام کرتے ہیں',
    title: 'PakSoft میں ہم',
    accent: 'کیسے کام کرتے ہیں',
    subtitle: 'آٹھ اصولِ کار جو ہم ہر پروجیکٹ میں اپناتے ہیں۔',
    items: [
      { title: 'واضح دائرہ کار', description: 'کام شروع کرنے سے پہلے ہم دائرہ کار، ڈیلیوریبلز اور مراحل آپ کے ساتھ مل کر طے کرتے ہیں۔' },
      { title: 'منصوبہ بند ڈیلیوری', description: 'مختصر اسپرنٹس اور باقاعدہ ڈیلیوریز سے ہر مرحلے پر پیش رفت نظر آتی رہتی ہے۔' },
      { title: 'ڈیزائن میں سیکیورٹی', description: 'تصدیق، اجازت اور ڈیٹا کا تحفظ شروع ہی سے ڈیزائن کا حصہ ہوتے ہیں؛ GDPR اور مقامی ڈیٹا تحفظ کے تقاضے دائرہ کار میں زیرِ بحث آتے ہیں۔' },
      { title: 'کھلی بات چیت', description: 'ہم پیش رفت اور زیرِ غور سوالات باقاعدگی سے شیئر کرتے ہیں، اور آپ کو ہمیشہ معلوم ہوتا ہے کہ کس سے اور کس ذریعے سے بات کرنی ہے۔' },
      { title: 'موزوں فن تعمیر', description: 'ہم فن تعمیر اس ترقی کے مطابق چنتے ہیں جس کی آپ کو واقعی ضرورت ہے، اور ایسی پیچیدگی نہیں بڑھاتے جو آپ استعمال نہیں کریں گے۔' },
      { title: 'لانچ کے بعد سپورٹ', description: 'لانچ کے بعد دیکھ بھال اور سپورٹ کا دائرہ الگ اور تحریری طور پر طے کیا جاتا ہے۔' },
      { title: 'قابلِ پیمائش اہداف', description: 'کیا ناپا جائے گا، یہ ہم پہلے سے طے کرتے ہیں۔ ہم نتائج کا وعدہ نہیں کرتے؛ پیش رفت کو پرکھنے کا طریقہ مل کر طے کرتے ہیں۔' },
      { title: 'ایک ٹیم، کئی شعبے', description: 'ویب، موبائل، اے آئی، DevOps اور مارکیٹنگ ایک ہی ٹیم میں، تاکہ ہینڈ آف اور خلا کم ہوں۔' },
    ],
  },
};

const ICONS = [TrophyIcon, BoltIcon, ShieldCheckIcon, ChatBubbleLeftRightIcon, ArrowTrendingUpIcon, ClockIcon, StarIcon, UserGroupIcon];

export default function ServicesWhyUs({ locale = 'en' }: { locale?: string }) {
  const copy = COPY[(locale === 'tr' || locale === 'de' || locale === 'ar' || locale === 'ur') ? locale : 'en'];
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
