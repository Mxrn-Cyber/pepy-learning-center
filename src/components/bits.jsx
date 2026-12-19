import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LangContext.jsx';
import { UI } from '../i18n/ui.js';
import { courseBySlug } from '../data/courses/index.js';

/** Small yellow tag for content the curriculum marks as not final. */
export function ConfirmTag() {
  const { t } = useLang();
  return <span className="tag tag-confirm">{t(UI.toConfirm)}</span>;
}

/** Colored course name that links to the course page. */
export function CourseChip({ slug }) {
  const { t } = useLang();
  const course = courseBySlug[slug];
  return (
    <Link to={`/courses/${slug}`} className={`chip c-${slug}`}>
      <i aria-hidden="true" />
      {t(course.short)}
    </Link>
  );
}

export function Arrow() {
  return <span className="arrow" aria-hidden="true">→</span>;
}
