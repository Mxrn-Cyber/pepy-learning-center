import { useEffect } from 'react';
import { useLang } from '../i18n/LangContext.jsx';
import { SITE } from '../i18n/ui.js';

/**
 * Set the browser tab title and the page description (used by search engines),
 * in the current language. Without a description, the site description is used.
 */
export function usePageTitle(title, description) {
  const { t, lang } = useLang();
  useEffect(() => {
    const page = t(title);
    document.title = page ? `${page} · ${t(SITE.name)}` : t(SITE.name);
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(description ?? SITE.description));
  }, [title, description, lang]); // eslint-disable-line react-hooks/exhaustive-deps
}
