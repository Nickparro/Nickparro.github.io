import { useEffect, useRef } from 'react';
import { useLang } from '../i18n.jsx';
import { asset, person } from '../data.js';
import { reducedMotion } from '../hooks.js';
import Atmosphere from './Atmosphere.jsx';
import { Info, Download } from './Icons.jsx';

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
}

// Intro: a silent looping reel of the games sits under translucent teal / orange visuals; the text is centred.
export default function Hero({ paused }) {
  const { tr, ui } = useLang();
  const video = useRef(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reducedMotion() || paused) v.pause();
    else v.play().catch(() => {});
  }, [paused]);

  return (
    <section id="top" className="hero" aria-label="Nick Parro">
      <div className="hero__media" aria-hidden="true">
        <video
          ref={video}
          className="hero__video"
          autoPlay={!reducedMotion()}
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => { if (!reducedMotion() && !paused) video.current?.play().catch(() => {}); }}
          poster={asset('assets/img/hero-poster.jpg')}
        >
          <source src={asset('assets/video/hero-reel.webm')} type="video/webm" />
          <source src={asset('assets/video/hero-reel.mp4')} type="video/mp4" />
        </video>
        <div className="hero__tint" />
        <Atmosphere />
        <div className="hero__shade" />
      </div>

      <div className="hero__copy">
        <p className="hero__eyebrow">{tr(ui.bb.self)}</p>
        <h1 className="hero__name" aria-label="Nick Parro">
          <span>Nick</span> <span>Parro</span>
        </h1>
        <p className="hero__real" dangerouslySetInnerHTML={{ __html: tr(ui.bb.realName) }} />
        <p className="hero__pitch" dangerouslySetInnerHTML={{ __html: tr(ui.bb.pitch) }} />
        <p className="hero__lead">{tr(ui.bb.lead)}</p>
        <div className="hero__actions">
          <button type="button" className="btn btn--primary" onClick={() => scrollToId('acerca')}><Info /> {tr(ui.bb.learn)}</button>
          <a className="btn btn--glass" href={person.cv} target="_blank" rel="noopener noreferrer"><Download /> {tr(ui.bb.cvBtn)}</a>
        </div>
      </div>
    </section>
  );
}
