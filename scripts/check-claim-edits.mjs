// Read-only check: reports claim edits (src/data/claim-edits.json) that no longer match the database.
// Usage: node --env-file=.env.local scripts/check-claim-edits.mjs
// OK      = the text the edit was written against is unchanged (the edit still applies as intended)
// CHANGED = the database text changed since the edit was written: review the edit (it may now overwrite newer work)
// MISSING = the path no longer exists (the edit does nothing)
// Exit code 1 if any CHANGED or MISSING. Nothing is written to the database.
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import fs from 'node:fs'
import crypto from 'node:crypto'
const edits = JSON.parse(fs.readFileSync('src/data/claim-edits.json', 'utf8')).edits
let snap = {}
try { snap = JSON.parse(fs.readFileSync('src/data/claim-edits-before.json', 'utf8')).hashes } catch { console.log('No claim-edits-before.json: only MISSING can be detected.') }
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.POSTGRES_PRISMA_URL || process.env.DATABASE_URL, max: 2 }) })
const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o)
const sha = (t) => crypto.createHash('sha1').update(String(t)).digest('hex')
function merged(s, loc) {
  const t = s.translations.find((x) => x.locale === loc); const { translations, ...base } = s
  if (!t || loc === 'en') return base
  return { ...base, shortDescription: t.shortDescription || base.shortDescription, fullDescription: t.fullDescription || base.fullDescription,
    features: t.features?.length ? t.features : base.features, benefits: t.benefits?.length ? t.benefits : base.benefits,
    content: t.content ? { ...(base.content || {}), ...(t.content || {}) } : base.content, metaDescription: t.metaDescription }
}
let ok = 0; const bad = []
for (const [slug, locs] of Object.entries(edits)) {
  const s = await db.service.findUnique({ where: { slug }, include: { translations: true } })
  if (!s) { for (const [loc, m] of Object.entries(locs)) for (const p of Object.keys(m)) bad.push(['MISSING (service gone)', slug, loc, p]); continue }
  for (const [loc, m] of Object.entries(locs)) for (const p of Object.keys(m)) {
    const v = get(merged(s, loc), p)
    if (v == null) { bad.push(['MISSING', slug, loc, p]); continue }
    const h = snap[`${slug}|${loc}|${p}`]
    if (h && h !== sha(typeof v === 'string' ? v : JSON.stringify(v))) { bad.push(['CHANGED', slug, loc, p]); continue }
    ok++
  }
}
console.log(`claim edits OK: ${ok}; need review: ${bad.length}`)
for (const b of bad) console.log(b.join(' | '))
await db.$disconnect()
process.exit(bad.length ? 1 : 0)
