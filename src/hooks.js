import { useEffect, useRef, useState } from 'react';

export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const canHover = () => typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Escape key: only the top-most overlay reacts. */
const escStack = [];
let escBound = false;
function bindEsc() {
  if (escBound) return;
  escBound = true;
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !escStack.length) return;
    escStack[escStack.length - 1].current?.(e);
  });
}
export function useEsc(handler, active = true) {
  const ref = useRef(handler);
  ref.current = handler;
  useEffect(() => {
    if (!active) return;
    bindEsc();
    escStack.push(ref);
    return () => {
      const i = escStack.indexOf(ref);
      if (i >= 0) escStack.splice(i, 1);
    };
  }, [active]);
}

/* Lock page scroll and make the app inert while an overlay is open. */
let locks = 0;
export function useOverlayLock(active) {
  useEffect(() => {
    if (!active) return;
    const root = document.getElementById('root');
    locks++;
    document.body.style.overflow = 'hidden';
    if (root) root.inert = true;
    return () => {
      locks--;
      if (!locks) {
        document.body.style.overflow = '';
        if (root) root.inert = false;
      }
    };
  }, [active]);
}

/* Fade/slide in once when scrolled into view. */
export function useInView(options = { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}

/* Pointer parallax: writes --mx / --my (-1..1) on the element. */
export function useParallax(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, visible = true;
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty('--mx', cx.toFixed(3));
      el.style.setProperty('--my', cy.toFixed(3));
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const leave = () => { tx = 0; ty = 0; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [ref]);
}
