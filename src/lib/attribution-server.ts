import { z } from 'zod';

// Whitelist for the attribution block sent by the forms. Anything else is
// dropped, strings are length-capped, and the page fields must be plain paths
// (no query string, so no personal data can ride along in a URL).
const path = z.string().trim().max(300).regex(/^\/[A-Za-z0-9\-._~\/%]*$/);
const tag = (max: number) => z.string().trim().max(max).regex(/^[A-Za-z0-9\-._~+ %:]*$/);

export const attributionSchema = z.object({
  landingPage: path.optional().catch(undefined),
  submissionPage: path.optional().catch(undefined),
  inferredService: z.string().trim().max(100).regex(/^[a-z0-9\-_]+$/i).optional().catch(undefined),
  language: z.enum(['tr', 'en', 'de', 'ar', 'ur']).optional().catch(undefined),
  utmSource: tag(100).optional().catch(undefined),
  utmMedium: tag(100).optional().catch(undefined),
  utmCampaign: tag(150).optional().catch(undefined),
  gclid: z.string().trim().max(200).regex(/^[A-Za-z0-9_\-]{10,200}$/).optional().catch(undefined),
});

export type AttributionData = z.infer<typeof attributionSchema>;

/** Parse untrusted input; always returns an object with only the 8 allowed keys (empty values omitted). */
export function parseAttribution(input: unknown): AttributionData {
  const parsed = attributionSchema.safeParse(input && typeof input === 'object' ? input : {});
  if (!parsed.success) return {};
  return Object.fromEntries(Object.entries(parsed.data).filter(([, v]) => v)) as AttributionData;
}
