import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Masthead from '../components/Masthead.jsx';
import Section from '../components/Section.jsx';
import StatRow from '../components/StatRow.jsx';
import Reveal from '../components/Reveal.jsx';
import OutlineList from '../components/OutlineList.jsx';
import WeightBars from '../components/WeightBars.jsx';
import TestTimeline from '../components/TestTimeline.jsx';
import Gallery from '../components/Gallery.jsx';
import { Arrow } from '../components/bits.jsx';
import { usePageTitle } from '../components/usePageTitle.js';
import NotFound from './NotFound.jsx';
import { useLang } from '../i18n/LangContext.jsx';
import { UI, b } from '../i18n/ui.js';
import { courseBySlug, courses } from '../data/courses/index.js';
import { categories, coursePhoto, photosOf } from '../data/photos.js';

export default function Course() {
  const { slug } = useParams();
  const course = courseBySlug[slug];
  if (!course) return <NotFound />;
  // The key resets the page state (for example the level tab) when the course changes.
  return <CoursePage key={slug} course={course} />;
}

function CoursePage({ course }) {
  const { t, n } = useLang();
  const [level, setLevel] = useState(0);
  usePageTitle(course.name, course.tagline);

  const index = courses.indexOf(course);
  const prev = courses[(index + courses.length - 1) % courses.length];
  const next = courses[(index + 1) % courses.length];
  const outline = course.outlines[level];

  // Sections are numbered in order, and some courses have extra ones.
  let count = 0;
  const no = () => (count += 1);

  return (
    <div className={`screen c-${course.slug}`}>
      <Masthead title={course.giant} label={course.name} notes={course.notes} kicker={course.project} />

      <Reveal as="section" className="ed-intro">
        <h2 className="ed-display ed-h1">{t(course.name)}</h2>
        <div className="ed-intro-grid">
          <div>
            <p className="ed-label">{t(b('Course description', 'ការពិពណ៌នាអំពីវគ្គ'))}</p>
            <p className="ed-statement">{t(course.tagline)}</p>
            <p className="ed-body ed-intro-text">{t(course.description)}</p>
            <p className="ed-teacher">
              {t(UI.teacher)} — <b>{course.teacher.name}</b>, {t(course.teacher.role)}
            </p>
          </div>
          {coursePhoto(course.slug) ? (
            <figure className="ed-photo ed-intro-photo">
              <img src={coursePhoto(course.slug)} alt={t(categories[course.slug].alt)} />
            </figure>
          ) : null}
        </div>
      </Reveal>

      <StatRow items={course.stats} />

      <Section n={no()} label={b('Course information', 'ព័ត៌មានអំពីវគ្គ')} title={b('The course at a glance', 'វគ្គសិក្សាដោយសង្ខេប')}>
        <dl className="ed-info">
          {course.info.map((row, i) => (
            <div key={i}>
              <dt>{t(row.label)}</dt>
              <dd>{t(row.value)}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        n={no()}
        label={b('Learning outcomes', 'លទ្ធផលសិក្សា')}
        title={b('By the end of the course, youth will be able to', 'នៅចុងវគ្គ យុវជននឹងអាច')}
      >
        <ol className="ed-numbered">
          {course.outcomes.map((item, i) => (
            <li key={i}>
              <span className="ed-display">{n(String(i + 1).padStart(2, '0'))}</span>
              <p>{t(item)}</p>
            </li>
          ))}
        </ol>
      </Section>

      {course.courseThemes && (
        <Section n={no()} label={b('Themes', 'ប្រធានបទ')} title={b('Three themes in the year', 'ប្រធានបទ ៣ ក្នុងមួយឆ្នាំ')}>
          <ol className="ed-themes" style={{ '--cols': 3 }}>
            {course.courseThemes.map((theme, i) => (
              <li key={i}>
                <span className="ed-display ed-theme-n">{n(String(i + 1).padStart(2, '0'))}</span>
                <b>{t(theme.title)}</b>
                <span className="ed-when">{t(theme.when)}</span>
              </li>
            ))}
          </ol>
        </Section>
      )}

      <Section n={no()} label={b('Teaching methods', 'វិធីសាស្ត្របង្រៀន')} title={b('How youth learn', 'របៀបដែលយុវជនរៀន')}>
        <div className="ed-two">
          <p className="ed-body">{t(course.methods)}</p>
          {course.extras.length > 0 && (
            <ul className="ed-extras">
              {course.extras.map((extra, i) => (
                <li key={i}>
                  <b>{t(extra.title)}</b>
                  <span className="ed-soft">{t(extra.text)}</span>
                  {extra.link && (
                    <a className="ed-link" href={extra.link.href} target="_blank" rel="noreferrer">
                      {extra.link.label} <Arrow />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Section>

      {photosOf(course.slug).length > 0 && (
        <Section n={no()} label={b('Photos', 'រូបថត')} title={b('In and out of the classroom', 'ក្នុង និងក្រៅថ្នាក់រៀន')}>
          <Gallery category={course.slug} />
        </Section>
      )}

      <Section n={no()} label={b('Materials', 'សម្ភារសិក្សា')} title={b('Books and tools', 'សៀវភៅ និងឧបករណ៍')}>
        <ul className="ed-list">
          {course.materials.map((item, i) => (
            <li key={i}>{t(item)}</li>
          ))}
        </ul>
      </Section>

      <Section n={no()} label={b('Assessment', 'ការវាយតម្លៃ')} title={b('How youth are assessed', 'របៀបវាយតម្លៃយុវជន')}>
        <p className="ed-body ed-wide">{t(course.assessment.text)}</p>
        {course.assessment.type === 'weighted' ? (
          <div className="ed-two ed-gap">
            <div>
              <p className="ed-label">{t(b('Tests in the year', 'តេស្តពេញមួយឆ្នាំ'))}</p>
              <TestTimeline tests={course.assessment.tests} />
            </div>
            <div>
              <p className="ed-label">{t(b('Score weights', 'ទម្ងន់ពិន្ទុ'))}</p>
              <WeightBars />
              {course.assessment.pass && <p className="ed-pass">{t(course.assessment.pass)}</p>}
            </div>
          </div>
        ) : (
          <StatRow items={course.assessment.rubric} />
        )}
      </Section>

      <Section
        n={no()}
        label={b('Course outline', 'ខ្លឹមសារវគ្គ')}
        title={course.slug === 'ye' ? b('16 lessons in the year', '១៦ មេរៀន ក្នុងមួយឆ្នាំ') : course.slug === 'ict' ? b('10 units in the year', '១០ មេរៀន ក្នុងមួយឆ្នាំ') : b('20 units for each level', '២០ មេរៀន សម្រាប់កម្រិតនីមួយៗ')}
        lead={course.outlineNote}
      >
        {course.outlines.length > 1 && (
          <div className="ed-tabs" role="tablist">
            {course.outlines.map((item, i) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={i === level}
                onClick={() => setLevel(i)}
              >
                {t(item.label)}
              </button>
            ))}
          </div>
        )}
        {course.themes && (
          <ul className="ed-legend">
            {Object.entries(course.themes).map(([key, label]) => (
              <li key={key} style={{ '--th': `var(--th-${key})` }}>
                <i aria-hidden="true" />
                {t(label)}
              </li>
            ))}
          </ul>
        )}
        <OutlineList items={outline.items} themes={course.themes} />
      </Section>

      {course.supporting && (
        <Section
          n={no()}
          label={b('Supporting activities', 'សកម្មភាពគាំទ្រ')}
          title={b('Beyond the lessons', 'ក្រៅពីមេរៀន')}
          lead={course.supporting.intro}
        >
          <dl className="ed-info">
            {course.supporting.items.map(([name, purpose], i) => (
              <div key={i}>
                <dt>{t(name)}</dt>
                <dd>{t(purpose)}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <nav className="ed-pager" aria-label={t(b('Other courses', 'វគ្គផ្សេងទៀត'))}>
        <Link to={`/courses/${prev.slug}`} className={`c-${prev.slug}`}>
          <span className="ed-label">← {t(UI.prevCourse)}</span>
          <b className="ed-display">{t(prev.short)}</b>
        </Link>
        <Link to={`/courses/${next.slug}`} className={`c-${next.slug}`}>
          <span className="ed-label">{t(UI.nextCourse)} →</span>
          <b className="ed-display">{t(next.short)}</b>
        </Link>
      </nav>
    </div>
  );
}
