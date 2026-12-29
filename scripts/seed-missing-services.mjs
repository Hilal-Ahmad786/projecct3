// Creates the two services that exist only as repository files
// (src/lib/database/_fallback/*.json) as real database rows.
//
// CREATE-ONLY: if a Service with the slug already exists, nothing is touched, so owner edits
// can never be overwritten. A second run therefore changes nothing.
// Dry run by default. Pass --apply to write.
//
//   node --env-file=.env.local scripts/seed-missing-services.mjs           (dry run)
//   node --env-file=.env.local scripts/seed-missing-services.mjs --apply
import { readFile } from 'node:fs/promises';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const SLUGS = ['ikas-development', 'ecommerce-meta-ads'];
const apply = process.argv.includes('--apply');
const url = process.env.POSTGRES_PRISMA_URL || process.env.DATABASE_URL;
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
console.log(`${apply ? 'APPLY' : 'DRY RUN'} against host ${new URL(url).host}`);

for (const slug of SLUGS) {
  const f = JSON.parse(await readFile(new URL(`../src/lib/database/_fallback/${slug}.json`, import.meta.url), 'utf8'));
  const existing = await prisma.service.findUnique({ where: { slug }, select: { id: true } });
  if (existing) { console.log(`${slug}: row exists, skipped`); continue; }
  const data = {
    name: f.name, slug: f.slug, description: f.description, shortDescription: f.shortDescription,
    fullDescription: f.fullDescription, icon: f.icon, heroImage: f.heroImage ?? null,
    features: f.features, benefits: f.benefits, content: f.content, status: f.status,
    featured: f.featured, order: f.order, color: f.color, parentSlug: f.parentSlug,
    category: f.category, isParent: f.isParent,
    translations: { create: (f.translations || []).map((t) => ({
      locale: t.locale, name: t.name, shortDescription: t.shortDescription, fullDescription: t.fullDescription,
      features: t.features, benefits: t.benefits, content: t.content ?? null,
      // English is served from the base row today, with the file's top-level meta text, so the
      // English translation row carries that same text. Other languages use their own meta text.
      metaTitle: (t.locale === 'en' ? f.metaTitle : null) ?? t.metaTitle ?? null,
      metaDescription: (t.locale === 'en' ? f.metaDescription : null) ?? t.metaDescription ?? null,
    })) },
  };
  if (!apply) { console.log(`${slug}: would create 1 service + ${data.translations.create.length} translations (${data.translations.create.map((t) => t.locale).join(',')})`); continue; }
  const row = await prisma.service.create({ data });
  console.log(`${slug}: created ${row.id} with ${data.translations.create.length} translations`);
}
await prisma.$disconnect();
