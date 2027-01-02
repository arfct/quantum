import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Theme = 'light' | 'dark' | 'system';

export interface ThemeProviderProps {
  children: ReactNode;
  /** Used until the reader chooses. Default system. */
  defaultTheme?: Theme;
  /** localStorage key for the choice. Default "ui-theme". */
  storageKey?: string;
}

interface ThemeState {
  /** The choice. */
  theme: Theme;
  /** What the choice comes to: system follows the device setting. */
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeState | undefined>(undefined);
const query = '(prefers-color-scheme: dark)';
const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark' || value === 'system';

/** Sets data-theme on <html> from a stored choice of light, dark or system. */
export function ThemeProvider({ children, defaultTheme = 'system', storageKey = 'ui-theme' }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);
  const [systemDark, setSystemDark] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (isTheme(saved)) setThemeState(saved);
    } catch {
      // Storage can be unavailable; the choice then lasts for the visit.
    }
  }, [storageKey]);

  useEffect(() => {
    const media = window.matchMedia?.(query);
    if (!media) return;
    const update = () => setSystemDark(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const resolvedTheme = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;
  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
  }, [resolvedTheme]);

  const value = useMemo<ThemeState>(
    () => ({
      theme,
      resolvedTheme,
      setTheme: (next) => {
        try {
          localStorage.setItem(storageKey, next);
        } catch {
          // As above.
        }
        setThemeState(next);
      },
    }),
    [theme, resolvedTheme, storageKey],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}
