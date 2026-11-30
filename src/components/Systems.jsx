import { useLang } from '../i18n.jsx';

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

export default function Systems({ s }) {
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
