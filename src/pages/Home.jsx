import { Link } from 'react-router-dom';
import Masthead from '../components/Masthead.jsx';
import Marquee from '../components/Marquee.jsx';
import Section from '../components/Section.jsx';
import StatRow from '../components/StatRow.jsx';
import StatTile from '../components/StatTile.jsx';
import Reveal from '../components/Reveal.jsx';
import Gallery from '../components/Gallery.jsx';
import { Arrow, CourseChip } from '../components/bits.jsx';
import { usePageTitle } from '../components/usePageTitle.js';
import { useLang } from '../i18n/LangContext.jsx';
import { SITE, UI, b } from '../i18n/ui.js';
import { courses } from '../data/courses/index.js';
import { categories, heroPhoto } from '../data/photos.js';
import { beneficiaries, goal, goals, homeStats, jobReadiness, overview, recruitment } from '../data/program.js';

// Numbers shown one at a time in the dark tile.
const KEY_NUMBERS = [beneficiaries[0], beneficiaries[1], beneficiaries[3], homeStats[0], homeStats[1]];

export default function Home() {
  const { t, n } = useLang();
  usePageTitle(null);

  return (
    <div className="screen">
      <Masthead
        title={b('LEARNING CENTER EMPOWERING YOUTH', 'មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាល លើកកម្ពស់យុវជន')}
        label={SITE.name}
        notes={[...courses.map((c) => c.short), SITE.period]}
      />

      <section className="hero-grid">
        <div className="hero-text">
          <p className="ed-label">{t(b('Program goal', 'គោលដៅកម្មវិធី'))}</p>
          <p className="ed-statement">{t(goal)}</p>
          <Link className="btn" to="/program">{t(b('About the program', 'អំពីកម្មវិធី'))}</Link>
        </div>
        <figure className="hero-photo">
          {heroPhoto && <img src={heroPhoto} alt={t(categories.program.alt)} />}
        </figure>
        <div className="hero-side">
          <StatTile items={KEY_NUMBERS} />
        </div>
      </section>

      <nav className="strip" aria-label={t(b('Courses', 'វគ្គសិក្សា'))}>
        {courses.map((course, i) => (
          <Link key={course.slug} to={`/courses/${course.slug}`} className={`c-${course.slug}`}>
            <small><i aria-hidden="true" />{n(String(i + 1).padStart(2, '0'))}</small>
            <b>{t(course.label)}</b>
          </Link>
        ))}
        <Link to="/calendar">
          <small><i aria-hidden="true" />{n('04')}</small>
          <b>{t(b('Year calendar', 'ប្រតិទិនឆ្នាំសិក្សា'))}</b>
        </Link>
      </nav>

      <Section
        n={1}
        label={b('Courses', 'វគ្គសិក្សា')}
        title={b('One curriculum. Three courses.', 'កម្មវិធីសិក្សាមួយ វគ្គសិក្សាបី')}
        lead={overview}
      >
        <ul className="ed-courses">
          {courses.map((course, i) => (
            <li key={course.slug} className={`c-${course.slug}`}>
              <span className="ed-display ed-course-n">{n(String(i + 1).padStart(2, '0'))}</span>
              <h3>{t(course.name)}</h3>
              <p className="ed-soft">{t(course.tagline)}</p>
              <dl className="ed-facts">
                <div>
                  <dt>{t(b('Hours', 'ម៉ោង'))}</dt>
                  <dd>{n(course.stats[0].value)}</dd>
                </div>
                <div>
                  <dt>{t(UI.teacher)}</dt>
                  <dd>{course.teacher.name}</dd>
                </div>
              </dl>
              <Link className="ed-link" to={`/courses/${course.slug}`}>
                {t(UI.viewCourse)} <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        n={2}
        label={b('Photos', 'រូបថត')}
        title={b('Our Learning Center', 'មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលរបស់យើង')}
      >
        <Gallery />
      </Section>

      <Section
        n={3}
        label={b('Goals', 'គោលដៅ')}
        title={b('Four goals by September 2027', 'គោលដៅ ៤ ត្រឹមខែកញ្ញា ២០២៧')}
        lead={b(
          'Every youth who completes the curriculum should reach these four goals.',
          'យុវជនគ្រប់រូបដែលបញ្ចប់កម្មវិធីសិក្សា គួរសម្រេចបានគោលដៅទាំងបួននេះ។',
        )}
      >
        <ol className="ed-goals">
          {goals.map((item, i) => (
            <li key={i}>
              <span className="ed-display ed-goal-n">{n(i + 1)}</span>
              <div>
                <h3>{t(item.title)}</h3>
                <p className="ed-soft">{t(item.can)}</p>
              </div>
              <dl className="ed-goal-courses">
                <div>
                  <dt>{t(UI.mainCourse)}</dt>
                  <dd><CourseChip slug={item.main} /></dd>
                </div>
                <div>
                  <dt>{t(UI.supporting)}</dt>
                  <dd>{t(item.support)}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        n={4}
        label={b('Job readiness', 'ការត្រៀមខ្លួនសម្រាប់ការងារ')}
        title={b('March to July: one goal in three classrooms', 'មីនា ដល់កក្កដា៖ គោលដៅមួយ ក្នុងថ្នាក់រៀនបី')}
        lead={jobReadiness.text}
      >
        <ul className="ed-themes" style={{ '--cols': 3 }}>
          {jobReadiness.steps.map((step) => (
            <li key={step.course} className={`c-${step.course}`}>
              <CourseChip slug={step.course} />
              <b>{t(step.text)}</b>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        n={5}
        label={b('Join', 'ចូលរៀន')}
        title={b('How to apply', 'របៀបដាក់ពាក្យ')}
        lead={b(
          'Recruitment has three stages. For application dates and forms, contact PEPY Empowering Youth.',
          'ការជ្រើសរើសសិស្សមានបីជំហាន។ សម្រាប់កាលបរិច្ឆេទ និងទម្រង់ដាក់ពាក្យ សូមទាក់ទងអង្គការផេពភី។',
        )}
      >
        <ol className="ed-themes" style={{ '--cols': 3 }}>
          {recruitment.steps.map((step, i) => (
            <li key={i}>
              <span className="ed-display ed-theme-n">{n(i + 1)}</span>
              <b>{t(step)}</b>
            </li>
          ))}
        </ol>
        <p className="ed-actions">
          <Link className="btn" to="/program#recruitment">{t(b('Who can apply', 'អ្នកណាអាចដាក់ពាក្យ'))}</Link>
          <Link className="btn btn-line" to="/team#contact">{t(b('Contact PEPY', 'ទាក់ទងផេពភី'))}</Link>
        </p>
      </Section>

      <Section
        n={6}
        label={b('Reach', 'អ្នកទទួលផល')}
        title={b('Youth at the Learning Center', 'យុវជននៅមជ្ឈមណ្ឌលបណ្ដុះបណ្ដាល')}
      >
        <StatRow items={beneficiaries} />
        <Link className="ed-link" to="/program#impact">
          {t(b('See program achievements', 'មើលលទ្ធផលរបស់កម្មវិធី'))} <Arrow />
        </Link>
      </Section>

      <Reveal as="section" className="ed-close">
        <Marquee text={t(b('PEPY EMPOWERING YOUTH', 'ផេពភី លើកកម្ពស់យុវជន'))} reverse className="ed-close-text" />
      </Reveal>
    </div>
  );
}
