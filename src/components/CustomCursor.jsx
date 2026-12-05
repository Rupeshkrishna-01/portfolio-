import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [mode, setMode] = useState('default'); // 'default' | 'view' | 'hidden'
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const el = e.target;
      if (!(el instanceof Element)) return;

      if (el.closest('.footer-dark') || el.closest('.navbar-wrapper')) {
        setMode('hidden');
      } else if (el.closest('[data-cursor="view"]')) {
        setMode('view');
      } else {
        setMode('default');
      }
    };

    const onLeave = () => setMode('hidden');

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor custom-cursor--${mode}`}
      aria-hidden="true"
    >
      {mode === 'view' && <span>Inspect</span>}
    </div>
  );
}
