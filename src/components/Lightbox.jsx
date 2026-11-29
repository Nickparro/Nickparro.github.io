import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../i18n.jsx';
import { asset } from '../data.js';
import { useEsc, useOverlayLock } from '../hooks.js';
import { Close, ChevL, ChevR } from './Icons.jsx';

export default function Lightbox({ items, start = 0, onClose }) {
  const { tr, ui } = useLang();
  const [i, setI] = useState(start);
  const box = useRef(null);
  const last = useRef(null);
  useOverlayLock(true);
  useEsc(() => onClose(), true);

  useEffect(() => {
    last.current = document.activeElement;
    box.current?.focus({ preventScroll: true });
    return () => last.current && document.contains(last.current) && last.current.focus({ preventScroll: true });
  }, []);

  const step = (d) => setI((n) => (n + d + items.length) % items.length);
  const onKey = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
  const it = items[i];
  return createPortal(
    <div className="lightbox" onMouseDown={(e) => e.target === e.currentTarget && onClose()} onKeyDown={onKey}>
      <div className="lightbox__box" ref={box} role="dialog" aria-modal="true" aria-label={tr(ui.art.open)} tabIndex={-1}>
        <button type="button" className="roundbtn lightbox__close" onClick={onClose} aria-label={tr(ui.art.close)}><Close /></button>
        {items.length > 1 && (
          <>
            <button type="button" className="roundbtn lightbox__nav lightbox__nav--l" onClick={() => step(-1)} aria-label={tr(ui.modal.prev)}><ChevL /></button>
            <button type="button" className="roundbtn lightbox__nav lightbox__nav--r" onClick={() => step(1)} aria-label={tr(ui.modal.next)}><ChevR /></button>
          </>
        )}
        <img src={asset(it.src)} alt={it.alt || ''} />
        {it.caption && <p className="lightbox__cap">{it.caption}</p>}
      </div>
    </div>,
    document.body
  );
}
