import { Link } from 'react-router-dom';
import { Arrow } from '../components/bits.jsx';
import { usePageTitle } from '../components/usePageTitle.js';
import { useLang } from '../i18n/LangContext.jsx';
import { UI } from '../i18n/ui.js';

export default function NotFound() {
  const { t } = useLang();
  usePageTitle(UI.notFound);
  return (
    <div className="screen ed-notfound">
      <p className="ed-display ed-h1">404</p>
      <p className="ed-statement">{t(UI.notFound)}</p>
      <Link className="ed-link" to="/">{t(UI.backHome)} <Arrow /></Link>
    </div>
  );
}
