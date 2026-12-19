import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const KEY = 'pepy-lc-theme';
const MODES = ['auto', 'light', 'dark'];

function readSavedMode() {
  try {
    const saved = localStorage.getItem(KEY);
    if (MODES.includes(saved)) return saved;
  } catch {
    /* ignore */
  }
  return 'auto';
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(readSavedMode);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = mode === 'dark' || (mode === 'auto' && media.matches);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    };
    apply();
    try {
      localStorage.setItem(KEY, mode);
    } catch {
      /* ignore */
    }
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [mode]);

  const value = useMemo(
    () => ({
      mode,
      setMode,
      cycle: () => setMode((m) => MODES[(MODES.indexOf(m) + 1) % MODES.length]),
    }),
    [mode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
