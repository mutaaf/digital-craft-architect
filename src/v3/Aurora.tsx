import React, { useEffect, useRef, useState } from 'react';
import type { AuroraHandle, Tone } from './aurora/scene';
import Mark from './Mark';

// The aurora behind a section. A CSS glow paints at once (and is all you get with reduced motion,
// Save-Data, or no WebGL); the three.js curtains (./aurora/scene) load once the section is near the
// viewport and the browser is idle, fade in over the glow, and pause whenever they're off screen or
// the tab is hidden. Decoration only: aria-hidden, pointer-events none.

const canAnimate = () => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (c?.saveData) return false;
  try { const cv = document.createElement('canvas'); return !!(cv.getContext('webgl2') || cv.getContext('webgl')); } catch { return false; }
};

const idle = (fn: () => void) => (typeof requestIdleCallback === 'function' ? requestIdleCallback(fn, { timeout: 1500 }) : window.setTimeout(fn, 200));

export const Aurora: React.FC<{ tone?: Tone; accent?: 'aurora' | 'copper'; className?: string; motes?: number; strength?: number }> = ({ tone = 'dark', accent = 'aurora', className = '', motes, strength }) => {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = box.current, cv = canvas.current;
    if (!el || !cv || !canAnimate()) return;
    let handle: AuroraHandle | null = null, visible = false, gone = false, requested = false;
    const sync = () => { if (!handle) return; if (visible && !document.hidden) handle.play(); else handle.pause(); };
    const start = () => {
      if (requested) return;
      requested = true;
      idle(() => import('./aurora/scene').then(({ mountAurora }) => {
        if (gone) return;
        try { handle = mountAurora(cv, { tone, accent, motes, strength }); } catch { return; }
        handle.frame();
        setLive(true);
        sync();
      }).catch(() => { /* offline or blocked: the CSS glow stays */ }));
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); sync(); }, { rootMargin: '200px' });
    io.observe(el);
    const ro = new ResizeObserver(() => handle?.resize());
    ro.observe(el);
    const vis = () => sync();
    document.addEventListener('visibilitychange', vis);
    const move = (e: PointerEvent) => {
      if (!handle) return;
      const r = el.getBoundingClientRect();
      handle.pointer(((e.clientX - r.left) / r.width - 0.5) * 2, -((e.clientY - r.top) / r.height - 0.5) * 2);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      gone = true;
      io.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', vis);
      window.removeEventListener('pointermove', move);
      handle?.dispose();
    };
  }, [tone, accent, motes, strength]);

  return (
    <div ref={box} aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className={`v3-aurora-glow v3-aurora-glow-${tone} ${accent === 'copper' ? 'v3-aurora-glow-copper' : ''}`} />
      <canvas ref={canvas} className="absolute inset-0 h-full w-full transition-opacity duration-[1400ms]" style={{ opacity: live ? 1 : 0 }} />
    </div>
  );
};

/** The route loader: the ring alone, in as little markup as possible. Keep it tiny: ~90 e2e specs
 *  treat `#root` growing past 500 characters as "the page has rendered", so a heavy fallback would
 *  read as a loaded page (the same trap the chrome fell into, 2026-11-18). */
export const RouteLoader: React.FC = () => <div className="v3-orb" style={{ width: 56, height: 56 }} role="status" aria-label="Loading"><i className="v3-orb-ring" /><i className="v3-orb-core v3-orb-dot" /></div>;

/** The loader: the mark held in a turning ring of aurora light. CSS only, so it shows instantly. */
export const AuroraLoader: React.FC<{ label?: string; sub?: string; size?: number; className?: string }> = ({ label, sub, size = 72, className = '' }) => (
  <div role="status" aria-live="polite" className={`flex flex-col items-center justify-center text-center ${className}`}>
    <div className="v3-orb" style={{ width: size, height: size }}>
      <span className="v3-orb-ring" />
      <span className="v3-orb-core"><Mark size={Math.round(size * 0.5)} /></span>
    </div>
    {label ? <p className="mt-5 text-[17px] font-semibold tracking-[-0.01em] text-[#1d1d1f]">{label}</p> : <span className="sr-only">Loading</span>}
    {sub && <p className="mt-1 max-w-[32ch] text-[14px] leading-snug text-[#6e6e73]">{sub}</p>}
  </div>
);

export default Aurora;
