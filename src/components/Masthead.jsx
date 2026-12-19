import Marquee from './Marquee.jsx';
import { useLang } from '../i18n/LangContext.jsx';
import { SITE } from '../i18n/ui.js';

/**
 * Top of every page: a thin info row, the giant moving title, and short notes.
 * `title` is the giant text in both languages: b('ICT COURSE', 'ថ្នាក់…').
 */
export default function Masthead({ title, label, notes = [], kicker }) {
  const { t } = useLang();
  return (
    <section className="ed-mast">
      <div className="ed-mast-row">
        <span>{t(SITE.org)}</span>
        <span>{t(kicker ?? SITE.place)}</span>
        <span>{t(SITE.year)}</span>
      </div>
      <h1 className="ed-giant" aria-label={t(label)}>
        <Marquee text={t(title)} />
      </h1>
      {notes.length > 0 && (
        <div className="ed-mast-notes">
          {notes.map((note, i) => (
            <span key={i}>{t(note)}</span>
          ))}
        </div>
      )}
    </section>
  );
}
