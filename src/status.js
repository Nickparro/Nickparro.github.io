import { daysUntil } from './data.js';

// Returns { text, tone } for a project ribbon / status line.
export function statusOf(p, ui, tr) {
  const s = ui.status;
  if (p.state === 'launch') {
    const d = daysUntil(p.release);
    if (d < 0) return { text: tr(s.live), tone: 'live' };
    return { text: tr({ en: 'December 4, 2026', es: '4 de diciembre de 2026' }), tone: 'plain' };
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
    if (d >= 0) return null;
    return { text: st.text, tone: 'live' };
  }
  if (p.state === 'live') return { text: st.text, tone: 'live' };
  if (p.state === 'dev') return { text: st.text, tone: 'dev' };
  return null;
}
