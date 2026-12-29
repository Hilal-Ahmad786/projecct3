'use client';

import { useEffect } from 'react';
import { captureAttribution } from '@/lib/attribution';

/** Records first landing page / campaign tags for form attribution, consent permitting. Renders nothing. */
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
    window.addEventListener('cookieConsentUpdated', captureAttribution);
    return () => window.removeEventListener('cookieConsentUpdated', captureAttribution);
  }, []);
  return null;
}
