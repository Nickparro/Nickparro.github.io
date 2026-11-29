import { daysUntil } from './data.js';

// Returns { text, tone } for a project ribbon / status line.
export function statusOf(p, ui, tr) {
  const s = ui.status;
  if (p.state === 'launch') {
    const d = daysUntil(p.release);
    if (d < 0) return { text: tr(s.live), tone: 'live' };
    const when = d === 0 ? tr(s.today) : d === 1 ? tr(s.tomorrow) : `${tr(s.inDays)} ${d} ${tr(s.days)}`;
    return { text: `${tr(s.launch)} 4 ${tr({ en: 'Dec', es: 'dic' })} · ${when}`, tone: 'soon' };
  }
  if (p.state === 'live') return { text: tr(s.live), tone: 'live' };
  if (p.state === 'dev') return { text: tr(s.dev), tone: 'dev' };
  if (p.cat === 'jam') return { text: tr(s.jam), tone: 'plain' };
  return { text: p.year, tone: 'plain' };
}

export function ribbonOf(p, ui, tr) {
  const st = statusOf(p, ui, tr);
  if (p.state === 'launch') {
    const d = daysUntil(p.release);
    if (d >= 0) return { text: `${tr(ui.status.launch)} 4 ${tr({ en: 'Dec', es: 'dic' })}`, tone: 'soon' };
    return { text: st.text, tone: 'live' };
  }
  if (p.state === 'live') return { text: st.text, tone: 'live' };
  if (p.state === 'dev') return { text: st.text, tone: 'dev' };
  return null;
}
