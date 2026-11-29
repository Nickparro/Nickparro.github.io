import { useLang } from '../i18n.jsx';
import { monthsBetween } from '../data.js';
import Modal from './Modal.jsx';

export default function ExperienceModal({ j, onClose }) {
  const { tr, ui } = useLang();
  const months = monthsBetween(j.from, j.to);
  return (
    <Modal onClose={onClose} labelledBy="eTitle" accent={j.accent}>
      <header className="mhero mhero--exp">
        <div className="mhero__ph" />
        <div className="mhero__shade" />
        <div className="mhero__copy">
          <p className="bb__eyebrow">{tr(j.period)} · {months} {tr(ui.card.months)}</p>
          <h2 id="eTitle" className="mhero__title">{j.org}</h2>
          <p className="mtag">{tr(j.role)} · {tr(j.place)}</p>
        </div>
      </header>
      <div className="mbody mbody--one">
        <section className="mblock">
          <h3>{tr(ui.modal.did)}</h3>
          <ol className="eps">
            {tr(j.points).map((b, i) => (
              <li key={i}><span className="eps__n">{i + 1}</span><p>{b}</p></li>
            ))}
          </ol>
        </section>
      </div>
    </Modal>
  );
}
