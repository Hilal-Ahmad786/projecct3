// Undo for seed-home-projects.mjs: deletes ONLY the four projects it created
// (translations go with them through the cascade).
//
// Safety: a row is deleted only if its slug AND live link match the seeded values, and it has
// not been edited since it was created (updatedAt == createdAt). A row the owner edited in the
// admin is skipped and reported; pass --force to delete it anyway.
// Dry run by default. Pass --apply to delete.
//
//   node --env-file=.env.local scripts/rollback-home-projects.mjs           (dry run)
//   node --env-file=.env.local scripts/rollback-home-projects.mjs --apply
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const SEEDED = {
  asmega: 'https://asmegakalip.com.tr/',
  'keyfi-kapida': 'https://yeni.keyfikapida.com/',
  opencartkur: 'https://www.opencartkur.com/',
  otograde: 'https://otograde.com/',
};
const apply = process.argv.includes('--apply');
const force = process.argv.includes('--force');
const url = process.env.POSTGRES_PRISMA_URL || process.env.DATABASE_URL;
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
console.log(`${apply ? 'APPLY' : 'DRY RUN'} against host ${new URL(url).host}`);

for (const [slug, projectUrl] of Object.entries(SEEDED)) {
  const row = await prisma.project.findUnique({ where: { slug }, select: { id: true, projectUrl: true, createdAt: true, updatedAt: true, _count: { select: { translations: true } } } });
  if (!row) { console.log(`${slug}: not found, nothing to do`); continue; }
  if (row.projectUrl !== projectUrl) { console.log(`${slug}: link differs from the seeded one, SKIPPED`); continue; }
  const edited = row.updatedAt.getTime() !== row.createdAt.getTime();
  if (edited && !force) { console.log(`${slug}: edited since creation (${row.updatedAt.toISOString()}), SKIPPED (use --force to delete anyway)`); continue; }
  if (!apply) { console.log(`${slug}: would delete 1 project + ${row._count.translations} translations`); continue; }
  await prisma.project.delete({ where: { id: row.id } });
  console.log(`${slug}: deleted`);
}
await prisma.$disconnect();
