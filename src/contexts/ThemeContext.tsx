'use client';

import type { Dispatch, ReactNode, SetStateAction } from 'react';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextProps {
  theme: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
  isHighContrast: boolean;
  setIsHighContrast: Dispatch<SetStateAction<boolean>>;
  toggleTheme: () => void;
  toggleHighContrast: () => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('light');
  const [isHighContrast, setIsHighContrast] = useState<boolean>(false);

  const applyTheme = useCallback((newTheme: Theme, persist = true) => {
    setTheme(newTheme);
    if (persist) {
      try {
        localStorage.setItem('theme', newTheme);
      } catch {
        // Ignore storage restrictions
      }
    }
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    let storedTheme: Theme | null = null;
    let storedHc = false;
    try {
      const raw = localStorage.getItem('theme');
      if (raw === 'light' || raw === 'dark') storedTheme = raw;
      storedHc = localStorage.getItem('isHighContrast') === 'true';
    } catch {
      // Ignore storage errors
    }

    setIsHighContrast(storedHc);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    if (storedTheme) {
      applyTheme(storedTheme, false);
    } else {
      applyTheme(mediaQuery.matches ? 'dark' : 'light', false);
    }

    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('theme')) {
          applyTheme(e.matches ? 'dark' : 'light', false);
        }
      } catch {
        applyTheme(e.matches ? 'dark' : 'light', false);
      }
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, [applyTheme]);

  useEffect(() => {
    try {
      localStorage.setItem('isHighContrast', String(isHighContrast));
    } catch {
      // Ignore storage errors
    }
    if (isHighContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  }, [isHighContrast]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('theme', next);
      } catch {
        // Ignore storage errors
      }
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  }, []);

  const toggleHighContrast = useCallback(() => {
    setIsHighContrast((prev) => !prev);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        isHighContrast,
        setIsHighContrast,
        toggleTheme,
        toggleHighContrast,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextProps => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
