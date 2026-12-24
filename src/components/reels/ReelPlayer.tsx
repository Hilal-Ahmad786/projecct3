'use client';

import { useEffect, useRef, useState } from 'react';
import type { Reel } from '@/lib/reels';

// Scroll-driven reel: only a ~13 KB poster is in the page. When the player is at least half in view the video file
// (about 1 MB) is requested and starts playing muted (browsers only allow muted autoplay); when it scrolls out of view
// it pauses. A visitor who pauses it themselves is not restarted until it comes back into view. With reduced motion
// the video never starts by itself: it waits for the play button.
export default function ReelPlayer({ reel, playLabel, soundLabel = 'Sesi aç', mutedLabel = 'Sesi kapat', className = '' }: { reel: Reel; playLabel: string; soundLabel?: string; mutedLabel?: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(false);
  const [muted, setMuted] = useState(true);
  const [calm, setCalm] = useState(false);
  const userPaused = useRef(false);
  const inView = useRef(false);

  useEffect(() => {
    setCalm(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = box.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => {
      inView.current = !!e?.isIntersecting;
      const v = vid.current;
      if (e?.isIntersecting) {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setMounted(true);
        userPaused.current = false;
        v?.play().catch(() => {});
      } else {
        v?.pause();
      }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The video element appears after the first intersection; start it as soon as it exists.
  useEffect(() => { if (mounted && inView.current) vid.current?.play().catch(() => {}); }, [mounted]);

  return (
    <div ref={box} className={`relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-heritage-sand bg-heritage-ivory shadow-sm ${className}`}>
      {mounted ? (
        <>
          <video
            ref={vid} src={reel.video} poster={reel.poster} muted={muted} controls playsInline preload="auto"
            onPause={() => { if (inView.current && vid.current && !vid.current.ended) userPaused.current = true; }}
            onPlay={() => { userPaused.current = false; }}
            className="h-full w-full bg-black object-contain" aria-label={reel.title}
          />
          <button type="button" onClick={() => setMuted((m) => !m)} aria-pressed={!muted} className="absolute right-2 top-2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
            {muted ? `🔇 ${soundLabel}` : `🔊 ${mutedLabel}`}
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setMounted(true)} className="group absolute inset-0 block h-full w-full text-left" aria-label={`${playLabel}: ${reel.title}`} data-calm={calm ? '1' : undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={reel.poster} alt="" width={480} height={854} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" aria-hidden="true" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lg" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 text-[#095D5C]" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
          <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">{reel.duration} sn</span>
        </button>
      )}
    </div>
  );
}
