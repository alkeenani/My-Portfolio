import React, { useEffect, useRef, useState } from 'react';
import './Cursor.css';

/**
 * Mohamed's circle cursor:
 * - the NATIVE mouse cursor stays visible at all times
 * - the circle follows it with a smooth trailing lerp, expanding over
 *   text/photo/projects; it never replaces the real pointer
 * - hovering a project image grows the ring into a labelled disc ("View")
 * - over text the ring grows into a mix-blend-difference disc, flipping the
 *   colour of the words underneath; over the portrait it grows larger with
 *   a warm tint so the photo shifts colour under it
 * - elements with [data-magnetic] lean toward the pointer
 * Pointer-fine devices only; disabled for touch and reduced motion.
 */
const Cursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [hovering, setHovering] = useState(false);
  const [blend, setBlend] = useState<'text' | 'photo' | ''>('');
  const [pressed, setPressed] = useState(false);
  const [selecting, setSelecting] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const pos = { x: -100, y: -100 };      // pointer (native cursor)
    const ring = { x: -100, y: -100 };     // trailing circle
    let snap = true;                       // snap circle on state enter
    let disc = false;                      // blend/label disc state (tighter follow)
    let raf = 0;
    let magnet: HTMLElement | null = null;

    // The circle trails the native cursor with a very lazy lerp (0.08/frame
    // in base/hover states — Mohamed asked for even more delay, "لسه اخرها
    // كمان زي الأول", a clearly noticeable lazy trail like the original).
    // In blend/label disc states it follows a bit tighter (0.15/frame) and
    // snaps on state enter so the disc grows around the cursor, not elsewhere.
    const loop = () => {
      if (snap) { ring.x = pos.x; ring.y = pos.y; snap = false; }
      const lerp = disc ? 0.15 : 0.08;
      ring.x += (pos.x - ring.x) * lerp;
      ring.y += (pos.y - ring.y) * lerp;
      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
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
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target as HTMLElement;
      const labelled = target.closest<HTMLElement>('[data-cursor]');
      const nextLabel = labelled?.dataset.cursor ?? '';
      setLabel((prev) => { if (prev !== nextLabel) snap = true; return nextLabel; });
      setHovering(Boolean(target.closest('a, button, [data-cursor]')));
      let nextBlend: 'text' | 'photo' | '' = '';
      if (labelled || target.closest('input, textarea, select')) {
        nextBlend = '';
      } else if (target.closest('.about-photo img')) {
        nextBlend = 'photo';
      } else if (target.closest('h1, h2, h3, p, li, a, button, dt, dd, figcaption, label, .marquee-item, .wordmark')) {
        nextBlend = 'text';
      }
      setBlend((prev) => { if (prev !== nextBlend) snap = true; return nextBlend; });
      disc = Boolean(nextLabel || nextBlend);
      const m = target.closest<HTMLElement>('[data-magnetic]');
      if (m !== magnet) {
        if (magnet) magnet.style.transform = '';
        magnet = m;
      }
    };

    // Text selection: while dragging a selection the blend disc fights the
    // selection highlight and can end up far from the pointer. Hide the
    // custom cursor entirely and give the native cursor back until the
    // drag ends / selection collapses.
    let mouseDown = false;
    const onDown = (e: MouseEvent) => {
      mouseDown = true;
      setPressed(true);
      const t = e.target as HTMLElement;
      if (!t.closest('a, button, input, textarea, select, [data-cursor]')) {
        setSelecting(true);
        document.body.classList.add('is-selecting');
      }
    };
    const endSelect = () => {
      setSelecting(false);
      document.body.classList.remove('is-selecting');
    };
    const onUp = () => { mouseDown = false; setPressed(false); endSelect(); };
    const onSelectionChange = () => {
      const sel = window.getSelection();
      if (mouseDown && sel && !sel.isCollapsed) {
        setSelecting(true);
        document.body.classList.add('is-selecting');
      }
    };
    const onLeave = () => { pos.x = -100; pos.y = -100; };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    document.addEventListener('selectionchange', onSelectionChange);
    window.addEventListener('mouseup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      document.removeEventListener('selectionchange', onSelectionChange);
      document.body.classList.remove('is-selecting');
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      if (magnet) magnet.style.transform = '';
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className={`cursor-ring${label ? ' is-label' : ''}${blend && !label ? ` is-blend is-blend-${blend}` : ''}${hovering && !label && !blend ? ' is-hover' : ''}${pressed ? ' is-pressed' : ''}${selecting ? ' is-selecting' : ''}`} aria-hidden="true">
        {label && <span className="cursor-ring-label">{label}</span>}
      </div>
    </>
  );
};

export default Cursor;
