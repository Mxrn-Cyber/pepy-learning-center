import { useLang } from '../i18n/LangContext.jsx';
import { weights } from '../data/calendar.js';

/** The score weights shared by English and ICT. */
export default function WeightBars() {
  const { t, n } = useLang();
  return (
    <ul className="ed-weights">
      {weights.map((w, i) => (
        <li key={i}>
          <span className="ed-weight-label">{t(w.label)}</span>
          <span className="ed-display ed-weight-n">{n(w.value)}%</span>
          <span className="ed-weight-bar" aria-hidden="true">
            <i style={{ width: `${(w.value / 30) * 100}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}
