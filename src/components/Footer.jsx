import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LangContext.jsx';
import { NAV_LINKS, SITE, UI } from '../i18n/ui.js';
import { contact, policy } from '../data/program.js';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer wrap">
      <div className="footer-grid">
        <div>
          <p className="footer-name">{t(SITE.name)}</p>
          <p className="footer-soft">{t(SITE.org)} · {t(SITE.sub)}</p>
          <p className="footer-soft">{t(policy)}</p>
        </div>
        <nav aria-label={t(SITE.name)}>
          <ul className="footer-links">
            {NAV_LINKS.map((item) => (
              <li key={item.to}><Link to={item.to}>{t(item.label)}</Link></li>
            ))}
            <li><a href={SITE.typingUrl} target="_blank" rel="noreferrer">PEPY Typing ↗</a></li>
          </ul>
        </nav>
        <div>
          <p className="ed-label">{t(UI.contact)}</p>
          <ul className="footer-contact">
            <li>{contact.phones.join(' · ')}</li>
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a href={contact.website} target="_blank" rel="noreferrer">{contact.website.replace('https://', '')}</a></li>
          </ul>
        </div>
      </div>
      <p className="footer-source">{t(UI.source)}</p>
    </footer>
  );
}
