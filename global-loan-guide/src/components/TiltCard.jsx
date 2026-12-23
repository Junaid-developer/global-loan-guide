import { useRef, useEffect } from 'react';

/**
 * Lightweight CSS 3D perspective tilt wrapper.
 * - Uses compositor-only transform updates throttled via requestAnimationFrame.
 * - Automatically disables tilt on touch devices and prefers-reduced-motion.
 */
export function TiltCard({ children, className = '', maxTilt = 3 }) {
  const ref = useRef(null);
  const frameRef = useRef(null);
  const motionAllowedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    motionAllowedRef.current = finePointer && !reduced;
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  function handlePointerMove(e) {
    if (!motionAllowedRef.current || !ref.current) return;
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = (x * maxTilt * 2).toFixed(2);
    const rotateX = (-y * maxTilt * 2).toFixed(2);

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(960px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });
  }

  function handlePointerLeave() {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    if (ref.current) {
      ref.current.style.transform = 'perspective(960px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
      style={{
        transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        transformStyle: 'flat',
      }}
    >
      {children}
    </div>
  );
}
