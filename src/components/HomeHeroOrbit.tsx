'use client';

// Flagship homepage hero — orbital Modern Heritage scene. Capability
// nodes revolve around a central girih star (recreating the original
// orbit motion) while each node's icon counter-rotates to stay upright.

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useIsMobile } from '@/hooks/useIsMobile';
import { H, GirihHalo, HeritageParticles, starPoints, popIn } from '@/components/services/hero-visuals/primitives';
import { HERO_NODES, HeroIcon } from '@/components/heritage/hero-nodes';

const CX = 200, CY = 200, ORBIT = 134, NODE_R = 30;

function nodePos(angle: number) {
  const a = (angle * Math.PI) / 180;
  return { x: CX + ORBIT * Math.cos(a), y: CY + ORBIT * Math.sin(a) };
}

export default function HomeHeroOrbit() {
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // The continuous motion is plain CSS (transform keyframes in globals.css, only under
  // prefers-reduced-motion: no-preference) instead of per-frame JS, so it is cheap enough
  // for phones. It pauses while the scene is off-screen. Only the 14 JS-driven particles
  // stay desktop-only.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '80px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} data-orbit-paused={visible ? undefined : 'true'} className="orbit-scene relative w-[320px] sm:w-[380px] md:w-[460px] max-w-full mx-auto aspect-square">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 rounded-full blur-3xl pointer-events-none"
        style={{ background: H.turquoise, opacity: 0.1 }}
      />
      <GirihHalo size={460} color={H.saffron} opacity={0.2} />
      {!prefersReduced && !isMobile && <HeritageParticles count={14} />}

      <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* static orbit ring */}
        <circle cx={CX} cy={CY} r={ORBIT} fill="none" stroke={H.lapis} strokeWidth="1" strokeDasharray="3 8" opacity="0.3" />

        {/* ── revolving system: connections + nodes rotate as one ── */}
        <g className="orbit-system">
          {/* connection spokes core → node */}
          {HERO_NODES.map((n, i) => {
            const p = nodePos(n.angle);
            return (
              <motion.line
                key={`l${i}`}
                x1={CX} y1={CY} x2={p.x} y2={p.y}
                stroke={n.color} strokeWidth="1.5" opacity={0.4}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.4 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.7 }}
              />
            );
          })}

          {/* nodes */}
          {HERO_NODES.map((n, i) => {
            const p = nodePos(n.angle);
            return (
              <motion.g key={`n${i}`} {...popIn(0.5 + i * 0.13)}>
                <circle cx={p.x} cy={p.y} r={NODE_R} fill={H.white} stroke={n.color} strokeWidth="2" />
                {/* girih ring */}
                <polygon
                  points={starPoints(p.x, p.y, NODE_R - 7, (NODE_R - 7) * 0.55)}
                  fill="none" stroke={n.color} strokeWidth="1" opacity="0.3"
                />
                {/* icon counter-rotates so it stays upright as the system revolves */}
                <g className="orbit-counter" style={{ transformOrigin: `${p.x}px ${p.y}px` }}>
                  <g transform={`translate(${p.x} ${p.y})`}><HeroIcon kind={n.icon} color={n.color} /></g>
                </g>
              </motion.g>
            );
          })}
        </g>

        {/* ── central PakSoft core (fixed position, spins on its own axis) ── */}
        <motion.g {...popIn(0.2)}>
          <circle className="orbit-pulse" cx={CX} cy={CY} r="46" fill="none" stroke={H.turquoise} strokeWidth="1.5" opacity="0" />
          <circle cx={CX} cy={CY} r="46" fill={H.white} stroke={H.lapis} strokeWidth="2" />
          <polygon className="orbit-star-a" points={starPoints(CX, CY, 38, 21)} fill="none" stroke={H.turquoise} strokeWidth="2" />
          <polygon className="orbit-star-b" points={starPoints(CX, CY, 24, 13)} fill={H.turquoise} opacity="0.12" />
          <polygon className="orbit-glow" points={starPoints(CX, CY, 13, 7)} fill={H.saffron} />
        </motion.g>
      </svg>
    </div>
  );
}
