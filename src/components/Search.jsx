import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../i18n.jsx';
import { projects } from '../data.js';
import { useEsc, useOverlayLock } from '../hooks.js';
import { ProjectCard } from './Cards.jsx';
import { Search as SearchIcon, Close } from './Icons.jsx';

const SUGGEST = ['Unity', 'Netcode', 'Steam', 'Horror', 'VR', 'UI/UX'];

const flatten = (v) => (Array.isArray(v) ? v.join(' ') : v && typeof v === 'object' ? Object.values(v).map(flatten).join(' ') : String(v ?? ''));

export default function Search({ onClose, onOpen }) {
  const { tr, ui, lang } = useLang();
  const [q, setQ] = useState('');
  const input = useRef(null);
  useOverlayLock(true);
  useEsc(() => onClose(), true);
  useEffect(() => input.current?.focus(), []);

  const index = useMemo(
    () => projects.map((p) => ({ p, text: [p.title, flatten(tr(p.genre)), flatten(tr(p.tagline)), flatten(tr(p.summary)), flatten(tr(p.built)), flatten(p.facts), flatten(tr(p.studio)), p.platform, p.year, p.cat].join(' ').toLowerCase() })),
    [lang]
  );
  const term = q.trim().toLowerCase();
  const results = term ? index.filter((x) => term.split(/\s+/).every((w) => x.text.includes(w))).map((x) => x.p) : [];

  return createPortal(
    <div className="search" role="dialog" aria-modal="true" aria-label={tr(ui.search.open)}>
      <div className="search__bar">
        <SearchIcon />
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr(ui.search.placeholder)} aria-label={tr(ui.search.open)} />
        <button type="button" className="iconbtn" onClick={onClose} aria-label={tr(ui.search.close)}><Close /></button>
      </div>
      <div className="search__body">
        {!term && (
          <p className="search__try">
            <span>{tr(ui.search.try)}:</span>
            {SUGGEST.map((s) => <button key={s} type="button" className="chip" onClick={() => setQ(s)}>{s}</button>)}
          </p>
        )}
        {term && results.length === 0 && <p className="search__none">{tr(ui.search.none)} “{q}”</p>}
        {results.length > 0 && (
          <ul className="search__grid">
            {results.map((p) => <ProjectCard key={p.slug} p={p} onOpen={(s) => { onClose(); onOpen(s); }} />)}
          </ul>
        )}
      </div>
    </div>,
    document.body
  );
}
