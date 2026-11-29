import { useLang } from '../i18n.jsx';
import { asset, monthsBetween, stampOf } from '../data.js';
import { ribbonOf } from '../status.js';
import { usePreview } from './Preview.jsx';

/* ───────── project card (16:9) ───────── */
export function ProjectCard({ p, onOpen, rank }) {
  const { tr, ui, lang } = useLang();
  const pv = usePreview();
  const ribbon = ribbonOf(p, ui, tr);
  const titled = p.baked || (p.thumb && !p.thumbPlain); // artwork already carries the title
  const art = p.thumb || p.key;
  const open = (e) => {
    e.preventDefault();
    pv?.hide(0);
    onOpen(p.slug);
  };
  return (
    <li className={`item ${rank ? 'item--rank' : ''}`}>
      {rank && <span className="rank" aria-hidden="true">{rank}</span>}
      <a
        className="card"
        href={`#/proyecto/${p.slug}`}
        style={{ '--accent': p.accent }}
        onClick={open}
        onPointerEnter={(e) => e.pointerType === 'mouse' && pv?.show(p, e.currentTarget)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && pv?.hide(140)}
      >
        {p.thumb || p.key ? (
          <img src={asset(p.thumb || p.key)} alt="" loading="lazy" decoding="async" draggable="false" />
        ) : (
          <span className="fallback"><b>{p.title}</b><i>{tr(p.genre)}</i></span>
        )}
        {!titled && art && (p.logo ? <img className="card__logo" src={asset(p.logo)} alt="" loading="lazy" /> : <span className="card__title">{p.logoText || p.title}</span>)}
        {titled && <span className="sr-only">{p.title}</span>}
        {ribbon && <span className={`ribbon ribbon--${ribbon.tone}`}>{ribbon.text}</span>}
        <span className="stamp">{stampOf(p, lang)}</span>
      </a>
    </li>
  );
}

/* ───────── art card ───────── */
export function ArtCard({ a, onOpen }) {
  const { tr, ui } = useLang();
  return (
    <li className="item">
      <button type="button" className="card card--art" style={{ '--ar': `${a.w} / ${a.h}` }} onClick={onOpen} aria-label={`${tr(ui.art.open)}: ${tr(a.title)} · ${a.project}`}>
        <img src={asset(a.sm || a.src)} alt="" loading="lazy" decoding="async" draggable="false" />
        <span className="card__cap"><b>{tr(a.title)}</b><i>{tr(a.medium)} · {tr(a.date)} · {a.project}</i></span>
      </button>
    </li>
  );
}

/* ───────── "continue watching" experience card ───────── */
const MAX_MONTHS = 48;
export function ExperienceCard({ j, onOpen }) {
  const { tr, ui } = useLang();
  const months = monthsBetween(j.from, j.to);
  const pct = Math.max(10, Math.min(100, (months / MAX_MONTHS) * 100));
  return (
    <li className="item">
      <button type="button" className="card card--exp" style={{ '--accent': j.accent }} onClick={onOpen} aria-label={`${j.org} · ${tr(j.role)}`}>
        <span className="exp__bg" aria-hidden="true" />
        <span className="exp__body">
          <small>{tr(j.period)}</small>
          <b>{j.org}</b>
          <span>{tr(j.role)}</span>
        </span>
        <span className="exp__bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
        <span className="exp__time">{months} {tr(ui.card.months)}{!j.to ? ` · ${tr(ui.card.now)}` : ''}</span>
      </button>
    </li>
  );
}

export function EducationCard({ e }) {
  const { tr } = useLang();
  return (
    <li className="item">
      <div className="card card--edu" style={{ '--accent': e.accent }}>
        <span className="exp__bg" aria-hidden="true" />
        <span className="exp__body">
          <small>{e.period}</small>
          <b>{tr(e.title)}</b>
          <span>{e.org} · {tr(e.note)}</span>
        </span>
      </div>
    </li>
  );
}
