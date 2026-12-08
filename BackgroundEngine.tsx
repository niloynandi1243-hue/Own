import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { atmosphereFor } from '@/app/routes';

/**
 * Reusable ambient background.
 * - CSS-only animated gradient mesh and aurora (transform/opacity only).
 * - Pointer parallax only on fine pointers, throttled with rAF.
 * - Reduced motion and coarse pointers get a static mesh (see background.css).
 * - Each route sets data-atmosphere, which swaps palette variables.
 */
export function BackgroundEngine() {
  const { pathname } = useLocation();
  const root = useRef<HTMLDivElement>(null);
  const atmosphere = atmosphereFor(pathname);

  useEffect(() => {
    const el = root.current;
    const fine = window.matchMedia?.('(pointer: fine)').matches;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!el || !fine || reduce) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--px', ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
        el.style.setProperty('--py', ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={root} className="bg-engine" data-atmosphere={atmosphere} aria-hidden="true">
      <span className="bg-blob bg-blob--a" />
      <span className="bg-blob bg-blob--b" />
      <span className="bg-blob bg-blob--c" />
      <span className="bg-aurora" />
    </div>
  );
}
