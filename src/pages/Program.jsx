import Masthead from '../components/Masthead.jsx';
import Section from '../components/Section.jsx';
import StatRow from '../components/StatRow.jsx';
import Reveal from '../components/Reveal.jsx';
import { usePageTitle } from '../components/usePageTitle.js';
import { useHashScroll } from '../components/useHashScroll.js';
import { useLang } from '../i18n/LangContext.jsx';
import { SITE, b } from '../i18n/ui.js';
import {
  beneficiaries, goal, impact, journey, outcome, recruitment, structure, teaching,
} from '../data/program.js';

const TITLE = b('Program', 'កម្មវិធី');

export default function Program() {
  const { t, n } = useLang();
  usePageTitle(TITLE, goal);
  useHashScroll(); // for links such as /program#impact

  return (
    <div className="screen">
      <Masthead
        title={b('THE PROGRAM', 'អំពីកម្មវិធី')}
        label={TITLE}
        notes={[
          b('Overview', 'ទិដ្ឋភាពទូទៅ'),
          b('Structure', 'រចនាសម្ព័ន្ធ'),
          b('Recruitment', 'ការជ្រើសរើសសិស្ស'),
          b('Achievements', 'លទ្ធផល'),
        ]}
      />

      <Reveal as="section" className="ed-intro">
        <h2 className="ed-display ed-h1">{t(b('About the Learning Center', 'អំពីកម្មវិធីមជ្ឈមណ្ឌល'))}</h2>
        <div className="ed-intro-grid">
          <div>
            <p className="ed-label">{t(b('Goal', 'គោលដៅ'))}</p>
            <p className="ed-statement">{t(goal)}</p>
            <p className="ed-soft">{t(journey)}</p>
          </div>
          <div>
            <p className="ed-label">{t(b('Outcome', 'លទ្ធផល'))}</p>
            <p className="ed-body">{t(outcome)}</p>
          </div>
        </div>
      </Reveal>

      <Section
        n={1}
        label={b('Structure', 'រចនាសម្ព័ន្ធ')}
        title={b('Learning Center structure', 'រចនាសម្ព័ន្ធមជ្ឈមណ្ឌលបណ្ដុះបណ្ដាល')}
      >
        <div className="ed-tree">
          <p className="ed-tree-root">{t(SITE.name)}</p>
          <ul className="ed-themes" style={{ '--cols': 3 }}>
            {structure.map((item) => (
              <li key={item.course} className={`c-${item.course}`}>
                <b className="ed-tree-name">{t(item.name)}</b>
                <span className="ed-soft">{t(item.does)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        id="recruitment"
        n={2}
        label={b('Recruitment', 'ការជ្រើសរើសសិស្ស')}
        title={b('Recruitment process', 'ដំណើរការជ្រើសរើសសិស្ស')}
      >
        <ol className="ed-themes" style={{ '--cols': 3 }}>
          {recruitment.steps.map((step, i) => (
            <li key={i}>
              <span className="ed-display ed-theme-n">{n(i + 1)}</span>
              <b>{t(step)}</b>
            </li>
          ))}
        </ol>
        <div className="ed-two ed-gap">
          <h3 className="ed-display ed-h3">{t(b('Recruitment criteria', 'លក្ខខណ្ឌជ្រើសរើស'))}</h3>
          <ul className="ed-list">
            {recruitment.criteria.map((item, i) => (
              <li key={i}>{t(item)}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        n={3}
        label={b('Teaching', 'ការបង្រៀន')}
        title={b('How youth learn in all three courses', 'របៀបដែលយុវជនរៀនក្នុងវគ្គទាំងបី')}
        lead={teaching.intro}
      >
        <ol className="ed-numbered">
          {teaching.principles.map((item, i) => (
            <li key={i}>
              <span className="ed-display">{n(String(i + 1).padStart(2, '0'))}</span>
              <p>{t(item)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        n={4}
        label={b('Beneficiaries', 'អ្នកទទួលផល')}
        title={b('Total beneficiaries', 'ចំនួនសិស្សសរុប')}
      >
        <StatRow items={beneficiaries} />
      </Section>

      <Section
        id="impact"
        n={5}
        label={b('Impact', 'លទ្ធផល')}
        title={b('Program achievements', 'លទ្ធផលរបស់កម្មវិធី')}
      >
        <ul className="ed-impact">
          {impact.map((item, i) => (
            <li key={i}>
              <div className="ed-impact-score">
                <span className="ed-display ed-impact-n">{n(item.result)}</span>
                <span className="ed-impact-target">{t(b('Target', 'គោលដៅ'))} {n(item.target)}</span>
              </div>
              <div>
                <span className="ed-when">{n(t(item.period))}</span>
                <p>{t(item.label)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
