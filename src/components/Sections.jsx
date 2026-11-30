import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { asset, person, skills } from '../data.js';
import { reducedMotion, useInView } from '../hooks.js';
import { Mail, Download, External, Play, ChevL, ChevR, linkIcon } from './Icons.jsx';

export function CategoryHead({ id, title, kicker }) {
  const [ref, seen] = useInView();
  return (
    <header ref={ref} id={id} className={`cat__head reveal ${seen ? 'is-in' : ''}`}>
      <span className="cat__mark" aria-hidden="true" />
      <h2 className="cat__title">{title}</h2>
      {kicker && <p className="cat__kicker">{kicker}</p>}
    </header>
  );
}

export function About() {
  const { tr, ui } = useLang();
  const [ref, seen] = useInView();
  const a = ui.about;
  return (
    <section ref={ref} className={`about reveal ${seen ? 'is-in' : ''}`} aria-labelledby="aboutTitle">
      <div className="about__grid">
      <figure className="about__photo">
        <img src={asset('assets/img/about/foto-favorita.jpg')} alt="Nick Parro" width="1200" height="1801" decoding="async" />
      </figure>
      <div className="about__text">
        <h3 id="aboutTitle" className="about__title">{tr(a.title)}</h3>
        <p>{tr(a.p1)}</p>
        <p>{tr(a.p2)}</p>
        <p>{tr(a.p3)}</p>

        <div className="story">
          <h4>{tr(a.storyTitle)}</h4>
          <p>{tr(a.story)}</p>
          <ol className="story__steps">
            {a.steps.map((st) => (
              <li key={st.t.en}><b>{st.y}</b><span>{tr(st.t)}</span></li>
            ))}
          </ol>
          <figure className="story__team">
            <img src={asset('assets/img/about/equipo-goat.jpg')} alt={tr(a.team)} loading="lazy" decoding="async" />
            <figcaption>{tr(a.team)}</figcaption>
          </figure>
        </div>

        <dl className="meta">
          <div><dt>{tr(a.genres)}</dt><dd>{tr(a.genresV)}</dd></div>
          <div><dt>{tr(a.is)}</dt><dd>{tr(a.isV)}</dd></div>
          <div><dt>{tr(a.langs)}</dt><dd>{tr(a.langsV)}</dd></div>
          <div><dt>{tr(a.where)}</dt><dd>Bogotá, Colombia</dd></div>
        </dl>
        <dl className="stats">
          <div><dt>{tr(a.projectsLed)}</dt><dd>5</dd></div>
          <div><dt>{tr(a.onSteam)}</dt><dd>2</dd></div>
          <div><dt>{tr(a.sofa)}</dt><dd>3</dd></div>
        </dl>
      </div>
      </div>
      <div className="skills">
        <h4>{tr(a.skills)}</h4>
        <div className="skills__grid">
          {skills.map((g) => (
            <div key={tr(g.group)}>
              <h5>{tr(g.group)}</h5>
              <ul>{g.items.map((it) => <li key={tr(it)}>{tr(it)}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Horizontal strip with centered arrows at both ends and no scrollbar.
function MediaCarousel({ children }) {
  const { tr, ui } = useLang();
  const sc = useRef(null);
  const [edge, setEdge] = useState({ l: false, r: false });
  const measure = useCallback(() => {
    const el = sc.current;
    if (!el) return;
    setEdge({ l: el.scrollLeft > 6, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 6 });
  }, []);
  useEffect(() => {
    const el = sc.current;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);
  const page = (dir) => sc.current.scrollBy({ left: dir * sc.current.clientWidth * 0.8, behavior: reducedMotion() ? 'auto' : 'smooth' });
  return (
    <div className="carousel">
      {edge.l && <button type="button" className="carousel__arrow carousel__arrow--l" onClick={() => page(-1)} aria-label={tr(ui.modal.prev)}><ChevL width={26} height={26} /></button>}
      <ul className="event__media" ref={sc} onScroll={measure}>{children}</ul>
      {edge.r && <button type="button" className="carousel__arrow carousel__arrow--r" onClick={() => page(1)} aria-label={tr(ui.modal.next)}><ChevR width={26} height={26} /></button>}
    </div>
  );
}

function EventVideo({ m }) {
  const { tr, ui } = useLang();
  const [on, setOn] = useState(false);
  return (
    <li className="event__item event__item--video" style={{ '--ar': `${m.w} / ${m.h}` }}>
      {on ? (
        <video src={asset(m.src)} poster={asset(m.poster)} controls autoPlay playsInline />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={tr(ui.events.play)}>
          <img src={asset(m.poster)} alt="" loading="lazy" decoding="async" />
          <span className="event__play"><Play width={26} height={26} /></span>
        </button>
      )}
    </li>
  );
}

export function Events({ events, onOpenProject, onPhotos }) {
  const { tr, ui } = useLang();
  return (
    <ul className="events">
      {events.map((ev) => {
        const photos = ev.media.filter((m) => m.type === 'photo');
        return (
          <EventRow key={ev.id} ev={ev}>
            <div className="event__copy">
              <p className="event__year" aria-hidden="true">{ev.year}</p>
              <p className="event__name">{ev.name}</p>
              <h3 className="event__title">{tr(ev.title)}</h3>
              <p className="event__text">{tr(ev.text)}</p>
              <button type="button" className="btn btn--outline btn--sm" onClick={() => onOpenProject(ev.project)}>{tr(ui.events.see)}</button>
            </div>
            <MediaCarousel>
              {ev.media.map((m, i) =>
                m.type === 'video' ? (
                  <EventVideo key={m.src} m={m} />
                ) : (
                  <li key={m.src} className="event__item" style={{ '--ar': `${m.w} / ${m.h}` }}>
                    <button
                      type="button"
                      onClick={() => onPhotos(photos.map((p) => ({ src: p.src, alt: tr(p.alt), caption: `${ev.name} · ${tr(p.alt)}` })), photos.indexOf(m))}
                      aria-label={`${tr(ui.art.open)}: ${tr(m.alt)}`}
                    >
                      <img src={asset(m.src)} alt={tr(m.alt)} loading="lazy" decoding="async" />
                    </button>
                  </li>
                )
              )}
            </MediaCarousel>
          </EventRow>
        );
      })}
    </ul>
  );
}

function EventRow({ ev, children }) {
  const [ref, seen] = useInView();
  return <li ref={ref} id={ev.id} className={`event reveal ${seen ? 'is-in' : ''}`}>{children}</li>;
}

export function Contact() {
  const { tr, ui } = useLang();
  const [ref, seen] = useInView();
  return (
    <section ref={ref} className={`contact reveal ${seen ? 'is-in' : ''}`} aria-labelledby="contactTitle">
      <h3 id="contactTitle" className="contact__title">{tr(ui.contact.title)}</h3>
      <ul className="contact__grid">
        <li>
          <a className="lcard lcard--mail" href={`mailto:${person.email}`}>
            <Mail width={30} height={30} />
            <b>{tr(ui.contact.mail)}</b>
            <span>{person.email}</span>
          </a>
        </li>
        {person.links.map((l) => {
          const Icon = linkIcon[l.id];
          return (
            <li key={l.id}>
              <a className="lcard" href={l.href} target="_blank" rel="noopener noreferrer">
                <Icon width={30} height={30} />
                <b>{l.label}</b>
                <span>{l.hint} <External width={13} height={13} /></span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function CvSection() {
  const { tr, ui } = useLang();
  const [ref, seen] = useInView();
  return (
    <section ref={ref} className={`cvband reveal ${seen ? 'is-in' : ''}`} aria-labelledby="cvTitle">
      <div className="cvband__glow" aria-hidden="true" />
      <div className="cvband__copy">
        <p className="bb__eyebrow">PDF · 2026</p>
        <h3 id="cvTitle" className="cvband__title">{tr(ui.contact.cvTitle)}</h3>
        <p>{tr(ui.contact.cvText)}</p>
        <a className="btn btn--primary btn--lg" href={person.cv} target="_blank" rel="noopener noreferrer"><Download /> {tr(ui.contact.cvBtn)}</a>
      </div>
      <div className="cvband__doc" aria-hidden="true">
        <span /><span /><span /><span /><span />
        <b>CV</b>
      </div>
    </section>
  );
}

export function Footer() {
  const { tr, ui } = useLang();
  return (
    <footer className="footer">
      <p>{tr(ui.footer.q)} <a href={`mailto:${person.email}`}>{person.email}</a></p>
      <ul>
        {person.links.map((l) => <li key={l.id}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>)}
      </ul>
      <p className="footer__fine">© 2026 Nick Parro · Bogotá, Colombia · <a href="#top" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0 }); }}>{tr(ui.footer.back)}</a></p>
    </footer>
  );
}
