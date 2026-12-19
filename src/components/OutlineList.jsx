import { useLang } from '../i18n/LangContext.jsx';
import { MARKS, formatWhen } from '../i18n/ui.js';
import { ConfirmTag } from './bits.jsx';

/**
 * A course outline. Item kinds:
 *  - unit:  { n, when, title, cols: [{ label, text }], theme?, confirm? }
 *  - mark:  { when, mark | label, note?, quiet? }   tests, reviews, holidays
 *  - group: { title }                               a heading between units
 */
export default function OutlineList({ items, themes }) {
  const lang = useLang();
  const { t, n } = lang;
  return (
    <ol className="ed-outline">
      {items.map((item, i) => {
        if (item.kind === 'group') {
          return (
            <li key={i} className="ed-outline-group">
              <h3>{t(item.title)}</h3>
            </li>
          );
        }
        if (item.kind === 'mark') {
          return (
            <li key={i} className={`ed-outline-mark ${item.quiet ? 'is-quiet' : ''}`}>
              <span className="ed-when">{formatWhen(item.when, lang)}</span>
              <b>{t(item.label ?? MARKS[item.mark])}</b>
              {item.note && <span className="ed-outline-note">{t(item.note)}</span>}
            </li>
          );
        }
        return (
          <li key={i} className="ed-unit" style={item.theme ? { '--th': `var(--th-${item.theme})` } : undefined}>
            <span className="ed-display ed-unit-n">{n(item.n)}</span>
            <div className="ed-unit-body">
              <p className="ed-when">
                {item.theme && <i aria-hidden="true" />}
                {formatWhen(item.when, lang)}
                {item.theme && themes && <span className="ed-unit-theme"> · {t(themes[item.theme])}</span>}
                {item.confirm && <ConfirmTag />}
              </p>
              <h3>{t(item.title)}</h3>
              <dl className="ed-unit-cols">
                {item.cols
                  .filter((col) => col.text)
                  .map((col, j) => (
                    <div key={j}>
                      <dt>{t(col.label)}</dt>
                      <dd>{t(col.text)}</dd>
                    </div>
                  ))}
              </dl>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
