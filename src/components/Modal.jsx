import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../i18n.jsx';
import { useEsc, useOverlayLock } from '../hooks.js';
import { Close } from './Icons.jsx';

// Project detail panel: dimmed backdrop, rounded sheet, scrolls inside the overlay.
export default function Modal({ onClose, labelledBy, accent, children, wide }) {
  const { tr, ui } = useLang();
  const panel = useRef(null);
  const last = useRef(null);

  useOverlayLock(true);
  useEsc(() => onClose(), true);

  useEffect(() => {
    last.current = document.activeElement;
    panel.current?.focus({ preventScroll: true });
    return () => {
      const el = last.current;
      if (el && document.contains(el)) el.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal__panel ${wide ? 'modal__panel--wide' : ''}`} ref={panel} role="dialog" aria-modal="true" aria-labelledby={labelledBy} tabIndex={-1} style={{ '--accent': accent }}>
        <button type="button" className="modal__close" onClick={onClose} aria-label={tr(ui.modal.close)}><Close /></button>
        {children}
      </div>
    </div>,
    document.body
  );
}
