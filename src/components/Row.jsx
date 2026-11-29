import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { useInView } from '../hooks.js';
import { ChevL, ChevR } from './Icons.jsx';

// Horizontal carousel row with edge arrows.
export default function Row({ title, children, className = '' }) {
  const { tr, ui } = useLang();
  const sc = useRef(null);
  const [edge, setEdge] = useState({ l: false, r: true });
  const [wrap, seen] = useInView();

  const measure = useCallback(() => {
    const el = sc.current;
    if (!el) return;
    setEdge({ l: el.scrollLeft > 8, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = sc.current;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, children]);

  const page = (dir) => {
    const el = sc.current;
    el.scrollBy({ left: dir * el.clientWidth * 0.86, behavior: 'smooth' });
  };

  return (
    <div ref={wrap} className={`row reveal ${seen ? 'is-in' : ''} ${className}`}>
      <h3 className="row__title">
        <span>{title}</span>
      </h3>
      <div className="row__wrap">
        {edge.l && (
          <button type="button" className="row__arrow row__arrow--l" onClick={() => page(-1)} aria-label={tr(ui.modal.prev)}><ChevL width={30} height={30} /></button>
        )}
        <ul className="row__scroller" ref={sc} onScroll={measure}>{children}</ul>
        {edge.r && (
          <button type="button" className="row__arrow row__arrow--r" onClick={() => page(1)} aria-label={tr(ui.modal.next)}><ChevR width={30} height={30} /></button>
        )}
      </div>
    </div>
  );
}
