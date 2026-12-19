import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const KEY = 'pepy-lc-lang';
const KM_DIGITS = '០១២៣៤៥៦៧៨៩';

/** 233.2 -> ២៣៣.២ */
export const toKhmerDigits = (value) => String(value).replace(/\d/g, (d) => KM_DIGITS[d]);

function readSavedLang() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'km' || saved === 'en') return saved;
  } catch {
    /* storage is not available: use the default */
  }
  return 'km'; // Khmer first, like PEPY Typing
}

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(readSavedLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      /** Pick the right language from { en, km }. Plain strings pass through. */
      t: (text) => {
        if (text == null) return '';
        if (typeof text === 'string' || typeof text === 'number') return String(text);
        return text[lang] ?? text.en ?? '';
      },
      /** Show a number with Khmer digits when the site is in Khmer. */
      n: (value) => (lang === 'km' ? toKhmerDigits(value) : String(value)),
    }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
