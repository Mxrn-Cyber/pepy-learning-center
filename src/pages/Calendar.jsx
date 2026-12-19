import Masthead from '../components/Masthead.jsx';
import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import WeightBars from '../components/WeightBars.jsx';
import { ConfirmTag } from '../components/bits.jsx';
import { usePageTitle } from '../components/usePageTitle.js';
import { useLang } from '../i18n/LangContext.jsx';
import { MARKS, MONTHS, UI, YEAR_MONTHS, b } from '../i18n/ui.js';
import { assessmentPlan, calendarIntro, columns, quarters, yearAtAGlance } from '../data/calendar.js';
import { courseBySlug } from '../data/courses/index.js';

const { english, ict, ye } = courseBySlug;

const TITLE = b('Calendar', 'ប្រតិទិន');

// The month we are in now, if it is inside the program year.
function currentMonthKey() {
  const today = new Date();
  const found = YEAR_MONTHS.find((m) => m.month === today.getMonth() && m.year === today.getFullYear());
  return found?.key;
}

function Cell({ parts }) {
  const { t, n } = useLang();
  return (
    <div className="cal-cell">
      {parts.map((part, i) => {
        if (part.u) return <span key={i}>{t(/–/.test(part.u) ? UI.units : UI.unit)} {n(part.u)}</span>;
        if (part.l) return <span key={i}>{t(/–/.test(part.l) ? UI.lessons : UI.lesson)} {n(part.l)}</span>;
        if (part.m) return <span key={i} className="tag tag-test">{t(MARKS[part.m])}</span>;
        if (part.s) return <span key={i} className="ed-soft">{t(UI.supportOnly)}</span>;
        if (part.th) return <span key={i} className="tag">{t(UI.theme1to3)} {n(part.th)}</span>;
        if (part.c) return <ConfirmTag key={i} />;
        return null;
      })}
    </div>
  );
}

export default function Calendar() {
  const { t, n } = useLang();
  usePageTitle(TITLE, calendarIntro);
  const now = currentMonthKey();

  return (
    <div className="screen">
      <Masthead
        title={b('YEAR CALENDAR', 'ប្រតិទិនឆ្នាំសិក្សា')}
        label={TITLE}
        notes={quarters.starts.map((start, i) => b(`Q${i + 1} · ${start.en}`, `ត្រីមាសទី ${n(i + 1)} · ${start.km}`))}
      />

      <Reveal as="section" className="ed-intro">
        <h2 className="ed-display ed-h1">{t(b('November to September', 'វិច្ឆិកា ដល់កញ្ញា'))}</h2>
        <div className="ed-intro-grid">
          <p className="ed-statement">{t(calendarIntro)}</p>
          <p className="ed-body">{t(quarters.text)}</p>
        </div>
      </Reveal>

      <Section
        n={1}
        label={b('Year at a glance', 'ទិដ្ឋភាពពេញមួយឆ្នាំ')}
        title={b('What each course teaches each month', 'អ្វីដែលវគ្គនីមួយៗបង្រៀនក្នុងខែនីមួយៗ')}
      >
        <div className="table-scroll" tabIndex={0} role="region" aria-label={t(b('Year at a glance', 'ទិដ្ឋភាពពេញមួយឆ្នាំ'))}>
          <table className="ed-table cal-table">
            <thead>
              <tr>
                <th scope="col">{t(b('Month', 'ខែ'))}</th>
                {columns.map((col) => (
                  <th key={col.key} scope="col" className={`c-${col.course}`}>
                    <i aria-hidden="true" />
                    {t(col.label)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {yearAtAGlance.map((row) => (
                <tr key={row.month} className={row.month === now ? 'is-now' : ''}>
                  <th scope="row">
                    {t(MONTHS[row.month])}
                    {row.month === now && <span className="tag tag-now">{t(UI.now)}</span>}
                  </th>
                  {columns.map((col) => (
                    <td key={col.key}><Cell parts={row[col.key]} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        n={2}
        label={b('Assessment plan', 'ផែនការវាយតម្លៃ')}
        title={b('Tests and evaluations in the year', 'តេស្ត និងការវាយតម្លៃពេញមួយឆ្នាំ')}
        lead={assessmentPlan.intro}
      >
        <div className="table-scroll" tabIndex={0} role="region" aria-label={t(b('Assessment plan', 'ផែនការវាយតម្លៃ'))}>
          <table className="ed-table">
            <thead>
              <tr>
                <th scope="col">{t(b('Point in the year', 'ពេលវេលាក្នុងឆ្នាំ'))}</th>
                <th scope="col" className="c-english"><i aria-hidden="true" />{t(english.label)}</th>
                <th scope="col" className="c-ict"><i aria-hidden="true" />{t(ict.label)}</th>
                <th scope="col" className="c-ye"><i aria-hidden="true" />{t(ye.label)}</th>
              </tr>
            </thead>
            <tbody>
              {assessmentPlan.rows.map((row, i) => (
                <tr key={i}>
                  <th scope="row">{t(row.point)}</th>
                  <td>{t(row.english)}</td>
                  <td>{t(row.ict)}</td>
                  <td>
                    {row.ye ? t(row.ye) : '—'}
                    {row.yeConfirm && <> <ConfirmTag /></>}
                  </td>
                </tr>
              ))}
              <tr>
                <th scope="row">{t(assessmentPlan.passMark.label)}</th>
                <td className="ed-soft">{t(UI.notStated)}</td>
                <td><b>{t(assessmentPlan.passMark.ict)}</b></td>
                <td className="ed-soft">{t(UI.notStated)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="ed-note">{t(assessmentPlan.note)}</p>
      </Section>

      <Section
        n={3}
        label={b('Scores', 'ពិន្ទុ')}
        title={b('How scores are weighted', 'របៀបគិតទម្ងន់ពិន្ទុ')}
      >
        <div className="ed-two">
          <div>
            <p className="ed-label">{t(b('English and ICT', 'ថ្នាក់ជំនាញភាសាអង់គ្លេស និងថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍'))}</p>
            <WeightBars />
          </div>
          <div>
            <p className="ed-label">{t(ye.label)}</p>
            <p className="ed-body">{t(ye.assessment.text)}</p>
          </div>
        </div>
      </Section>
    </div>
  );
}
