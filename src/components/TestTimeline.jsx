import { useLang } from '../i18n/LangContext.jsx';
import { MARKS, MONTHS } from '../i18n/ui.js';

/** Five tests across the year. `tests`: [{ mark, month }] */
export default function TestTimeline({ tests }) {
  const { t, n } = useLang();
  return (
    <ol className="ed-tests">
      {tests.map((test, i) => (
        <li key={test.mark}>
          <span className="ed-tests-n">{n(i + 1)}</span>
          <b>{t(MARKS[test.mark])}</b>
          <span className="ed-when">{t(MONTHS[test.month])}</span>
        </li>
      ))}
    </ol>
  );
}
