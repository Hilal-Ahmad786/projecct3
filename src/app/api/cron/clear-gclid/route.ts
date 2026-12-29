import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { getGclidRetentionDays } from '@/lib/gclid-retention';

export const dynamic = 'force-dynamic';

// Clears the stored Google Ads click ID (gclid) from enquiries older than the retention period
// (GCLID_RETENTION_DAYS, default 90). Sets one column to NULL; nothing is deleted.
//
// Invoked daily by Vercel Cron (see vercel.json), which sends `Authorization: Bearer ${CRON_SECRET}`.
// Fails closed: without CRON_SECRET nothing runs.
function isAuthorized(request: NextRequest, secret: string): boolean {
  const given = Buffer.from(request.headers.get('authorization') ?? '');
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error('[cron/clear-gclid] CRON_SECRET is not set; refusing to run');
    return NextResponse.json({ success: false }, { status: 503 });
  }
  if (!isAuthorized(request, secret)) return NextResponse.json({ success: false }, { status: 401 });

  try {
    const { getPrisma } = await import('@/lib/db/prisma');
    const prisma = getPrisma();
    const days = getGclidRetentionDays();
    const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const where = { gclid: { not: null }, createdAt: { lt: cutoff } };
    const [requests, messages] = await Promise.all([
      prisma.projectRequest.updateMany({ where, data: { gclid: null } }),
      prisma.contactMessage.updateMany({ where, data: { gclid: null } }),
    ]);
    console.log(`[cron/clear-gclid] cleared gclid on ${requests.count} requests, ${messages.count} messages older than ${days}d`);
    return NextResponse.json({ success: true, retentionDays: days, projectRequests: requests.count, contactMessages: messages.count });
  } catch (err) {
    console.error('[cron/clear-gclid] failed:', err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
