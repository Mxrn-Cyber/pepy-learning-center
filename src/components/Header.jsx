import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLang } from '../i18n/LangContext.jsx';
import { useTheme } from '../theme/ThemeContext.jsx';
import { NAV, SITE, UI } from '../i18n/ui.js';

// Drop a logo file at src/assets/logo.png (or .svg / .webp) and it shows here.
const logos = import.meta.glob('../assets/logo.{png,svg,webp,jpg}', { eager: true, import: 'default' });
const logo = Object.values(logos)[0];

const THEME_ICON = {
  auto: 'M4 5h16v11H4zM9 20h6M12 16v4',
  light: 'M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
  dark: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',
};

/**
 * A menu item that opens a list of pages (the three classes).
 * It opens on click, or when the mouse moves over it. It closes on Esc,
 * on a click outside, and after a page is chosen.
 */
function NavDropdown({ item }) {
  const { t } = useLang();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const button = useRef(null);
  const listId = useId();
  const active = pathname.startsWith(item.base);

  useEffect(() => setOpen(false), [pathname]); // a page was chosen

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => !box.current?.contains(event.target) && setOpen(false);
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Hover opens the list for a mouse only; on touch screens a tap does it.
  const onMouse = (value) => (event) => event.pointerType === 'mouse' && setOpen(value);
  // With a mouse the list is already open from the hover, so a click keeps it open.
  // A tap or the keyboard opens and closes it.
  const onClick = (event) => setOpen((value) => (event.nativeEvent.pointerType === 'mouse' ? true : !value));

  return (
    <div ref={box} className="nav-drop" onPointerEnter={onMouse(true)} onPointerLeave={onMouse(false)}>
      <button
        ref={button}
        type="button"
        className={active ? 'active' : ''}
        aria-expanded={open}
        aria-controls={listId}
        onClick={onClick}
      >
        {t(item.label)}
        <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
      <ul id={listId} className="nav-menu" hidden={!open}>
        {item.children.map((child) => (
          <li key={child.to} className={`c-${child.course}`}>
            <NavLink to={child.to}>
              <i aria-hidden="true" />
              {t(child.label)}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header() {
  const { t, lang, setLang } = useLang();
  const { mode, cycle } = useTheme();
  const themeLabel = t({ auto: UI.themeAuto, light: UI.themeLight, dark: UI.themeDark }[mode]);

  return (
    <header className="site-header">
      <div className="wrap site-grid">
        <Link to="/" className="brand">
          {logo ? (
            <img className="brand-logo" src={logo} alt="PEPY Empowering Youth" />
          ) : (
            <span className="brand-mark" aria-hidden="true">LC</span>
          )}
          <span className="brand-text">
            <b>{t(SITE.name)}</b>
            <small>{t(SITE.sub)}</small>
          </span>
        </Link>

        <nav className="site-nav" aria-label={t(UI.mainNav)}>
          {NAV.map((item) =>
            item.children ? (
              <NavDropdown key={item.base} item={item} />
            ) : (
              <NavLink key={item.to} to={item.to} end={item.end}>
                {t(item.label)}
              </NavLink>
            ),
          )}
        </nav>

        <div className="controls">
          <button type="button" className="control" onClick={cycle} title={`${t(UI.theme)}: ${themeLabel}`}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={THEME_ICON[mode]} />
            </svg>
            <span className="visually-hidden">{t(UI.theme)}: {themeLabel}</span>
          </button>

          <div className="lang-switch" role="group" aria-label={t(UI.language)}>
            <button type="button" lang="km" aria-pressed={lang === 'km'} onClick={() => setLang('km')}>ខ្មែរ</button>
            <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          </div>

          <Link className="btn" to="/team#contact">{t(UI.contactUs)}</Link>
        </div>
      </div>
    </header>
  );
}
