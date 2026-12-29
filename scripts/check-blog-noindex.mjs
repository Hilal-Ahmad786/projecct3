// Fails if any published blog post would be listed by a service blog page that is
// on the noindex list (src/data/noindexServiceBlogs.json). Read-only.
//   node --env-file=.env.local scripts/check-blog-noindex.mjs
import { readFile } from 'node:fs/promises';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const list = JSON.parse(await readFile(new URL('../src/data/noindexServiceBlogs.json', import.meta.url), 'utf8'));
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || process.env.DIRECT_URL }) });
const services = await prisma.service.findMany({ select: { slug: true, parentSlug: true } });
// Two services are served from repository files, not database rows.
for (const extra of [{ slug: 'ikas-development', parentSlug: 'e-commerce' }, { slug: 'ecommerce-meta-ads', parentSlug: null }]) {
  if (!services.some((s) => s.slug === extra.slug)) services.push(extra);
}
const posts = (await prisma.blogPost.findMany({
  where: { status: 'PUBLISHED', publishedAt: { lte: new Date() } },
  select: { slug: true, category: true, language: true, translations: { select: { locale: true } } },
})).map((p) => ({ ...p, tl: p.translations.map((t) => t.locale) }));
const loads = (p, l) => p.language === l || p.tl.includes(l);
const conflicts = [];
for (const s of services) {
  const category = s.parentSlug || s.slug;
  const same = posts.filter((p) => p.category === category);
  for (const locale of ['tr', 'en', 'de', 'ar', 'ur']) {
    const direct = same.filter((p) => loads(p, locale));
    const shown = direct.length ? direct : locale === 'en' ? [] : same.filter((p) => loads(p, 'en'));
    if (shown.length && (list[locale] || []).includes(s.slug)) conflicts.push({ page: `${locale}/${s.slug}`, posts: shown.map((p) => p.slug) });
  }
}
console.log(`published posts: ${posts.length}; noindex pages: ${Object.values(list).reduce((a, b) => a + b.length, 0)}; conflicts: ${conflicts.length}`);
for (const c of conflicts) console.log(' ', c.page, '->', c.posts.join(', '));
await prisma.$disconnect();
process.exit(conflicts.length ? 1 : 0);
