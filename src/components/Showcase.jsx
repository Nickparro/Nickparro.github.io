import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { asset, bySlug, projects, stampOf } from '../data.js';
import { statusOf, ribbonOf } from '../status.js';
import { reducedMotion, useInView } from '../hooks.js';
import Systems from './Systems.jsx';
import { Play, External, Download, ChevL, ChevR } from './Icons.jsx';

export const FILTERS = [
  { id: 'all', key: 'all' },
  { id: 'goat', key: 'goat' },
  { id: 'jam', key: 'jams' },
  { id: 'other', key: 'other' },
];
export const listFor = (filter) => (filter === 'all' ? projects : projects.filter((p) => p.cat === filter));

const pad = (n) => String(n).padStart(2, '0');

/* Scroll a rail only when the chosen item is not fully visible, and then only by the amount needed (plus a little margin).
   Measured with bounding boxes, so it never jumps back to the start. */
function keepInView(box, item) {
  if (!box || !item) return;
  const b = box.getBoundingClientRect(), i = item.getBoundingClientRect();
  const m = 28;
  let dx = 0, dy = 0;
  if (box.scrollWidth > box.clientWidth + 1) {
    if (i.left < b.left + m) dx = i.left - b.left - m;
    else if (i.right > b.right - m) dx = i.right - b.right + m;
  }
  if (box.scrollHeight > box.clientHeight + 1) {
    if (i.top < b.top) dy = i.top - b.top - 6;
    else if (i.bottom > b.bottom) dy = i.bottom - b.bottom + 6;
  }
  if (dx || dy) box.scrollBy({ left: dx, top: dy, behavior: reducedMotion() ? 'auto' : 'smooth' });
}

// floating particles of the header box (position, speed, delay, colour)
const DOTS = [
  { '--x': '8%', '--d': '9s', '--w': '0s', '--c': '#f28c3a' },
  { '--x': '21%', '--d': '12s', '--w': '3s', '--c': '#36cfc2' },
  { '--x': '37%', '--d': '10s', '--w': '6s', '--c': '#f28c3a' },
  { '--x': '54%', '--d': '13s', '--w': '1s', '--c': '#36cfc2' },
  { '--x': '68%', '--d': '9.5s', '--w': '4s', '--c': '#ffb27a' },
  { '--x': '83%', '--d': '11s', '--w': '7s', '--c': '#36cfc2' },
  { '--x': '93%', '--d': '12.5s', '--w': '2s', '--c': '#f28c3a' },
];

