import { useEffect, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { person } from '../data.js';
import { Search, Download } from './Icons.jsx';

const LINKS = [
  { id: 'proyectos', key: 'projects' },
  { id: 'arte', key: 'art' },
  { id: 'experiencia', key: 'experience' },
  { id: 'eventos', key: 'events' },
  { id: 'acerca', key: 'about' },
  { id: 'contacto', key: 'contact' },
];

export default function Header({ onSearch }) {
  const { tr, ui, lang, setLang } = useLang();
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setSolid(scrollY > 30);
        const line = innerHeight * 0.38;
        let cur = '';
        for (const l of [...LINKS, { id: 'cv' }]) {
          const el = document.getElementById(l.id);
          if (el && el.getBoundingClientRect().top <= line) cur = l.id;
        }
        setActive(cur);
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', location.pathname + location.search);
  };

  return (
    <header className={`nav ${solid ? 'is-solid' : ''}`}>
      <a className="brand" href="#top" onClick={go('top')} aria-label="Nick Parro">Nick Parro</a>
      <nav className="nav__links" aria-label="Primary">
        {LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} className={active === l.id ? 'is-active' : ''} aria-current={active === l.id ? 'true' : undefined}>
            {tr(ui.nav[l.key])}
          </a>
        ))}
        <a href="#cv" onClick={go('cv')} className={`nav__cvlink ${active === 'cv' ? 'is-active' : ''}`}>{tr(ui.nav.cvShort)}</a>
      </nav>
      <div className="nav__right">
        <a className="btn btn--outline btn--sm nav__cv" href={person.cv} target="_blank" rel="noopener noreferrer">
          <Download width={16} height={16} /> <span>{tr(ui.nav.cv)}</span>
        </a>
        <button type="button" className="iconbtn" onClick={onSearch} aria-label={tr(ui.search.open)}><Search /></button>
        <div className="lang" role="group" aria-label="Language">
          {['es', 'en'].map((l) => (
            <button key={l} type="button" className={lang === l ? 'is-on' : ''} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
      </div>
    </header>
  );
}
