'use client';

import { useRef, useState } from 'react';
import type { Reel } from '@/lib/reels';

// Poster-first player: the page ships a ~13 KB poster image only. The video file (about 1 MB) is requested when the
// visitor presses play, so reels cost nothing in page weight or loading speed. Nothing from Instagram is loaded.
export default function ReelPlayer({ reel, playLabel, className = '' }: { reel: Reel; playLabel: string; className?: string }) {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  return (
    <div className={`relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-heritage-sand bg-heritage-ivory shadow-sm ${className}`}>
      {on ? (
        <video ref={ref} src={reel.video} poster={reel.poster} controls autoPlay playsInline preload="auto" className="h-full w-full bg-black object-contain" aria-label={reel.title} />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 block h-full w-full text-left" aria-label={`${playLabel}: ${reel.title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={reel.poster} alt="" width={480} height={854} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" aria-hidden="true" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-[#0E7C7B]/50" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 text-[#095D5C]" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
          <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">{reel.duration} sn</span>
        </button>
      )}
    </div>
  );
}
