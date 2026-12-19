import Reveal from './Reveal.jsx';
import { useLang } from '../i18n/LangContext.jsx';

/** A numbered page section: a label cell ("01 Label"), a title cell, then the content. */
export default function Section({ n, label, title, lead, children, id }) {
  const { t, n: num } = useLang();
  return (
    <Reveal as="section" className="ed-section" id={id}>
      <header className="ed-head">
        <p className="ed-label">
          {n != null && <span className="ed-label-n">{num(String(n).padStart(2, '0'))}</span>}
          <span>{t(label)}</span>
        </p>
        <div className="ed-head-main">
          <h2 className="ed-display ed-h2">{t(title)}</h2>
          {lead && <p className="ed-lead">{t(lead)}</p>}
        </div>
      </header>
      <div className="ed-section-body">{children}</div>
    </Reveal>
  );
}
