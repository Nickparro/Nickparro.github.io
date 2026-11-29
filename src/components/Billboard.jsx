import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { asset, bySlug, billboardSlugs, person, stampOf } from '../data.js';
import { statusOf } from '../status.js';
import { reducedMotion, useParallax } from '../hooks.js';
import VaporScene from './VaporScene.jsx';
import { Play, Info, Download } from './Icons.jsx';

const SLIDE_MS = 9000;

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
}

export default function Billboard({ onOpen, paused }) {
  const { tr, ui, lang } = useLang();
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const ref = useRef(null);
  useParallax(ref);

  const slides = ['self', ...billboardSlugs];
  const auto = !reducedMotion() && !hover && !paused;

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), i === 0 ? SLIDE_MS + 3000 : SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, auto, slides.length]);


  return (
    <section
      id="top"
      className="bb"
      ref={ref}
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      {slides.map((s, n) => {
        const on = n === i;
        if (s === 'self') {
          return (
            <div key="self" className={`bb__slide bb__slide--self ${on ? 'is-on' : ''}`} aria-hidden={!on} inert={!on}>
              <VaporScene />
              <div className="bb__shade" />
              <div className="bb__copy">
                <p className="bb__eyebrow">{tr(ui.bb.self)}</p>
                <h1 className="bb__name" aria-label="Nick Parro">
                  <span>Nick</span>
                  <span>Parro</span>
                </h1>
                <p className="bb__text" dangerouslySetInnerHTML={{ __html: tr(ui.bb.realName) }} />
                <p className="bb__lead">{tr(ui.bb.lead)} · The Dinner · It’s Not a Bomb!</p>
                <div className="bb__actions">
                  <button type="button" className="btn btn--primary" onClick={() => scrollToId('acerca')}><Info /> {tr(ui.bb.learn)}</button>
                  <a className="btn btn--glass" href={person.cv} target="_blank" rel="noopener noreferrer"><Download /> {tr(ui.bb.cvBtn)}</a>
                </div>
              </div>
            </div>
          );
        }
        const p = bySlug[s];
        const st = statusOf(p, ui, tr);
        const head = p.logo ? (
          <>
            <img className="bb__logo" src={asset(p.logo)} alt="" />
            <h2 className="sr-only">{p.title}</h2>
          </>
        ) : p.baked ? (
          <h2 className="sr-only">{p.title}</h2>
        ) : (
          <h2 className="bb__title">{p.logoText || p.title}</h2>
        );
        return (
          <div key={s} className={`bb__slide ${on ? 'is-on' : ''}`} style={{ '--accent': p.accent }} aria-hidden={!on} inert={!on}>
            <img className="bb__img" src={asset(p.key)} alt="" decoding="async" loading={n > 1 ? 'lazy' : undefined} />
            <div className="bb__shade" />
            <div className="bb__copy">
              <p className="bb__eyebrow bb__eyebrow--presents">{tr(p.studio)}</p>
              {head}
              <div className="bb__chips">
                <span className={`chip chip--${st.tone}`}>{st.text}</span>
                <span className="chip">{tr(p.genre)}</span>
                <span className="chip">{stampOf(p, lang)}</span>
              </div>
              <p className="bb__text">{tr(p.tagline)}</p>
              <div className="bb__actions">
                <button type="button" className="btn btn--primary" onClick={() => onOpen(p.slug)}><Play /> {tr(ui.bb.more)}</button>
              </div>
            </div>
            <span className="bb__badge">{p.platform}</span>
          </div>
        );
      })}

      <div className="bb__dots" role="tablist" aria-label="Featured slides">
        {slides.map((s, n) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={n === i}
            aria-label={`${tr(ui.bb.slide)} ${n + 1}`}
            className={`bb__dot ${n === i ? 'is-on' : ''} ${n === i && auto ? 'is-running' : ''}`}
            style={{ '--ms': `${n === 0 ? SLIDE_MS + 3000 : SLIDE_MS}ms` }}
            onClick={() => setI(n)}
          >
            <i />
          </button>
        ))}
      </div>
    </section>
  );
}
