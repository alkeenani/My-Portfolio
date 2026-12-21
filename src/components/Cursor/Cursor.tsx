import React, { useEffect, useRef, useState } from 'react';
import './Cursor.css';

/**
 * Mohamed's dot cursor, upgraded:
 * - the dot stays, tight to the pointer
 * - a trailing ring follows with spring physics (lerp in rAF)
 * - hovering a project image grows the ring into a labelled disc ("View")
 * - over text the ring grows into a mix-blend-difference disc, flipping the
 *   colour of the words underneath; over the portrait it grows larger with
 *   a warm tint so the photo shifts colour under it
 * - elements with [data-magnetic] lean toward the pointer
 * Pointer-fine devices only; disabled for touch and reduced motion.
 */
const Cursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [hovering, setHovering] = useState(false);
  const [blend, setBlend] = useState<'text' | 'photo' | ''>('');
  const [pressed, setPressed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let raf = 0;
    let magnet: HTMLElement | null = null;

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        magnet.style.transform = `translate(${dx * 0.22}px, ${dy * 0.28}px)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const labelled = target.closest<HTMLElement>('[data-cursor]');
      setLabel(labelled?.dataset.cursor ?? '');
      setHovering(Boolean(target.closest('a, button, [data-cursor]')));
      if (labelled || target.closest('input, textarea, select')) {
        setBlend('');
      } else if (target.closest('.about-photo img')) {
        setBlend('photo');
      } else if (target.closest('h1, h2, h3, p, li, a, button, dt, dd, figcaption, label, .marquee-item, .wordmark')) {
        setBlend('text');
      } else {
        setBlend('');
      }
      const m = target.closest<HTMLElement>('[data-magnetic]');
      if (m !== magnet) {
        if (magnet) magnet.style.transform = '';
        magnet = m;
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => { pos.x = -100; pos.y = -100; };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      if (magnet) magnet.style.transform = '';
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className={`cursor-ring${label ? ' is-label' : ''}${blend && !label ? ` is-blend is-blend-${blend}` : ''}${hovering && !label && !blend ? ' is-hover' : ''}${pressed ? ' is-pressed' : ''}`} aria-hidden="true">
        {label && <span className="cursor-ring-label">{label}</span>}
      </div>
      <div ref={dotRef} className={`cursor-dot${label || blend ? ' is-hidden' : ''}${pressed ? ' is-pressed' : ''}`} aria-hidden="true" />
    </>
  );
};

export default Cursor;
