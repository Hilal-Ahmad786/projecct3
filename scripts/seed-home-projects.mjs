// Creates the four homepage projects that are not yet in the Project table:
// ASMEGA, Keyfi Kapıda, OpenCartKUR and Oto Grade.
//
// CREATE-ONLY: if a Project with the slug already exists nothing is touched, so a second run
// changes nothing. Dry run by default. Pass --apply to write.
// Text is limited to what the live sites show (no results, durations or team sizes are invented).
//
//   node --env-file=.env.local scripts/seed-home-projects.mjs           (dry run)
//   node --env-file=.env.local scripts/seed-home-projects.mjs --apply
import { readFile } from 'node:fs/promises';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const PROJECTS = [
  { slug: 'asmega', name: 'ASMEGA', client: 'ASMEGA Kalıp Teknolojileri', category: 'web-development', industry: 'Manufacturing — Mold technology', projectUrl: 'https://asmegakalip.com.tr/', kind: 'client' },
  { slug: 'keyfi-kapida', name: 'Keyfi Kapıda', client: 'Keyf-i Kuruyemiş', category: 'e-commerce', industry: 'Retail — Nuts, coffee and sweets (Konya)', projectUrl: 'https://yeni.keyfikapida.com/', kind: 'client' },
  { slug: 'opencartkur', name: 'OpenCartKUR', client: 'OpenCartKUR', category: 'e-commerce', industry: 'Software — OpenCart themes and modules', projectUrl: 'https://www.opencartkur.com/', kind: 'client' },
  { slug: 'otograde', name: 'Oto Grade', client: null, category: 'web-development', industry: 'Automotive — Damaged vehicle marketplace', projectUrl: 'https://otograde.com/', kind: 'own' },
];
const LOCALES = ['en', 'tr', 'de', 'ar', 'ur'];
const apply = process.argv.includes('--apply');
const url = process.env.POSTGRES_PRISMA_URL || process.env.DATABASE_URL;
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
console.log(`${apply ? 'APPLY' : 'DRY RUN'} against host ${new URL(url).host}`);

const copy = {};
for (const l of LOCALES) copy[l] = JSON.parse(await readFile(new URL(`../src/locales/${l}.json`, import.meta.url), 'utf8')).homeNew.projects.items;

for (const p of PROJECTS) {
  const existing = await prisma.project.findUnique({ where: { slug: p.slug }, select: { id: true } });
  if (existing) { console.log(`${p.slug}: row exists, skipped`); continue; }
  const desc = (l) => copy[l][p.slug][1];
  const data = {
    name: p.name, slug: p.slug, client: p.client, category: p.category, industry: p.industry,
    status: 'published', featured: false,
    thumbnail: `/images/portfolio/home/${p.slug}.webp`, images: [`/images/portfolio/home/${p.slug}.webp`],
    description: desc('en'), projectUrl: p.projectUrl, technologies: [],
    translations: { create: LOCALES.filter((l) => l !== 'en').map((l) => ({ locale: l, name: p.name, description: desc(l) })) },
  };
  if (!apply) { console.log(`${p.slug}: would create 1 project (${p.kind}) + ${data.translations.create.length} translations; ${p.projectUrl}`); continue; }
  const row = await prisma.project.create({ data });
  console.log(`${p.slug}: created ${row.id}`);
}
await prisma.$disconnect();
