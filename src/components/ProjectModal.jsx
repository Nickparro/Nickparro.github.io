import { useEffect, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { asset, projects, stampOf } from '../data.js';
import { statusOf } from '../status.js';
import Modal from './Modal.jsx';
import { ProjectCard } from './Cards.jsx';
import { Play, External, Download } from './Icons.jsx';

function Wheel({ s }) {
  const { tr, ui } = useLang();
  const N = 30, cx = 100, cy = 100, R = 94, r = 40, green = 7;
  const pt = (rad, a) => [cx + rad * Math.cos((a * Math.PI) / 180), cy + rad * Math.sin((a * Math.PI) / 180)];
  const paths = [];
  for (let i = 0; i < N; i++) {
    const a0 = -90 + (i * 360) / N, a1 = a0 + 360 / N;
    const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1), [x2, y2] = pt(r, a1), [x3, y3] = pt(r, a0);
    const fill = i === green ? '#1fb55f' : i % 2 ? '#14181a' : '#d6373b';
    paths.push(<path key={i} d={`M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}A${r} ${r} 0 0 0 ${x3.toFixed(1)} ${y3.toFixed(1)}Z`} fill={fill} stroke="#f9d62e" strokeOpacity=".8" strokeWidth="1" />);
  }
  const row = (key, color) => (
    <li key={key}><i style={{ background: color }} />{tr(ui.wheel[key])} · {s.slots[key]} {tr(ui.wheel.slots)}<b>{s.pays[key]}</b></li>
  );
  return (
    <div className="wheel">
      <svg viewBox="0 0 200 200" role="img" aria-label="Roulette: 15 red, 14 black, 1 green">
        <circle cx="100" cy="100" r="99" fill="#0a1f16" stroke="#f9d62e" strokeWidth="2" />
        {paths}
        <circle cx="100" cy="100" r={r} fill="#0d281c" stroke="#f9d62e" strokeWidth="2" />
        <circle cx="100" cy="100" r="12" fill="#f9d62e" />
      </svg>
      <ul>{row('red', '#d6373b')}{row('black', '#2a2f33')}{row('green', '#1fb55f')}</ul>
      <div><small>{tr(ui.wheel.quota)}</small><div className="quotas">{s.quotas.map((q) => <span key={q}>{q}</span>)}<span>…</span></div></div>
    </div>
  );
}

function Systems({ s }) {
  const { tr, ui } = useLang();
  if (!s) return null;
  let body = null;
  if (s.type === 'chips') body = <ul className="sys-chips">{tr(s.items).map((i) => <li key={i}>{i}</li>)}</ul>;
  if (s.type === 'ladder') {
    const max = Math.max(...s.items.map((i) => i[1]));
    body = (
      <>
        <div className="ladder">
          {s.items.map(([n, v], k) => (
            <div className="ladder__row" key={k}><span>{tr(n)}</span><span className="ladder__bar"><i style={{ '--w': `${Math.max(4, (v / max) * 100).toFixed(1)}%`, '--k': k }} /></span></div>
          ))}
        </div>
        <small>{tr(ui.wheel.reach)} {s.items[0][1]} {tr(ui.wheel.to)} {max} {tr(s.unit)}</small>
      </>
    );
  }
  if (s.type === 'wheel') body = <Wheel s={s} />;
  return <section className="mblock panel"><h3>{tr(s.title)}</h3>{body}</section>;
}