/* One viewer for every project: category filter + thumbnail rail on top, full detail below, tinted by the selected project. */
export default function Showcase({ slug, filter, onSelect, onFilter, onLightbox, onOpen }) {
  const { tr, ui, lang } = useLang();
  const [sectionRef, seen] = useInView();
  const rail = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [mi, setMi] = useState(0);
  const thumbs = useRef(null);
  const [visited, setVisited] = useState(() => [slug]);
  const [edge, setEdge] = useState({ l: false, r: true });

  const list = useMemo(() => listFor(filter), [filter]);
  const p = bySlug[slug];
  const idx = Math.max(0, list.findIndex((x) => x.slug === slug));
  const counts = useMemo(() => Object.fromEntries(FILTERS.map((f) => [f.id, listFor(f.id).length])), []);

  useEffect(() => { setPlaying(false); setMi(0); }, [slug]);
  useEffect(() => setVisited((v) => (v.includes(slug) ? v : [...v, slug])), [slug]);

  /* keep the selected thumbnail centred in the rail (horizontal only, never scrolls the page) */
  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setEdge({ l: el.scrollLeft > 8, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 8 });
  }, []);
  useEffect(() => {
    const el = rail.current;
    const btn = el?.querySelector(`[data-slug="${slug}"]`);
    keepInView(el, btn);
    measure();
  }, [slug, filter, measure]);
  useEffect(() => {
    const el = rail.current;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, filter]);

  useEffect(() => {
    const ul = thumbs.current;
    const b = ul?.querySelector('[data-mi="' + mi + '"]');
    keepInView(ul, b);
  }, [mi, slug]);

  const step = (d) => {
    const next = list[(idx + d + list.length) % list.length];
    onSelect(next.slug);
    return next.slug;
  };
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const s = step(e.key === 'ArrowRight' ? 1 : -1);
    requestAnimationFrame(() => rail.current?.querySelector(`[data-slug="${s}"]`)?.focus({ preventScroll: true }));
  };
  const page = (dir) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: 'smooth' });

  const st = statusOf(p, ui, tr);
  const facts = Object.entries(p.facts || {});
  const links = p.links || [];
  const shots = p.gallery || [];
  const momentList = [].concat(p.moments || []);
  const hasTrailer = !!(p.video || p.videoFile);
  const built = tr(p.built) || [];
  const media = [hasTrailer ? { type: 'trailer' } : p.key ? { type: 'cover' } : null, ...shots.map((src) => ({ type: 'shot', src }))].filter(Boolean);
  const cur = media[Math.min(mi, media.length - 1)] || null;
  const shotBase = media[0] && media[0].type !== 'shot' ? 1 : 0;
  const goMedia = (i) => { setPlaying(false); setMi((i + media.length) % media.length); };
  /* recommendations: same category first (starting after this project so each page differs), then the rest */
  const similar = useMemo(() => {
    const at = projects.findIndex((x) => x.slug === slug);
    const around = [...projects.slice(at + 1), ...projects.slice(0, at)];
    const same = around.filter((x) => x.cat === p.cat);
    const rest = around.filter((x) => x.cat !== p.cat && x.cat !== 'other');
    return [...same, ...rest].slice(0, 3);
  }, [slug]);
  const open = (items, i, label) => onLightbox(items.map((src) => ({ src, alt: label })), i);

  return (
    <section id="proyectos" ref={sectionRef} className={`showcase reveal ${seen ? 'is-in' : ''}`} aria-labelledby="projTitle" style={{ '--accent': p.accent }}>
      {/* background follows the selected project */}
      <div className="showcase__bg" aria-hidden="true">
        {visited.map((s) => {
          const q = bySlug[s];
          const art = q.key || q.thumb;
          return art ? <img key={s} className={`showcase__bgimg ${s === slug ? 'is-on' : ''}`} src={asset(art)} alt="" decoding="async" /> : null;
        })}
        <i className="showcase__bgtint" />
      </div>

      <div className="showcase__title">
        <span className="cat__mark" aria-hidden="true" />
        <h2 id="projTitle" className="cat__title">{tr(ui.sections.projects)}</h2>
      </div>

      {/* dark box with its own motion graphics: category filter + thumbnail rail */}
      <div className="deck">
        <div className="deck__fx" aria-hidden="true">
          <i className="deck__grid" />
          <i className="deck__ring deck__ring--a" />
          <i className="deck__ring deck__ring--b" />
          <i className="deck__beam" />
          <i className="deck__scan" />
          {DOTS.map((d, i) => <b key={i} className="deck__dot" style={d} />)}
        </div>

      <header className="showcase__head">
        <div className="seg" role="tablist" aria-label={tr(ui.sections.filter)}>
          {FILTERS.map((f) => (
            <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} className={`seg__btn ${filter === f.id ? 'is-on' : ''}`} onClick={() => onFilter(f.id)}>
              {tr(ui.sections[f.key])}<sup>{counts[f.id]}</sup>
            </button>
          ))}
        </div>
      </header>

      {/* thumbnail rail */}
      <div className="rail" role="group" aria-label={tr(ui.sections.pick)}>
        <div className="rail__bar">
          <span className="rail__count" aria-live="polite">{pad(idx + 1)} <i>/</i> {pad(list.length)}</span>
        </div>
        <div className="rail__wrap">
          {edge.l && <button type="button" className="rail__edge rail__edge--l" onClick={() => page(-1)} aria-label={tr(ui.modal.prev)}><ChevL width={26} height={26} /></button>}
          <ul className="rail__scroller" ref={rail} onScroll={measure} onKeyDown={onKey} key={filter}>
            {list.map((q, i) => {
              const ribbon = ribbonOf(q, ui, tr);
              const titled = q.baked || (q.thumb && !q.thumbPlain);
              const art = q.thumb || q.key;
              const on = q.slug === slug;
              return (
                <li key={q.slug} style={{ '--i': i }}>
                  <button type="button" data-slug={q.slug} className={`thumb ${on ? 'is-on' : ''}`} aria-current={on ? 'true' : undefined} aria-label={q.title} onClick={() => onSelect(q.slug)} tabIndex={on ? 0 : -1}>
                    {art ? <img src={asset(art)} alt="" loading="lazy" decoding="async" draggable="false" /> : <span className="fallback"><b>{q.title}</b></span>}
                    {!titled && art && (q.logo ? <img className="card__logo" src={asset(q.logo)} alt="" loading="lazy" /> : <span className="card__title">{q.logoText || q.title}</span>)}
                    {ribbon && <span className={`ribbon ribbon--${ribbon.tone}`}>{ribbon.text}</span>}
                    <span className="stamp">{stampOf(q, lang)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {edge.r && <button type="button" className="rail__edge rail__edge--r" onClick={() => page(1)} aria-label={tr(ui.modal.next)}><ChevR width={26} height={26} /></button>}
        </div>
      </div>
      </div>

      {/* viewer */}
      <div className="stage" key={slug} aria-live="polite">
        <div className="stage__top">
          <div className={`stage__gallery ${media.length > 1 ? 'has-thumbs' : ''}`}>
            {media.length > 1 && (
              <div className="gal__rail">
                <ul className="gal__thumbs" ref={thumbs} aria-label={tr(ui.modal.media)}>
                  {media.map((m, i) => (
                    <li key={m.src || m.type}>
                      <button type="button" data-mi={i} className={`gal__thumb ${i === mi ? 'is-on' : ''}`} aria-current={i === mi ? 'true' : undefined} aria-label={m.type === 'shot' ? `${tr(ui.modal.screenshot)} ${i + 1 - shotBase}` : tr(ui.bb.trailer)} onClick={() => goMedia(i)}>
                        <img src={asset(m.src || p.thumb || p.key)} alt="" loading="lazy" decoding="async" draggable="false" />
                        {m.type === 'trailer' && <span className="gal__play"><Play width={16} height={16} /></span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="stage__media">
              {cur && cur.type === 'shot' ? (
                <button type="button" className="stage__shot" onClick={() => open(shots, mi - shotBase, `${p.title} ${tr(ui.modal.screenshot)}`)} aria-label={`${p.title} ${tr(ui.modal.screenshot)} ${mi + 1 - shotBase}`}>
                  <img key={cur.src} src={asset(cur.src)} alt="" decoding="async" />
                </button>
              ) : playing && hasTrailer ? (
                p.video ? (
                  <iframe src={`https://www.youtube-nocookie.com/embed/${p.video}?autoplay=1&rel=0`} title={`${p.title} trailer`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                ) : (
                  <video src={asset(p.videoFile.src)} poster={asset(p.videoFile.poster)} controls autoPlay playsInline />
                )
              ) : (
                <>
                  {p.key ? <img className="stage__img" src={asset(p.key)} alt="" decoding="async" /> : <div className="stage__ph" />}
                  <div className="stage__shade" />
                  {hasTrailer ? (
                    <button type="button" className="stage__play" onClick={() => setPlaying(true)} aria-label={`${tr(ui.modal.play)} ${p.title}`}>
                      <span><Play width={32} height={32} /></span>
                      <b>{tr(ui.bb.trailer)}</b>
                    </button>
                  ) : (
                    <span className="stage__soon chip chip--soft">{tr(ui.modal.soon)}</span>
                  )}
                </>
              )}
              {media.length > 1 && !playing && (
                <>
                  <button type="button" className="stage__arrow stage__arrow--l" onClick={() => goMedia(mi - 1)} aria-label={tr(ui.modal.prev)}><ChevL width={22} height={22} /></button>
                  <button type="button" className="stage__arrow stage__arrow--r" onClick={() => goMedia(mi + 1)} aria-label={tr(ui.modal.next)}><ChevR width={22} height={22} /></button>
                </>
              )}
            </div>
          </div>

          <div className="stage__info">
            <p className="stage__eyebrow">{tr(p.studio)}</p>
            <h3 className="stage__title">{p.logoText || p.title}</h3>
            <p className="stage__chips">
              <span className={`chip chip--${st.tone}`}>{st.text}</span>
              <span className="chip">{tr(p.genre)}</span>
              {!(p.state === 'launch' && st.tone === 'plain') && <span className="chip chip--soft">{stampOf(p, lang)}</span>}
              {tr(p.platform) && <span className="chip chip--soft">{tr(p.platform)}</span>}
            </p>
            <p className="stage__tag">{tr(p.tagline)}</p>
            <p className="stage__summary">{tr(p.summary)}</p>
            <div className="stage__actions">
              {links.map((l, i) =>
                l.local ? (
                  <a key={l.href} className="btn btn--glass" href={asset(l.href)} download><Download width={18} height={18} /> {l.label}</a>
                ) : (
                  <a key={l.href} className={`btn ${i === 0 ? 'btn--primary' : 'btn--glass'}`} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <External width={16} height={16} /></a>
                )
              )}
              {p.state && !links.some((l) => !l.local) && <span className="chip chip--soft">{tr(ui.modal.storeSoon)}</span>}
            </div>
          </div>
        </div>

        {(built.length > 0 || facts.length > 0 || p.systems) && (
          <div className="stage__body">
            {built.length > 0 && (
              <section className="mblock">
                <h4>{tr(ui.modal.built)}</h4>
                <ol className="eps">
                  {built.map((b, i) => (
                    <li key={i}><span className="eps__n">{i + 1}</span><p>{b}</p></li>
                  ))}
                </ol>
              </section>
            )}
            <aside className="stage__aside" aria-label={tr(ui.modal.glance)}>
              {facts.length > 0 && (
                <section className="mblock panel">
                  <h4>{tr(ui.modal.glance)}</h4>
                  <dl className="facts">
                    {facts.map(([k, v]) => (
                      <div key={k}><dt>{tr(ui.facts[k]) || k}</dt><dd>{tr(v)}</dd></div>
                    ))}
                  </dl>
                </section>
              )}
              <Systems s={p.systems} />
            </aside>
          </div>
        )}

        {momentList.map((m) => (
          <section className="mmoments" key={m.items[0]}>
            <h4>{tr(m.title)}</h4>
            {m.text && <p className="mmoments__text">{tr(m.text)}</p>}
            <ul className="moments">
              {m.items.map((g, i) => (
                <li key={g}>
                  <button type="button" onClick={() => open(m.items, i, `${p.title} · ${tr(m.title)}`)}>
                    <img src={asset(g)} alt={`${tr(m.title)} ${i + 1}`} loading="lazy" decoding="async" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="similar" aria-labelledby="simTitle">
          <h4 id="simTitle">{tr(ui.sections.similar)}</h4>
          <ul className="similar__grid">
            {similar.map((q) => {
              const stq = statusOf(q, ui, tr);
              return (
                <li key={q.slug}>
                  <button type="button" className="simcard" onClick={() => onOpen(q.slug)}>
                    <span className="simcard__art">
                      {(q.thumb || q.key) ? <img src={asset(q.thumb || q.key)} alt="" loading="lazy" decoding="async" draggable="false" /> : <span className="fallback"><b>{q.title}</b></span>}
                      {!(q.baked || (q.thumb && !q.thumbPlain)) && (q.thumb || q.key) && <span className="card__title">{q.logoText || q.title}</span>}
                    </span>
                    <span className="simcard__body">
                      <b>{q.title}</b>
                      <small>{tr(q.genre)}</small>
                      <span className={`tone tone--${stq.tone}`}>{q.state === 'launch' && stq.tone === 'plain' ? stq.text : `${stq.text} · ${stampOf(q, lang)}`}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </section>
  );
}
