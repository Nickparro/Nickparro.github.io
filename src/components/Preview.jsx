import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../i18n.jsx';
import { asset, stampOf } from '../data.js';
import { statusOf } from '../status.js';
import { canHover } from '../hooks.js';
import { Play, Info, External } from './Icons.jsx';

const Ctx = createContext(null);
export const usePreview = () => useContext(Ctx);

// One floating "hover card" shared by every project card (rendered in a portal so rows never clip it).
export function PreviewProvider({ onOpen, children }) {
  const [state, setState] = useState(null); // { project, rect }
  const showT = useRef(0);
  const hideT = useRef(0);

  const hide = useCallback((delay = 0) => {
    clearTimeout(showT.current);
    clearTimeout(hideT.current);
    hideT.current = setTimeout(() => setState(null), delay);
  }, []);

  const show = useCallback((project, el) => {
    if (!canHover()) return;
    clearTimeout(showT.current);
    clearTimeout(hideT.current);
    showT.current = setTimeout(() => setState({ project, rect: el.getBoundingClientRect() }), 380);
  }, []);

  const keep = useCallback(() => clearTimeout(hideT.current), []);

  useEffect(() => {
    const off = () => hide(0);
    addEventListener('scroll', off, { capture: true, passive: true });
    addEventListener('resize', off);
    return () => {
      removeEventListener('scroll', off, { capture: true });
      removeEventListener('resize', off);
    };
  }, [hide]);

  const value = useMemo(() => ({ show, hide, keep }), [show, hide, keep]);
  return (
    <Ctx.Provider value={value}>
      {children}
      {state && createPortal(<Popup {...state} onOpen={onOpen} onLeave={() => hide(60)} onEnter={keep} />, document.body)}
    </Ctx.Provider>
  );
}

function Popup({ project: p, rect, onOpen, onLeave, onEnter }) {
  const { tr, ui, lang } = useLang();
  const el = useRef(null);
  const [pos, setPos] = useState(null);
  const st = statusOf(p, ui, tr);
  const store = (p.links || [])[0];
  const titled = p.baked || (p.thumb && !p.thumbPlain);
  const art = p.thumb || p.key;

  useLayoutEffect(() => {
    const w = Math.min(Math.max(rect.width * 1.34, 340), 440);
    const imgH = (w * 9) / 16;
    let left = rect.left + rect.width / 2 - w / 2;
    left = Math.max(12, Math.min(left, innerWidth - w - 12));
    let top = rect.top - (imgH - rect.height) / 2;
    const h = el.current ? el.current.offsetHeight : imgH + 170;
    top = Math.max(84, Math.min(top, innerHeight - h - 12));
    setPos({ left, top, width: w });
  }, [rect]);

  return (
    <div
      ref={el}
      className="pop"
      style={{ ...(pos || { left: rect.left, top: rect.top, width: rect.width, opacity: 0 }), '--accent': p.accent }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <button type="button" className="pop__img" onClick={() => onOpen(p.slug)} aria-label={`${tr(ui.card.open)} ${p.title}`}>
        {p.thumb || p.key ? <img src={asset(p.thumb || p.key)} alt="" /> :<span className="fallback"><b>{p.title}</b></span>}
        {!titled && p.logo && <img className="pop__logo" src={asset(p.logo)} alt="" />}
        {!titled && !p.logo && art && <span className="pop__title">{p.logoText || p.title}</span>}
      </button>
      <div className="pop__body">
        <div className="pop__actions">
          <button type="button" className="roundbtn roundbtn--play" onClick={() => onOpen(p.slug)} aria-label={`${tr(ui.card.open)} ${p.title}`}><Play width={20} height={20} /></button>
          {store && (
            <a className="roundbtn" href={store.href} target="_blank" rel="noopener noreferrer" aria-label={`${store.label} · ${p.title}`}><External width={18} height={18} /></a>
          )}
          <button type="button" className="roundbtn roundbtn--end" onClick={() => onOpen(p.slug)} aria-label={`${tr(ui.card.info)}: ${p.title}`}><Info width={20} height={20} /></button>
        </div>
        <p className="pop__status"><span className={`tone tone--${st.tone}`}>{st.text}</span>{tr(p.platform) && <span className="pop__sep">{tr(p.platform)}</span>}<span className="pop__sep">{stampOf(p, lang)}</span></p>
        <p className="pop__genre">{tr(p.genre)}</p>
        <p className="pop__tag">{tr(p.tagline)}</p>
      </div>
    </div>
  );
}