export default function ProjectModal({ slug, onClose, onNavigate, onLightbox }) {
  const { tr, ui, lang } = useLang();
  const p = projects.find((x) => x.slug === slug);
  const [playing, setPlaying] = useState(false);
  useEffect(() => setPlaying(false), [slug]);
  useEffect(() => {
    const prev = document.title;
    document.title = `${p.title} · Nick Parro`;
    return () => { document.title = prev; };
  }, [p]);

  const st = statusOf(p, ui, tr);
  const facts = Object.entries(p.facts || {});
  const similar = projects.filter((x) => x.cat === p.cat && x.slug !== p.slug).slice(0, 3);
  const more = similar.length >= 2 ? similar : projects.filter((x) => x.slug !== p.slug).slice(0, 3);
  const links = p.links || [];
  const shots = p.gallery || [];
  const momentList = [].concat(p.moments || []);
  const hasTrailer = !!(p.video || p.videoFile);
  const open = (list, i, label) => onLightbox(list.map((src) => ({ src, alt: label })), i);
  const head = p.logo ? (
    <><img className="mhero__logo" src={asset(p.logo)} alt="" /><h2 id="mTitle" className="sr-only">{p.title}</h2></>
  ) : p.baked ? (
    <h2 id="mTitle" className="sr-only">{p.title}</h2>
  ) : (
    <h2 id="mTitle" className="mhero__title">{p.logoText || p.title}</h2>
  );

  return (
    <Modal onClose={onClose} labelledBy="mTitle" accent={p.accent}>
      {/* 1 · the trailer comes first */}
      <header className="mhero">
        {playing && hasTrailer ? (
          <div className="mhero__video">
            {p.video ? (
              <iframe src={`https://www.youtube-nocookie.com/embed/${p.video}?autoplay=1&rel=0`} title={`${p.title} trailer`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            ) : (
              <video src={asset(p.videoFile.src)} poster={asset(p.videoFile.poster)} controls autoPlay playsInline />
            )}
          </div>
        ) : (
          <>
            {p.key ? <img className="mhero__img" src={asset(p.key)} alt="" decoding="async" /> : <div className="mhero__ph" />}
            <div className="mhero__shade" />
            {hasTrailer ? (
              <button type="button" className="mhero__play" onClick={() => setPlaying(true)} aria-label={`${tr(ui.modal.play)} ${p.title}`}>
                <span><Play width={34} height={34} /></span>
                <b>{tr(ui.bb.trailer)}</b>
              </button>
            ) : (
              <span className="mhero__soon chip chip--soft">{tr(ui.modal.soon)}</span>
            )}
            <div className="mhero__copy">{head}</div>
          </>
        )}
      </header>

      {/* 2 · title line, status and actions */}
      <div className="mtop">
        <p className="mmeta">
          <span className={`tone tone--${st.tone}`}>{st.text}</span>
          <span>{stampOf(p, lang)}</span>
          {tr(p.platform) && <span>{tr(p.platform)}</span>}
          <span className="chip chip--hd">{tr(p.genre)}</span>
        </p>
        <p className="mtag">{tr(p.tagline)}</p>
        <div className="mtop__actions">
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

      {/* 3 · screenshots right under the trailer */}
      {shots.length > 0 && (
        <section className="mshots" aria-label={tr(ui.modal.shots)}>
          <ul className="shots">
            {shots.map((g, i) => (
              <li key={g}>
                <button type="button" onClick={() => open(shots, i, `${p.title} ${tr(ui.modal.screenshot)}`)}>
                  <img src={asset(g)} alt={`${p.title} ${tr(ui.modal.screenshot)} ${i + 1}`} loading="lazy" decoding="async" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mbody">
        <div className="mmain">
          <section className="mblock">
            <h3>{tr(ui.modal.about)}</h3>
            <p>{tr(p.summary)}</p>
          </section>
          {tr(p.built).length > 0 && <section className="mblock">
            <h3>{tr(ui.modal.built)}</h3>
            <ol className="eps">
              {tr(p.built).map((b, i) => (
                <li key={i}><span className="eps__n">{i + 1}</span><p>{b}</p></li>
              ))}
            </ol>
          </section>}
        </div>
        <aside className="maside" aria-label={tr(ui.modal.glance)}>
          <section className="mblock panel">
            <h3>{tr(ui.modal.glance)}</h3>
            <dl className="facts">
              {facts.map(([k, v]) => (
                <div key={k}><dt>{tr(ui.facts[k]) || k}</dt><dd>{tr(v)}</dd></div>
              ))}
            </dl>
          </section>
          <Systems s={p.systems} />
        </aside>
      </div>

      {momentList.map((m) => (
        <section className="mmoments" key={m.items[0]}>
          <h3>{tr(m.title)}</h3>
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

      <section className="msimilar">
        <h3>{tr(ui.modal.similar)}</h3>
        <ul className="msimilar__grid">
          {more.map((x) => <ProjectCard key={x.slug} p={x} onOpen={onNavigate} />)}
        </ul>
      </section>
    </Modal>
  );
}
